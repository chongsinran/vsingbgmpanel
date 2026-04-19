const fs = require('fs');
const mysql = require('mysql2/promise');

let lastConnectionError = null;

function isEnabled(value) {
  return ['1', 'true', 'yes', 'on'].includes(String(value || '').toLowerCase());
}

function readFileIfPresent(filePath) {
  if (!filePath) {
    return undefined;
  }

  return fs.readFileSync(filePath, 'utf8');
}

function buildSslConfig() {
  if (!isEnabled(process.env.DB_SSL)) {
    return undefined;
  }

  const ssl = {
    rejectUnauthorized: !isEnabled(process.env.DB_SSL_REJECT_UNAUTHORIZED) ? false : true
  };

  const ca = readFileIfPresent(process.env.DB_SSL_CA_PATH);
  const cert = readFileIfPresent(process.env.DB_SSL_CERT_PATH);
  const key = readFileIfPresent(process.env.DB_SSL_KEY_PATH);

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

function buildPoolConfig() {
  const ssl = buildSslConfig();
  const baseConfig = {
    connectTimeout: Number(process.env.DB_CONNECT_TIMEOUT || 10000),
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
    queueLimit: 0,
    enableKeepAlive: !isEnabled(process.env.DB_DISABLE_KEEP_ALIVE)
  };

  if (ssl) {
    baseConfig.ssl = ssl;
  }

  if (process.env.DB_URI) {
    const url = new URL(process.env.DB_URI);

    return {
      host: url.hostname,
      port: Number(url.port || 3306),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: decodeURIComponent(url.pathname.replace(/^\//, '')),
      ...baseConfig
    };
  }

  return {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ...baseConfig
  };
}

const poolConfig = buildPoolConfig();
const pool = mysql.createPool(poolConfig);

async function testDatabaseConnection() {
  let connection;

  try {
    connection = await pool.getConnection();

    await connection.ping();
    lastConnectionError = null;
    console.log('MySQL connection established.');
  } catch (error) {
    lastConnectionError = error;
    throw error;
  } finally {
    if (connection) {
      connection.release();
    }
  }
}

async function checkDatabaseHealth() {
  let connection;

  try {
    connection = await pool.getConnection();

    await connection.ping();
    lastConnectionError = null;

    return {
      connected: true,
      error: null
    };
  } catch (error) {
    lastConnectionError = error;

    return {
      connected: false,
      error: {
        message: error.message,
        code: error.code || null,
        address: error.address || null,
        port: error.port || null
      }
    };
  } finally {
    if (connection) {
      connection.release();
    }
  }
}

function formatDatabaseError(error) {
  const details = [
    `host=${process.env.DB_HOST || 'uri'}`,
    `port=${process.env.DB_PORT || 3306}`
  ];

  if (error.code) {
    details.push(`code=${error.code}`);
  }

  if (process.env.DB_SSL) {
    details.push(`ssl=${process.env.DB_SSL}`);
  }

  return `${error.message} (${details.join(', ')})`;
}

module.exports = {
  pool,
  testDatabaseConnection,
  checkDatabaseHealth,
  formatDatabaseError
};
