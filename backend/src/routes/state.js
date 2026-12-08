'use strict';

const express = require('express');
const { requireAuth } = require('../auth');
const { getPool } = require('../db');

const router = express.Router();
router.use(requireAuth);

function positiveQuantity(value, fallback = 1) {
  const quantity = Number(value);
  return Number.isFinite(quantity) && quantity > 0 ? quantity : fallback;
}

function ingredientRequirements(dish) {
  if (dish?.requirements && typeof dish.requirements === 'object') return dish.requirements;
  return Object.fromEntries((dish?.ingredients || []).map((name) => [name, 1]));
}

async function syncRelationalState(connection, userId, state) {
  const [households] = await connection.execute(
    `SELECT household_id FROM HOUSEHOLD_MEMBER
     WHERE user_id = ? ORDER BY join_date LIMIT 1`,
    [userId],
  );
  const householdId = households[0]?.household_id;
  if (!householdId) throw new Error('Authenticated user has no household');

  const catalog = Array.isArray(state.catalogDishes) ? state.catalogDishes : [];
  const custom = Array.isArray(state.customDishes) ? state.customDishes : [];
  const dishes = [...catalog, ...custom].filter((dish) => dish?.id && dish?.name);
  const fridge = state.fridgeInventory && typeof state.fridgeInventory === 'object'
    ? state.fridgeInventory : {};
  const shopping = Array.isArray(state.shoppingItems) ? state.shoppingItems : [];

  const ingredients = new Set(Object.keys(fridge));
  (Array.isArray(state.customIngredients) ? state.customIngredients : [])
    .forEach((name) => ingredients.add(name));
  dishes.forEach((dish) => Object.keys(ingredientRequirements(dish)).forEach((name) => ingredients.add(name)));
  shopping.forEach((item) => { if (item?.ingredient_name) ingredients.add(item.ingredient_name); });
  for (const rawName of ingredients) {
    const name = String(rawName).trim().toLowerCase();
    if (!name) continue;
    await connection.execute(
      `INSERT INTO INGREDIENT (ingredient_name, category_name)
       VALUES (?, 'uncategorized') ON DUPLICATE KEY UPDATE ingredient_name = VALUES(ingredient_name)`,
      [name],
    );
  }

  await connection.execute('DELETE FROM INVENTORY WHERE household_id = ?', [householdId]);
  for (const [rawName, rawQuantity] of Object.entries(fridge)) {
    const name = String(rawName).trim().toLowerCase();
    const quantity = Number(rawQuantity);
    if (!name || !Number.isFinite(quantity) || quantity <= 0) continue;
    const firstAdded = state.ingredientFirstAdded?.[rawName];
    await connection.execute(
      `INSERT INTO INVENTORY (household_id, ingredient_name, quantity, purchase_date)
       VALUES (?, ?, ?, COALESCE(?, CURRENT_DATE))`,
      [householdId, name, quantity, firstAdded || null],
    );
  }

  await connection.execute('DELETE FROM RECIPE WHERE household_id = ?', [householdId]);
  const recipeIds = new Map();
  for (const dish of dishes) {
    const recipeKey = String(dish.id).slice(0, 120);
    const [recipeResult] = await connection.execute(
      `INSERT INTO RECIPE
         (household_id, recipe_key, recipe_name, instructions, serving_size, preparation_time)
       VALUES (?, ?, ?, ?, 1, 1)`,
      [householdId, recipeKey, String(dish.name).slice(0, 120), dish.instructions || 'Prepared using the listed ingredients.'],
    );
    recipeIds.set(recipeKey, recipeResult.insertId);
    for (const [rawName, rawQuantity] of Object.entries(ingredientRequirements(dish))) {
      const name = String(rawName).trim().toLowerCase();
      if (!name) continue;
      await connection.execute(
        'INSERT INTO RECIPE_REQUIREMENT (recipe_id, ingredient_name, quantity) VALUES (?, ?, ?)',
        [recipeResult.insertId, name, positiveQuantity(rawQuantity)],
      );
    }
  }

  await connection.execute('DELETE FROM SHOPPING_CART WHERE household_id = ? AND status = \'active\'', [householdId]);
  const pendingShopping = shopping.filter((item) => item?.ingredient_name && item.status !== 'bought');
  if (pendingShopping.length) {
    const [cartResult] = await connection.execute(
      'INSERT INTO SHOPPING_CART (household_id) VALUES (?)',
      [householdId],
    );
    for (const item of pendingShopping) {
      await connection.execute(
        `INSERT INTO SHOPPING_CART_ITEM
           (shopping_cart_id, ingredient_name, quantity, purchased)
         VALUES (?, ?, ?, FALSE)`,
        [cartResult.insertId, String(item.ingredient_name).trim().toLowerCase(), positiveQuantity(item.qty)],
      );
    }
  }

  await connection.execute('DELETE FROM MEAL_PLAN WHERE household_id = ?', [householdId]);
  const slotsByDate = state.recommendationSlotsByDate && typeof state.recommendationSlotsByDate === 'object'
    ? state.recommendationSlotsByDate : {};
  const decidedByDate = state.decidedDishesByDate && typeof state.decidedDishesByDate === 'object'
    ? state.decidedDishesByDate : {};
  for (const [planDate, rawSlots] of Object.entries(slotsByDate)) {
    const slots = Array.isArray(rawSlots) ? rawSlots.filter((id) => recipeIds.has(String(id))) : [];
    if (!slots.length || !/^\d{4}-\d{2}-\d{2}$/.test(planDate)) continue;
    const decided = new Set(Array.isArray(decidedByDate[planDate]) ? decidedByDate[planDate].map(String) : []);
    const status = slots.every((id) => decided.has(String(id))) ? 'Completed' : 'Planned';
    const [planResult] = await connection.execute(
      'INSERT INTO MEAL_PLAN (household_id, plan_date, status) VALUES (?, ?, ?)',
      [householdId, planDate, status],
    );
    for (const recipeKey of slots) {
      await connection.execute(
        'INSERT INTO MEAL_PLAN_RECIPE (meal_plan_id, recipe_id) VALUES (?, ?)',
        [planResult.insertId, recipeIds.get(String(recipeKey))],
      );
    }
  }
}

router.get('/', async (request, response, next) => {
  try {
    const pool = await getPool();
    const [rows] = await pool.execute(
      'SELECT state_json, updated_at FROM USER_APP_STATE WHERE user_id = ?',
      [request.user.userId],
    );
    response.json({ state: rows[0]?.state_json || {}, updatedAt: rows[0]?.updated_at || null });
  } catch (error) {
    next(error);
  }
});

router.put('/', async (request, response, next) => {
  const state = request.body?.state;
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    response.status(400).json({ error: 'state must be a JSON object' });
    return;
  }
  const encoded = JSON.stringify(state);
  if (Buffer.byteLength(encoded, 'utf8') > 512 * 1024) {
    response.status(413).json({ error: 'state exceeds the 512 KB limit' });
    return;
  }

  let connection;
  try {
    const pool = await getPool();
    connection = await pool.getConnection();
    await connection.beginTransaction();
    await connection.execute(
      `INSERT INTO USER_APP_STATE (user_id, state_json)
       VALUES (?, CAST(? AS JSON))
       ON DUPLICATE KEY UPDATE state_json = VALUES(state_json), updated_at = CURRENT_TIMESTAMP`,
      [request.user.userId, encoded],
    );
    await syncRelationalState(connection, request.user.userId, state);
    await connection.commit();
    response.json({ status: 'saved', updatedAt: new Date().toISOString() });
  } catch (error) {
    if (connection) await connection.rollback();
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

module.exports = router;
