'use strict';

const express = require('express');
const { householdForUser, requestedHousehold } = require('../access');
const { requireAuth } = require('../auth');
const { getPool } = require('../db');

const router = express.Router();
router.use(requireAuth);

async function householdContext(request, response) {
  const pool = await getPool();
  const household = await householdForUser(pool, request.user.userId, requestedHousehold(request));
  if (!household) response.status(403).json({ error: 'You do not belong to the requested household.' });
  return household ? { pool, household } : null;
}

async function ensureIngredient(connection, name) {
  await connection.execute(
    `INSERT INTO INGREDIENT (ingredient_name, category_name)
     VALUES (?, 'uncategorized')
     ON DUPLICATE KEY UPDATE ingredient_name = VALUES(ingredient_name)`,
    [name],
  );
}

router.get('/households', async (request, response, next) => {
  try {
    const pool = await getPool();
    const [rows] = await pool.execute(
      `SELECT h.household_id AS householdId, h.name, h.status, hm.join_date AS joinDate,
              (ha.user_id IS NOT NULL) AS isAdmin
       FROM HOUSEHOLD_MEMBER hm
       JOIN HOUSEHOLD h ON h.household_id = hm.household_id
       LEFT JOIN HOUSEHOLD_ADMIN ha
         ON ha.user_id = hm.user_id AND ha.household_id = hm.household_id
       WHERE hm.user_id = ? ORDER BY hm.join_date`,
      [request.user.userId],
    );
    response.json({ households: rows });
  } catch (error) {
    next(error);
  }
});

router.get('/inventory', async (request, response, next) => {
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    const [rows] = await context.pool.execute(
      `SELECT inventory_id AS inventoryId, ingredient_name AS ingredientName,
              quantity, purchase_date AS purchaseDate, expiration_date AS expirationDate
       FROM INVENTORY WHERE household_id = ? ORDER BY expiration_date, ingredient_name`,
      [context.household.household_id],
    );
    response.json({ household: context.household, inventory: rows });
  } catch (error) {
    next(error);
  }
});

router.post('/inventory', async (request, response, next) => {
  const ingredientName = String(request.body?.ingredientName || '').trim().toLowerCase();
  const quantity = Number(request.body?.quantity);
  if (!ingredientName || !Number.isFinite(quantity) || quantity <= 0) {
    response.status(400).json({ error: 'ingredientName and a positive quantity are required.' });
    return;
  }
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    await ensureIngredient(context.pool, ingredientName);
    const [result] = await context.pool.execute(
      `INSERT INTO INVENTORY
         (household_id, ingredient_name, quantity, purchase_date, expiration_date)
       VALUES (?, ?, ?, COALESCE(?, CURRENT_DATE), ?)`,
      [context.household.household_id, ingredientName, quantity,
        request.body.purchaseDate || null, request.body.expirationDate || null],
    );
    response.status(201).json({ inventoryId: result.insertId });
  } catch (error) {
    next(error);
  }
});

router.patch('/inventory/:inventoryId', async (request, response, next) => {
  const inventoryId = Number.parseInt(request.params.inventoryId, 10);
  const quantity = Number(request.body?.quantity);
  if (!Number.isSafeInteger(inventoryId) || !Number.isFinite(quantity) || quantity < 0) {
    response.status(400).json({ error: 'A valid inventoryId and non-negative quantity are required.' });
    return;
  }
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    const [result] = await context.pool.execute(
      `UPDATE INVENTORY SET quantity = ?, expiration_date = COALESCE(?, expiration_date)
       WHERE inventory_id = ? AND household_id = ?`,
      [quantity, request.body.expirationDate || null, inventoryId, context.household.household_id],
    );
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Inventory item not found.' });
      return;
    }
    response.json({ status: 'updated' });
  } catch (error) {
    next(error);
  }
});

router.delete('/inventory/:inventoryId', async (request, response, next) => {
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    const [result] = await context.pool.execute(
      'DELETE FROM INVENTORY WHERE inventory_id = ? AND household_id = ?',
      [request.params.inventoryId, context.household.household_id],
    );
    response.status(result.affectedRows ? 204 : 404).end();
  } catch (error) {
    next(error);
  }
});

