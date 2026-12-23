const express = require('express');
const { testConnection } = require('../config/db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    await testConnection();
    res.json({
      status: 'ok',
      service: 'pawplan-api',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      status: 'degraded',
      service: 'pawplan-api',
      database: 'disconnected',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
});

module.exports = router;
