const { postgresPool, isPostgresEnabled } = require('../config/postgres');

function normalizePositiveInteger(value, fallback) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
}

function buildSingaporeOnlineCondition(alias = 'ou') {
  return `
    (
      LOWER(CAST(${alias}.country AS TEXT)) = LOWER('singapore')
      OR LOWER(CAST(${alias}.location_id AS TEXT)) = LOWER('sg_flexlive')
      OR LOWER(CAST(${alias}.location_id AS TEXT)) LIKE LOWER('sg\\_%') ESCAPE '\\'
      OR LOWER(CAST(${alias}.location AS TEXT)) LIKE LOWER('sg\\_%') ESCAPE '\\'
    )
  `;
}

function buildNormalizedEpochMillisSql(expression) {
  return `CASE WHEN ${expression} < 1000000000000 THEN ${expression} * 1000 ELSE ${expression} END`;
}

function getCurrentOnlineWindowStartMillis() {
  const malaysiaOffsetMillis = 8 * 60 * 60 * 1000;
  const nowMillis = Date.now();
  const malaysiaNow = new Date(nowMillis + malaysiaOffsetMillis);
  const resetPointMalaysia = new Date(malaysiaNow);

  resetPointMalaysia.setUTCHours(6, 0, 0, 0);

  if (malaysiaNow < resetPointMalaysia) {
    resetPointMalaysia.setUTCDate(resetPointMalaysia.getUTCDate() - 1);
  }

  return resetPointMalaysia.getTime() - malaysiaOffsetMillis;
}

async function getSingaporeOnlineUsers(options = {}) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const limit = normalizePositiveInteger(options.limit, 20);
  const offset = Math.max(Number(options.offset) || 0, 0);
  const name = String(options.name || '').trim();
  const uid = String(options.uid || '').trim();
  const filters = [];
  const params = [getCurrentOnlineWindowStartMillis()];

  if (name) {
    params.push(`%${name}%`);
    filters.push(`u.name ILIKE $${params.length}`);
  }

  if (uid) {
    params.push(`%${uid}%`);
    filters.push(`CAST(ro.uid AS TEXT) ILIKE $${params.length}`);
  }

  const whereClause = filters.length ? `WHERE ${filters.join('\n      AND ')}` : '';
  const countParams = [...params];
  params.push(limit, offset);

  const query = `
    WITH recent_online AS (
      SELECT DISTINCT ON (ou.uid)
        ou.uid,
        ou.user_acc,
        ou.country,
        ou.location,
        ou.location_id,
        ou.date
      FROM onlineuser ou
      WHERE ${buildSingaporeOnlineCondition('ou')}
        AND ${buildNormalizedEpochMillisSql('ou.date')} >= $1
      ORDER BY ou.uid, ou.date DESC
    )
    SELECT
      ro.uid,
      ro.user_acc,
      ro.country,
      ro.date,
      u.name,
      u.picture,
      u.flex_escort AS escort
    FROM recent_online ro
    LEFT JOIN users u ON u.uid = ro.uid
    ${whereClause}
    ORDER BY COALESCE(u.flex_escort, FALSE) DESC, ro.date DESC, ro.uid ASC
    LIMIT $${params.length - 1}
    OFFSET $${params.length}
  `;

  const countQuery = `
    WITH recent_online AS (
      SELECT DISTINCT ON (ou.uid)
        ou.uid,
        ou.user_acc,
        ou.country,
        ou.location,
        ou.location_id,
        ou.date
      FROM onlineuser ou
      WHERE ${buildSingaporeOnlineCondition('ou')}
        AND ${buildNormalizedEpochMillisSql('ou.date')} >= $1
      ORDER BY ou.uid, ou.date DESC
    )
    SELECT COUNT(*) AS total
    FROM recent_online ro
    LEFT JOIN users u ON u.uid = ro.uid
    ${whereClause}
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

async function getEscortGirls(options = {}) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const limit = normalizePositiveInteger(options.limit, 20);
  const offset = Math.max(Number(options.offset) || 0, 0);
  const params = [limit, offset];

  const query = `
    WITH latest_online AS (
      SELECT DISTINCT ON (ou.uid)
        ou.uid,
        ou.date
      FROM onlineuser ou
      WHERE ${buildSingaporeOnlineCondition('ou')}
      ORDER BY ou.uid, ou.date DESC
    )
    SELECT
      u.uid,
      u.name,
      u.picture,
      u.flex_escort AS escort,
      lo.date AS online_date
    FROM users u
    LEFT JOIN latest_online lo ON lo.uid = u.uid
    WHERE u.flex_escort = TRUE
    ORDER BY u.name ASC NULLS LAST, u.uid ASC
    LIMIT $1
    OFFSET $2
  `;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM users u
    WHERE u.flex_escort = TRUE
  `;

  const result = await postgresPool.query(query, params);
  const countResult = await postgresPool.query(countQuery);

  return {
    rows: result.rows,
    total: Number(countResult.rows[0]?.total || 0),
    limit,
    offset
  };
}

