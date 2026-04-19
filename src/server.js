require('dotenv').config();

const app = require('./app');
const noGstApp = require('./noGstApp');
const { testDatabaseConnection, formatDatabaseError } = require('./config/db');
const { isPostgresEnabled, testPostgresConnection } = require('./config/postgres');

const port = Number(process.env.PORT || 3000);
const noGstPort = Number(process.env.NO_GST_PORT || 30002);
const requireDbOnStartup = process.env.REQUIRE_DB_ON_STARTUP === 'true';
const requirePostgresOnStartup = process.env.REQUIRE_PG_ON_STARTUP === 'true';

async function startServer() {
  try {
    await testDatabaseConnection();
  } catch (error) {
    const message = formatDatabaseError(error);

    if (requireDbOnStartup) {
      console.error('Failed to start server:', message);
      process.exit(1);
    }

    console.warn('Database unavailable at startup:', message);
    console.warn('Starting Express without a database connection because REQUIRE_DB_ON_STARTUP is not true.');
  }

  if (isPostgresEnabled()) {
    try {
      await testPostgresConnection();
    } catch (error) {
      if (requirePostgresOnStartup) {
        console.error('Failed to start server: PostgreSQL startup check failed:', error.message);
        process.exit(1);
      }

      console.warn('PostgreSQL unavailable at startup:', error.message);
      console.warn('Starting Express without a PostgreSQL connection because REQUIRE_PG_ON_STARTUP is not true.');
    }
  }

  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });

  noGstApp.listen(noGstPort, () => {
    console.log(`NO GST panel is running on http://localhost:${noGstPort}`);
  });
}

startServer();
