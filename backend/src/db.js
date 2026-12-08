'use strict';

const mysql = require('mysql2/promise');
const { getSecret } = require('./secrets');

let poolPromise;

async function getDatabasePassword() {
  return getSecret({
    environmentName: 'DB_PASSWORD',
    secretNameEnvironment: 'DB_PASSWORD_SECRET',
  });
}

function requiredEnvironment(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required database setting: ${name}`);
  }
  return value;
}

async function createPool() {
  return mysql.createPool({
    host: requiredEnvironment('DB_HOST'),
    port: Number.parseInt(process.env.DB_PORT || '3306', 10),
    user: requiredEnvironment('DB_USER'),
    password: await getDatabasePassword(),
    database: requiredEnvironment('DB_NAME'),
    connectionLimit: Number.parseInt(process.env.DB_POOL_SIZE || '5', 10),
    waitForConnections: true,
    queueLimit: 0,
    enableKeepAlive: true,
  });
}

function getPool() {
  if (!poolPromise) {
    poolPromise = createPool().catch((error) => {
      poolPromise = undefined;
      throw error;
    });
  }
  return poolPromise;
}

async function closePool() {
  if (poolPromise) {
    const pool = await poolPromise;
    await pool.end();
    poolPromise = undefined;
  }
}

module.exports = { closePool, getPool };
