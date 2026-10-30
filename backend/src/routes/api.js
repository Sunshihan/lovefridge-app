'use strict';

const express = require('express');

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
    note: 'Resource endpoints will be connected to the relational database in the next backend phase.',
  });
});

module.exports = router;
