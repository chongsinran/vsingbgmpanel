# Express + MySQL starter

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env`

3. Fill in your MySQL credentials in `.env`

   Optional:
   - `DB_URI=mysql://user:password@host:3306/database` if you want one connection string instead of separate fields
   - `DB_CONNECT_TIMEOUT=10000` to cap startup wait time in milliseconds
   - `DB_CONNECTION_LIMIT=10` to tune pool size
   - `DB_SSL=true` to enable TLS
   - `DB_SSL_REJECT_UNAUTHORIZED=false` if your DB client works with relaxed certificate validation
   - `DB_SSL_CA_PATH=/path/to/ca.pem`, `DB_SSL_CERT_PATH=/path/to/client-cert.pem`, `DB_SSL_KEY_PATH=/path/to/client-key.pem` for certificate-based setups
   - `DB_DISABLE_KEEP_ALIVE=false` to leave TCP keepalive enabled unless your environment requires it off
   - `REQUIRE_DB_ON_STARTUP=false` to let Express start even if MySQL is unavailable
   - If DBeaver uses an SSH tunnel, create that tunnel separately and point `DB_HOST`/`DB_PORT` at the local forwarded endpoint used by the tunnel
   - PostgreSQL can be enabled separately with `PG_ENABLED=true`
   - PostgreSQL settings mirror the MySQL ones: `PG_HOST`, `PG_PORT`, `PG_USER`, `PG_PASSWORD`, `PG_NAME`, or `PG_URI`
   - PostgreSQL SSL can be configured with `PG_SSL`, `PG_SSL_REJECT_UNAUTHORIZED`, and optional `PG_SSL_*_PATH` PEM files
   - `REQUIRE_PG_ON_STARTUP=false` lets the app keep running even if PostgreSQL is enabled but unavailable

4. Run the app:

```bash
npm run dev
```

Or:

```bash
npm start
```

## Endpoints

- `GET /`
- `GET /health`
- `GET /health/postgres`
- `GET /api/users/:userId/currencies`
- `GET /api/users/:userId/currencies/:countryId/:currencyType`
- `GET /api/user-currencies/:userCurrencyId/transactions`

## User currency examples

List all active balances for user `123`:

```bash
GET /api/users/123/currencies
```

Get one wallet for user `123`, country `1`, currency `VGEM`:

```bash
GET /api/users/123/currencies/1/VGEM
```

Get the latest 20 transactions for wallet `88`:

```bash
GET /api/user-currencies/88/transactions?limit=20
```

## How to share your MySQL table structure

Run one of these in MySQL and send me the output.

### Show all tables

```sql
SHOW TABLES;
```

### Show the structure of one table

```sql
DESCRIBE your_table_name;
```

Or:

```sql
SHOW CREATE TABLE your_table_name;
```

### Export structure for all tables

Generate the statements:

```sql
SELECT CONCAT('SHOW CREATE TABLE `', table_name, '`;')
FROM information_schema.tables
WHERE table_schema = 'your_database_name';
```

Then run the generated statements and paste the results here.
