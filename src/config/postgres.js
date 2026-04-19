const fs = require('fs');

let pg;

try {
  ({ Pool: pg } = require('pg'));
} catch (error) {
  pg = null;
}

function isEnabled(value) {
  return ['1', 'true', 'yes', 'on'].includes(String(value || '').toLowerCase());
}

function readFileIfPresent(filePath) {
  if (!filePath) {
    return undefined;
  }

  return fs.readFileSync(filePath, 'utf8');
}

function isPostgresEnabled() {
  return isEnabled(process.env.PG_ENABLED);
}

function buildPostgresSslConfig() {
  if (!isEnabled(process.env.PG_SSL)) {
    return undefined;
  }

  const ssl = {
    rejectUnauthorized: isEnabled(process.env.PG_SSL_REJECT_UNAUTHORIZED)
  };

  const ca = readFileIfPresent(process.env.PG_SSL_CA_PATH);
  const cert = readFileIfPresent(process.env.PG_SSL_CERT_PATH);
  const key = readFileIfPresent(process.env.PG_SSL_KEY_PATH);

  if (ca) {
    ssl.ca = ca;
  }

  if (cert) {
    ssl.cert = cert;
  }

  if (key) {
    ssl.key = key;
  }

  return ssl;
}

function buildPostgresConfig() {
  const ssl = buildPostgresSslConfig();
  const baseConfig = {
    connectionTimeoutMillis: Number(process.env.PG_CONNECT_TIMEOUT || 10000),
    max: Number(process.env.PG_CONNECTION_LIMIT || 10),
    keepAlive: !isEnabled(process.env.PG_DISABLE_KEEP_ALIVE)
  };

  if (ssl) {
    baseConfig.ssl = ssl;
  }

  if (process.env.PG_URI) {
    return {
      connectionString: process.env.PG_URI,
      ...baseConfig
    };
  }

  return {
    host: process.env.PG_HOST,
    port: Number(process.env.PG_PORT || 5432),
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    database: process.env.PG_NAME,
    ...baseConfig
  };
}

const postgresPool = isPostgresEnabled() && pg
  ? new pg(buildPostgresConfig())
  : null;

async function checkPostgresHealth() {
  if (!isPostgresEnabled()) {
    return {
      enabled: false,
      connected: false,
      error: null
    };
  }

  if (!pg || !postgresPool) {
    return {
      enabled: true,
      connected: false,
      error: {
        message: 'PostgreSQL support is enabled but the `pg` package is not installed.',
        code: 'PG_PACKAGE_MISSING'
      }
    };
  }

  try {
    const result = await postgresPool.query('SELECT NOW() AS server_time');

    return {
      enabled: true,
      connected: true,
      error: null,
      serverTime: result.rows[0]?.server_time || null
    };
  } catch (error) {
    return {
      enabled: true,
      connected: false,
      error: {
        message: error.message,
        code: error.code || null
      }
    };
  }
}

async function testPostgresConnection() {
  const health = await checkPostgresHealth();

  if (!health.enabled) {
    return health;
  }

  if (!health.connected) {
    const error = new Error(health.error?.message || 'PostgreSQL connection failed.');
    error.code = health.error?.code || 'PG_CONNECTION_FAILED';
    throw error;
  }

  console.log('PostgreSQL connection established.');
  return health;
}

module.exports = {
  postgresPool,
  isPostgresEnabled,
  checkPostgresHealth,
  testPostgresConnection
};