async function updateEscortStatus(uid, escort) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    const error = new Error('uid is required.');
    error.statusCode = 400;
    throw error;
  }

  const result = await postgresPool.query(
    `
      UPDATE users
      SET flex_escort = $1
      WHERE uid = $2
      RETURNING uid, name, picture, flex_escort AS escort
    `,
    [Boolean(escort), normalizedUid]
  );

  if (!result.rows.length) {
    const error = new Error('Girl record was not found.');
    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
}

async function updateOnlineUserEscort(uid, escort) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    const error = new Error('uid is required.');
    error.statusCode = 400;
    throw error;
  }

  const result = await postgresPool.query(
    `
      UPDATE onlineuser
      SET escort = $1
      WHERE uid = $2
        AND ${buildSingaporeOnlineCondition('onlineuser')}
      RETURNING uid, country, date, escort
    `,
    [Boolean(escort), normalizedUid]
  );

  return {
    uid: normalizedUid,
    affectedRows: result.rowCount || 0,
    rows: result.rows
  };
}

async function updateOnlineUserAccount(uid, userAcc) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const normalizedUid = String(uid || '').trim();
  const normalizedUserAcc = Number(userAcc);

  if (!normalizedUid) {
    const error = new Error('uid is required.');
    error.statusCode = 400;
    throw error;
  }

  if (![0, 10].includes(normalizedUserAcc)) {
    const error = new Error('user_acc must be either 0 or 10.');
    error.statusCode = 400;
    throw error;
  }

  const result = await postgresPool.query(
    `
      UPDATE onlineuser
      SET user_acc = $1
      WHERE uid = $2
      RETURNING uid, user_acc
    `,
    [normalizedUserAcc, normalizedUid]
  );

  if (!result.rows.length) {
    const error = new Error('Online user record was not found.');
    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
}

async function makeUserOnline(uid) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    const error = new Error('uid is required.');
    error.statusCode = 400;
    throw error;
  }

  const now = Date.now();
  const updateResult = await postgresPool.query(
    `
      UPDATE onlineuser
      SET date = $1,
          incognito = FALSE,
          escort = TRUE,
          location = 'Flex Live',
          location_id = 'sg_flexlive'
      WHERE uid = $2
      RETURNING uid, country, date, location_id
    `,
    [now, normalizedUid]
  );

  if (updateResult.rows.length) {
    return updateResult.rows[0];
  }

  const insertResult = await postgresPool.query(
    `
      INSERT INTO onlineuser (
        uid,
        incognito,
        location,
        location_id,
        date,
        country,
        multi_title,
        escort
      ) VALUES ($1, FALSE, 'Flex Live', 'sg_flexlive', $2, 'singapore', '[]', TRUE)
      RETURNING uid, country, date, location_id
    `,
    [normalizedUid, now]
  );

  return insertResult.rows[0];
}

async function makeUserOffline(uid) {
  if (!isPostgresEnabled() || !postgresPool) {
    const error = new Error('PostgreSQL is not enabled or the PostgreSQL client is unavailable.');
    error.statusCode = 503;
    throw error;
  }

  const normalizedUid = String(uid || '').trim();

  if (!normalizedUid) {
    const error = new Error('uid is required.');
    error.statusCode = 400;
    throw error;
  }

  const result = await postgresPool.query(
    `
      DELETE FROM onlineuser
      WHERE uid = $1
        AND ${buildSingaporeOnlineCondition('onlineuser')}
      RETURNING uid, country, date
    `,
    [normalizedUid]
  );

  if (!result.rows.length) {
    const error = new Error('No matching onlineuser record was found for this uid.');
    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
}

module.exports = {
  getEscortGirls,
  getSingaporeOnlineUsers,
  makeUserOffline,
  makeUserOnline,
  updateOnlineUserAccount,
  updateOnlineUserEscort,
  updateEscortStatus
};
