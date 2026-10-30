'use strict';

const cors = require('cors');
const express = require('express');
const helmet = require('helmet');

const healthRouter = require('./routes/health');
const apiRouter = require('./routes/api');

const app = express();

// App Engine terminates HTTPS before forwarding requests to this service.
app.set('trust proxy', 1);
app.disable('x-powered-by');

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    // Requests without an Origin include health checks and server-to-server calls.
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error('Origin is not allowed by CORS'));
  },
}));
app.use(express.json({ limit: '1mb' }));

app.get('/', (request, response) => {
  response.json({
    service: 'LoveFridge API',
    status: 'running',
    documentation: '/api/v1',
    health: '/api/health',
  });
});

app.use('/api/health', healthRouter);
app.use('/api/v1', apiRouter);

app.use((request, response) => {
  response.status(404).json({
    error: 'Not Found',
    message: `No route exists for ${request.method} ${request.originalUrl}`,
  });
});

app.use((error, request, response, next) => {
  void next;
  console.error(error);

  const isCorsError = error.message === 'Origin is not allowed by CORS';
  response.status(isCorsError ? 403 : 500).json({
    error: isCorsError ? 'CORS Forbidden' : 'Internal Server Error',
    message: isCorsError ? error.message : 'The server could not process the request.',
  });
});

module.exports = app;
