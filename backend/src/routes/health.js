'use strict';

const express = require('express');
const { getPool } = require('../db');

const router = express.Router();

router.get('/', (request, response) => {
  response.json({
    status: 'ok',
    service: process.env.GAE_SERVICE || 'local',
    version: process.env.GAE_VERSION || 'development',
    timestamp: new Date().toISOString(),
  });
});

if (process.env.DB_HOST) {
  router.get('/database', async (request, response) => {
    try {
      const pool = await getPool();
      await pool.query('SELECT 1');
      response.json({ status: 'ok', database: 'MySQL on Compute Engine' });
    } catch (error) {
      console.error('Database health check failed:', error);
      response.status(503).json({
        status: 'unavailable',
        database: 'MySQL on Compute Engine',
        message: 'The database connection is not available.',
      });
    }
  });
}

module.exports = router;
