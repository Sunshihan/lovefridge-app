'use strict';

const app = require('./src/app');
const { closePool } = require('./src/db');

const port = Number.parseInt(process.env.PORT || '8080', 10);

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`LoveFridge API listening on port ${port}`);
});

function shutDown(signal) {
  console.log(`${signal} received; closing HTTP server`);
  server.close(async () => {
    try {
      await closePool();
      process.exit(0);
    } catch (error) {
      console.error('Could not close database connections cleanly:', error);
      process.exit(1);
    }
  });
}

process.on('SIGTERM', () => shutDown('SIGTERM'));
process.on('SIGINT', () => shutDown('SIGINT'));