router.get('/recipes', async (request, response, next) => {
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    const [rows] = await context.pool.execute(
      `SELECT r.recipe_id AS recipeId, r.recipe_key AS recipeKey, r.recipe_name AS recipeName,
              r.instructions, r.serving_size AS servingSize,
              r.preparation_time AS preparationTime,
              COALESCE(JSON_ARRAYAGG(IF(rr.ingredient_name IS NULL, NULL,
                JSON_OBJECT('ingredientName', rr.ingredient_name, 'quantity', rr.quantity))), JSON_ARRAY()) AS requirements
       FROM RECIPE r
       LEFT JOIN RECIPE_REQUIREMENT rr ON rr.recipe_id = r.recipe_id
       WHERE r.household_id = ?
       GROUP BY r.recipe_id ORDER BY r.recipe_name`,
      [context.household.household_id],
    );
    rows.forEach((row) => {
      if (typeof row.requirements === 'string') row.requirements = JSON.parse(row.requirements);
      row.requirements = Array.isArray(row.requirements) ? row.requirements.filter(Boolean) : [];
    });
    response.json({ household: context.household, recipes: rows });
  } catch (error) {
    next(error);
  }
});

router.post('/recipes', async (request, response, next) => {
  const recipeName = String(request.body?.recipeName || '').trim();
  const recipeKey = String(request.body?.recipeKey || recipeName).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const requirements = Array.isArray(request.body?.requirements) ? request.body.requirements : [];
  if (!recipeName || !recipeKey || !requirements.length) {
    response.status(400).json({ error: 'recipeName and at least one requirement are required.' });
    return;
  }
  let connection;
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    connection = await context.pool.getConnection();
    await connection.beginTransaction();
    const [result] = await connection.execute(
      `INSERT INTO RECIPE
         (household_id, recipe_key, recipe_name, instructions, serving_size, preparation_time)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [context.household.household_id, recipeKey, recipeName,
        String(request.body.instructions || 'No instructions supplied.'),
        Math.max(1, Number.parseInt(request.body.servingSize || 1, 10)),
        Math.max(1, Number.parseInt(request.body.preparationTime || 1, 10))],
    );
    for (const requirement of requirements) {
      const ingredientName = String(requirement.ingredientName || '').trim().toLowerCase();
      const quantity = Number(requirement.quantity);
      if (!ingredientName || !Number.isFinite(quantity) || quantity <= 0) throw new Error('Invalid recipe requirement');
      await ensureIngredient(connection, ingredientName);
      await connection.execute(
        'INSERT INTO RECIPE_REQUIREMENT (recipe_id, ingredient_name, quantity) VALUES (?, ?, ?)',
        [result.insertId, ingredientName, quantity],
      );
    }
    await connection.commit();
    response.status(201).json({ recipeId: result.insertId });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === 'ER_DUP_ENTRY' || error.message === 'Invalid recipe requirement') {
      response.status(409).json({ error: 'The recipe key already exists or a requirement is invalid.' });
      return;
    }
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

router.get('/queries/expiring-soon', async (request, response, next) => {
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    const [rows] = await context.pool.execute(
      `SELECT ingredient_name AS ingredientName, quantity, expiration_date AS expirationDate
       FROM INVENTORY
       WHERE household_id = ? AND quantity > 0 AND expiration_date >= CURRENT_DATE
         AND expiration_date = (
           SELECT MIN(expiration_date) FROM INVENTORY
           WHERE household_id = ? AND quantity > 0 AND expiration_date >= CURRENT_DATE
         )
       ORDER BY ingredient_name`,
      [context.household.household_id, context.household.household_id],
    );
    response.json({ results: rows });
  } catch (error) {
    next(error);
  }
});

router.get('/queries/cookable-recipes', async (request, response, next) => {
  try {
    const context = await householdContext(request, response);
    if (!context) return;
    const [rows] = await context.pool.execute(
      `SELECT r.recipe_id AS recipeId, r.recipe_name AS recipeName
       FROM RECIPE r
       WHERE r.household_id = ?
         AND NOT EXISTS (
           SELECT 1 FROM RECIPE_REQUIREMENT rr
           LEFT JOIN (
             SELECT ingredient_name, SUM(quantity) AS available
             FROM INVENTORY
             WHERE household_id = ? AND quantity > 0
               AND (expiration_date IS NULL OR expiration_date >= CURRENT_DATE)
             GROUP BY ingredient_name
           ) i ON i.ingredient_name = rr.ingredient_name
           WHERE rr.recipe_id = r.recipe_id AND COALESCE(i.available, 0) < rr.quantity
         )
       ORDER BY r.recipe_name`,
      [context.household.household_id, context.household.household_id],
    );
    response.json({ results: rows });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
