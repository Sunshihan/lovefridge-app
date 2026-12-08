'use strict';

const bcrypt = require('bcryptjs');
const express = require('express');
const { createToken, requireAuth } = require('../auth');
const { getPool } = require('../db');

const router = express.Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const authAttempts = new Map();
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const AUTH_MAX_ATTEMPTS = 10;

router.use((request, response, next) => {
  if (request.method !== 'POST') return next();
  const now = Date.now();
  if (authAttempts.size > 1000) {
    for (const [storedKey, stored] of authAttempts) {
      if (stored.resetAt <= now) authAttempts.delete(storedKey);
    }
  }
  const key = request.ip || request.socket.remoteAddress || 'unknown';
  const current = authAttempts.get(key);
  const entry = !current || current.resetAt <= now
    ? { count: 0, resetAt: now + AUTH_WINDOW_MS }
    : current;
  entry.count += 1;
  authAttempts.set(key, entry);
  response.set('X-RateLimit-Limit', String(AUTH_MAX_ATTEMPTS));
  response.set('X-RateLimit-Remaining', String(Math.max(0, AUTH_MAX_ATTEMPTS - entry.count)));
  if (entry.count > AUTH_MAX_ATTEMPTS) {
    response.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
    response.status(429).json({ error: 'Too many authentication attempts. Try again later.' });
    return undefined;
  }
  return next();
});

function publicUser(row) {
  return { userId: row.user_id, email: row.email, name: row.name };
}

router.post('/register', async (request, response, next) => {
  const email = String(request.body?.email || '').trim().toLowerCase();
  const name = String(request.body?.name || '').trim();
  const password = String(request.body?.password || '');
  if (!EMAIL_PATTERN.test(email) || name.length < 2 || password.length < 10) {
    response.status(400).json({
      error: 'Provide a valid email, a name of at least 2 characters, and a password of at least 10 characters.',
    });
    return;
  }

  let connection;
  try {
    const pool = await getPool();
    connection = await pool.getConnection();
    await connection.beginTransaction();
    const passwordHash = await bcrypt.hash(password, 12);
    const [userResult] = await connection.execute(
      'INSERT INTO `USER` (email, name, password_hash) VALUES (?, ?, ?)',
      [email, name, passwordHash],
    );
    const [householdResult] = await connection.execute(
      'INSERT INTO HOUSEHOLD (name) VALUES (?)',
      [`${name}'s household`],
    );
    await connection.execute(
      'INSERT INTO HOUSEHOLD_MEMBER (user_id, household_id) VALUES (?, ?)',
      [userResult.insertId, householdResult.insertId],
    );
    await connection.execute(
      'INSERT INTO HOUSEHOLD_ADMIN (user_id, household_id) VALUES (?, ?)',
      [userResult.insertId, householdResult.insertId],
    );
    await connection.execute(
      'INSERT INTO USER_APP_STATE (user_id, state_json) VALUES (?, JSON_OBJECT())',
      [userResult.insertId],
    );
    await connection.commit();

    const user = { user_id: userResult.insertId, email, name };
    response.status(201).json({ token: await createToken(user), user: publicUser(user) });
  } catch (error) {
    if (connection) await connection.rollback();
    if (error.code === 'ER_DUP_ENTRY') {
      response.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }
    next(error);
  } finally {
    if (connection) connection.release();
  }
});

router.post('/login', async (request, response, next) => {
  const email = String(request.body?.email || '').trim().toLowerCase();
  const password = String(request.body?.password || '');
  try {
    const pool = await getPool();
    const [rows] = await pool.execute(
      'SELECT user_id, email, name, password_hash, login_status FROM `USER` WHERE email = ? LIMIT 1',
      [email],
    );
    const user = rows[0];
    const valid = user && user.login_status === 'active' && await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      response.status(401).json({ error: 'Email or password is incorrect.' });
      return;
    }
    await pool.execute('UPDATE `USER` SET last_login = CURRENT_TIMESTAMP WHERE user_id = ?', [user.user_id]);
    response.json({ token: await createToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

router.get('/me', requireAuth, async (request, response, next) => {
  try {
    const pool = await getPool();
    const [rows] = await pool.execute(
      'SELECT user_id, email, name FROM `USER` WHERE user_id = ? AND login_status = \'active\' LIMIT 1',
      [request.user.userId],
    );
    if (!rows[0]) {
      response.status(404).json({ error: 'Account not found' });
      return;
    }
    response.json({ user: publicUser(rows[0]) });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
