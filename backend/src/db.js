'use strict';

const { SecretManagerServiceClient } = require('@google-cloud/secret-manager');
const mysql = require('mysql2/promise');

let poolPromise;

async function getDatabasePassword() {
  if (process.env.DB_PASSWORD) {
    return process.env.DB_PASSWORD;
  }

  const secretId = process.env.DB_PASSWORD_SECRET;
  const projectId = process.env.GOOGLE_CLOUD_PROJECT;
  if (!secretId || !projectId) {
    throw new Error('Set DB_PASSWORD locally or DB_PASSWORD_SECRET in Google Cloud.');
  }

  const client = new SecretManagerServiceClient();
  const [version] = await client.accessSecretVersion({
    name: `projects/${projectId}/secrets/${secretId}/versions/latest`,
  });
  return version.payload.data.toString('utf8');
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
