'use strict';

const express = require('express');
const authRouter = require('./auth');
const resourcesRouter = require('./resources');
const stateRouter = require('./state');

const router = express.Router();

router.get('/', (request, response) => {
  response.json({
    name: 'LoveFridge API',
    version: 'v1',
    resources: [
      'users',
      'households',
      'household-members',
      'inventory',
      'recipes',
      'meal-plans',
      'shopping-lists',
    ],
    authentication: '/api/v1/auth',
    appState: '/api/v1/state',
  });
});

router.use('/auth', authRouter);
router.use('/state', stateRouter);
router.use('/', resourcesRouter);

module.exports = router;
