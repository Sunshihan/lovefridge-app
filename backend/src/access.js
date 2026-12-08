'use strict';

async function householdForUser(pool, userId, requestedHouseholdId) {
  const params = [userId];
  let sql = `SELECT h.household_id, h.name, EXISTS(
      SELECT 1 FROM HOUSEHOLD_ADMIN ha
      WHERE ha.user_id = hm.user_id AND ha.household_id = hm.household_id
    ) AS is_admin
    FROM HOUSEHOLD_MEMBER hm
    JOIN HOUSEHOLD h ON h.household_id = hm.household_id
    WHERE hm.user_id = ? AND h.status = 'active'`;
  if (requestedHouseholdId) {
    sql += ' AND h.household_id = ?';
    params.push(requestedHouseholdId);
  }
  sql += ' ORDER BY hm.join_date LIMIT 1';
  const [rows] = await pool.execute(sql, params);
  return rows[0] || null;
}

function requestedHousehold(request) {
  const raw = request.query.householdId || request.body?.householdId;
  if (!raw) return null;
  const value = Number.parseInt(raw, 10);
  return Number.isSafeInteger(value) && value > 0 ? value : null;
}

module.exports = { householdForUser, requestedHousehold };
