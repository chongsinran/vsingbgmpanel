const express = require('express');
const { checkDatabaseHealth, pool } = require('../config/db');
const { checkPostgresHealth } = require('../config/postgres');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT NOW() AS serverTime');
    const postgresHealth = await checkPostgresHealth();

    res.json({
      success: true,
      message: 'API is running.',
      databaseConnected: true,
      mysqlTime: rows[0].serverTime,
      postgres: postgresHealth
    });
  } catch (error) {
    const dbHealth = await checkDatabaseHealth();
    const postgresHealth = await checkPostgresHealth();

    res.status(503).json({
      success: false,
      message: 'API is running, but the database is unavailable.',
      databaseConnected: dbHealth.connected,
      postgres: postgresHealth,
      error: dbHealth.error || {
        message: error.message,
        code: error.code || null
      }
    });
  }
});

router.get('/postgres', async (req, res) => {
  const health = await checkPostgresHealth();

  if (!health.enabled) {
    return res.status(200).json({
      success: true,
      message: 'PostgreSQL is disabled.',
      postgres: health
    });
  }

  if (!health.connected) {
    return res.status(503).json({
      success: false,
      message: 'PostgreSQL is unavailable.',
      postgres: health
    });
  }

  res.json({
    success: true,
    message: 'PostgreSQL is connected.',
    postgres: health
  });
});

module.exports = router;
