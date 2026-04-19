const { postgresPool, isPostgresEnabled } = require('../config/postgres');

function normalizePositiveInteger(value, fallback) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
}

async function getFomopayInvoices(options = {}) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const limit = normalizePositiveInteger(options.limit, 100);
  const offset = Math.max(Number(options.offset) || 0, 0);
  const minDate = Number(options.minDate || 1770307197);
  const name = String(options.name || '').trim();
  const uid = String(options.uid || '').trim();
  const orderId = String(options.orderid || '').trim();
  const startDate = String(options.startDate || '').trim();
  const endDate = String(options.endDate || '').trim();
  const filters = ['fi.date > $1'];
  const params = [minDate];

  if (name) {
    params.push(`%${name}%`);
    filters.push(`u.name ILIKE $${params.length}`);
  }

  if (uid) {
    params.push(`%${uid}%`);
    filters.push(`CAST(fi.userid AS TEXT) ILIKE $${params.length}`);
  }

  if (orderId) {
    params.push(`%${orderId}%`);
    filters.push(`CAST(fi.fomoorderid AS TEXT) ILIKE $${params.length}`);
  }

  if (startDate) {
    const startTimestamp = Math.floor(new Date(startDate).getTime() / 1000);

    if (Number.isFinite(startTimestamp)) {
      params.push(startTimestamp);
      filters.push(`fi.date >= $${params.length}`);
    }
  }

  if (endDate) {
    const endTimestamp = Math.floor(new Date(`${endDate}T23:59:59`).getTime() / 1000);

    if (Number.isFinite(endTimestamp)) {
      params.push(endTimestamp);
      filters.push(`fi.date <= $${params.length}`);
    }
  }

  const countParams = [...params];
  params.push(limit);
  params.push(offset);
  const query = `
    SELECT
      fi.fomoorderid,
      fi.userid,
      fi.date,
      fi.amount,
      fi.amountgained,
      u.name,
      u.picture
    FROM fomopayinvoice fi
    LEFT JOIN users u ON u.uid = fi.userid
    WHERE ${filters.join('\n      AND ')}
    ORDER BY fi.date DESC
    LIMIT $${params.length - 1}
    OFFSET $${params.length}
  `;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM fomopayinvoice fi
    LEFT JOIN users u ON u.uid = fi.userid
    WHERE ${filters.join('\n      AND ')}
  `;

  const result = await postgresPool.query(query, params);
  const countResult = await postgresPool.query(countQuery, countParams);

  return {
    rows: result.rows,
    total: Number(countResult.rows[0]?.total || 0),
    limit,
    offset
  };
}

module.exports = {
  getFomopayInvoices
};
