const { pool } = require('../config/db');
const { verifySecurityPin } = require('../config/adminAuth');

const CRYSTAL_COUNTRY_ID = 3;
const CRYSTAL_CURRENCY_TYPE = 'CRYSTAL';
const ADMIN_ACTOR_ID = -1;

function normalizeBooleanFlag(value, fallback = 1) {
  if (value === undefined || value === null || value === '') {
    return fallback;
  }

  return Number(value) === 0 ? 0 : 1;
}

function normalizePositiveInteger(value, fallback) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
}

function normalizeLedgerDateRange(value, boundary) {
  const input = String(value || '').trim();

  if (!input) {
    return null;
  }

  const normalized = boundary === 'end'
    ? `${input}T23:59:59.999`
    : `${input}T00:00:00.000`;
  const timestamp = new Date(normalized).getTime();

  if (!Number.isFinite(timestamp)) {
    const error = new Error(`${boundary === 'end' ? 'endDate' : 'startDate'} is invalid.`);
    error.statusCode = 400;
    throw error;
  }

  return timestamp;
}

async function getUserCurrencies(userId, options = {}) {
  const show = normalizeBooleanFlag(options.show, 1);
  const status = options.status === undefined ? 1 : Number(options.status);

  const query = `
    SELECT
      uc.id,
      uc.user_id,
      uc.country_id,
      c.name AS country_name,
      c.key AS country_key,
      c.currency_code AS country_currency_code,
      uc.currency_type,
      uc.balance,
      uc.remarks,
      uc.status,
      uc.show,
      uc.record_created_at,
      uc.record_updated_at
    FROM user_currency uc
    INNER JOIN country c ON c.id = uc.country_id
    WHERE uc.user_id = ?
      AND uc.show = ?
      AND uc.status = ?
    ORDER BY uc.country_id ASC, uc.currency_type ASC
  `;

  const [rows] = await pool.query(query, [userId, show, status]);
  return rows;
}

async function getCrystalUsers(options = {}) {
  const limit = normalizePositiveInteger(options.limit, 100);
  const offset = Math.max(Number(options.offset) || 0, 0);
  const show = normalizeBooleanFlag(options.show, 1);
  const status = options.status === undefined ? 1 : Number(options.status);
  const name = String(options.name || '').trim();
  const uuid = String(options.uuid || '').trim();
  const filters = ['uc.country_id = ?', 'uc.currency_type = ?', 'uc.show = ?', 'uc.status = ?'];
  const params = [CRYSTAL_COUNTRY_ID, CRYSTAL_CURRENCY_TYPE, show, status];

  if (name) {
    filters.push('u.first_name LIKE ?');
    params.push(`%${name}%`);
  }

  if (uuid) {
    filters.push('u.uuid LIKE ?');
    params.push(`%${uuid}%`);
  }

  const query = `
    SELECT
      uc.id AS user_currency_id,
      uc.user_id,
      uc.balance,
      uc.currency_type,
      uc.country_id,
      u.first_name AS name,
      u.uuid,
      u.thumbnail,
      u.mobile_number
    FROM user_currency uc
    LEFT JOIN \`user\` u ON u.id = uc.user_id
    WHERE ${filters.join('\n      AND ')}
    ORDER BY u.first_name ASC, uc.id ASC
    LIMIT ?
    OFFSET ?
  `;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM user_currency uc
    LEFT JOIN \`user\` u ON u.id = uc.user_id
    WHERE ${filters.join('\n      AND ')}
  `;

  params.push(limit, offset);

  const [rows] = await pool.query(query, params);
  const [countRows] = await pool.query(countQuery, params.slice(0, params.length - 2));

  return {
    rows,
    total: Number(countRows[0]?.total || 0),
    limit,
    offset
  };
}

async function getUserCurrencyByType(userId, countryId, currencyType) {
  const query = `
    SELECT
      uc.id,
      uc.user_id,
      uc.country_id,
      c.name AS country_name,
      c.key AS country_key,
      c.currency_code AS country_currency_code,
      uc.currency_type,
      uc.balance,
      uc.remarks,
      uc.status,
      uc.show,
      uc.record_created_at,
      uc.record_updated_at
    FROM user_currency uc
    INNER JOIN country c ON c.id = uc.country_id
    WHERE uc.user_id = ?
      AND uc.country_id = ?
      AND uc.currency_type = ?
      AND uc.show = 1
      AND uc.status = 1
    LIMIT 1
  `;

  const [rows] = await pool.query(query, [userId, countryId, currencyType]);
  return rows[0] || null;
}

async function getCrystalBalancesByUuids(uids = []) {
  const normalizedUids = [...new Set(
    uids
      .map((uid) => String(uid || '').trim())
      .filter(Boolean)
  )];

  if (!normalizedUids.length) {
    return {};
  }

  const placeholders = normalizedUids.map(() => '?').join(', ');
  const query = `
    SELECT
      u.uuid,
      uc.id AS user_currency_id,
      uc.balance
    FROM \`user\` u
    LEFT JOIN user_currency uc
      ON uc.user_id = u.id
      AND uc.country_id = ?
      AND uc.currency_type = ?
      AND uc.\`show\` = 1
      AND uc.status = 1
    WHERE u.uuid IN (${placeholders})
  `;

  const [rows] = await pool.query(query, [CRYSTAL_COUNTRY_ID, CRYSTAL_CURRENCY_TYPE, ...normalizedUids]);

  return rows.reduce((accumulator, row) => {
    accumulator[row.uuid] = {
      userCurrencyId: row.user_currency_id || null,
      balance: row.balance === null || row.balance === undefined ? null : Number(row.balance)
    };
    return accumulator;
  }, {});
}

function normalizeAdjustmentAmount(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount) || amount <= 0) {
    const error = new Error('amount must be a positive number.');
    error.statusCode = 400;
    throw error;
  }

  return Number(amount.toFixed(2));
}

async function adjustCrystalBalance({ userCurrencyId, operation, amount, remarks, pinCode }) {
  const normalizedOperation = String(operation || '').trim().toLowerCase();
  const normalizedRemarks = String(remarks || '').trim();
  const normalizedAmount = normalizeAdjustmentAmount(amount);

  if (!['add', 'minus'].includes(normalizedOperation)) {
    const error = new Error('operation must be either add or minus.');
    error.statusCode = 400;
    throw error;
  }

  if (!normalizedRemarks) {
    const error = new Error('remarks is required.');
    error.statusCode = 400;
    throw error;
  }

  verifySecurityPin(pinCode);

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [walletRows] = await connection.query(
      `
        SELECT
          id,
          user_id,
          country_id,
          currency_type,
          balance,
          status,
          \`show\`
        FROM user_currency
        WHERE id = ?
          AND country_id = ?
          AND currency_type = ?
        FOR UPDATE
      `,
      [userCurrencyId, CRYSTAL_COUNTRY_ID, CRYSTAL_CURRENCY_TYPE]
    );

    const wallet = walletRows[0];

    if (!wallet) {
      const error = new Error('Crystal wallet not found.');
      error.statusCode = 404;
      throw error;
    }

    if (Number(wallet.show) !== 1 || Number(wallet.status) !== 1) {
      const error = new Error('Crystal wallet is not active.');
      error.statusCode = 400;
      throw error;
    }

    const balanceBefore = Number(wallet.balance || 0);
    const delta = normalizedOperation === 'add' ? normalizedAmount : -normalizedAmount;
    const balanceAfter = Number((balanceBefore + delta).toFixed(2));

    if (balanceAfter < 0) {
      const error = new Error('Insufficient crystal balance for this deduction.');
      error.statusCode = 400;
      throw error;
    }

    const now = Date.now();
    const transMode = normalizedOperation === 'add' ? 'CREDIT' : 'DEBIT';

    await connection.query(
      `
        UPDATE user_currency
        SET balance = ?,
            record_updated_by = ?,
            record_updated_at = ?
        WHERE id = ?
      `,
      [balanceAfter, ADMIN_ACTOR_ID, now, userCurrencyId]
    );

    const [transactionResult] = await connection.query(
      `
        INSERT INTO user_currency_transaction (
          user_currency_id,
          outlet_id,
          trans_type,
          trans_mode,
          trans_amount,
          balance_before,
          balance_after,
          trans_at,
          trans_charge_rate,
          trans_charge_fee,
          sender_id,
          receiver_id,
          parent_id,
          reference_id,
          refund_reason,
          refund_at,
          remarks,
          status,
          \`show\`,
          record_created_by,
          record_updated_by,
          record_created_at,
          record_updated_at
        ) VALUES (?, NULL, 'BGM_ADMIN', ?, ?, ?, ?, ?, NULL, NULL, ?, ?, 0, 0, NULL, 0, ?, 1, 1, ?, ?, ?, ?)
      `,
      [
        userCurrencyId,
        transMode,
        normalizedAmount,
        balanceBefore,
        balanceAfter,
        now,
        ADMIN_ACTOR_ID,
        wallet.user_id,
        normalizedRemarks,
        ADMIN_ACTOR_ID,
        ADMIN_ACTOR_ID,
        now,
        now
      ]
    );

    await connection.commit();

    return {
      userCurrencyId,
      userId: wallet.user_id,
      balanceBefore,
      balanceAfter,
      transactionId: transactionResult.insertId,
      operation: normalizedOperation,
      amount: normalizedAmount,
      remarks: normalizedRemarks
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function counterTopupCrystalByUid({ uid, amount, remarks, pinCode }) {
  return topupCrystalByUidWithType({
    uid,
    amount,
    remarks,
    pinCode,
    transType: 'BGM_GST_TRANS'
  });
}

async function topupCrystalByUidWithType({ uid, amount, remarks, pinCode, transType }) {
  const normalizedUid = String(uid || '').trim();
  const normalizedRemarks = String(remarks || '').trim();
  const normalizedAmount = normalizeAdjustmentAmount(amount);
  const normalizedTransType = String(transType || '').trim().toUpperCase();

  if (!normalizedUid) {
    const error = new Error('uid is required.');
    error.statusCode = 400;
    throw error;
  }

  if (!normalizedRemarks) {
    const error = new Error('remarks is required.');
    error.statusCode = 400;
    throw error;
  }

  if (!normalizedTransType) {
    const error = new Error('transType is required.');
    error.statusCode = 400;
    throw error;
  }

  verifySecurityPin(pinCode);

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [userRows] = await connection.query(
      `
        SELECT
          u.id,
          u.uuid
        FROM \`user\` u
        WHERE u.uuid = ?
        FOR UPDATE
      `,
      [normalizedUid]
    );

    const user = userRows[0];

    if (!user) {
      const error = new Error('User not found for this uid.');
      error.statusCode = 404;
      throw error;
    }

    const [walletRows] = await connection.query(
      `
        SELECT
          uc.id,
          uc.user_id,
          uc.country_id,
          uc.currency_type,
          uc.balance,
          uc.status,
          uc.\`show\`
        FROM user_currency uc
        WHERE uc.user_id = ?
          AND uc.country_id = ?
          AND uc.currency_type = ?
        FOR UPDATE
      `,
      [user.id, CRYSTAL_COUNTRY_ID, CRYSTAL_CURRENCY_TYPE]
    );

    let wallet = walletRows[0];

    if (!wallet) {
      const now = Date.now();
      const [walletInsertResult] = await connection.query(
        `
          INSERT INTO user_currency (
            user_id,
            country_id,
            currency_type,
            balance,
            remarks,
            status,
            \`show\`,
            record_created_by,
            record_updated_by,
            record_created_at,
            record_updated_at
          ) VALUES (?, ?, ?, 0.00, NULL, 1, 1, ?, ?, ?, ?)
        `,
        [user.id, CRYSTAL_COUNTRY_ID, CRYSTAL_CURRENCY_TYPE, ADMIN_ACTOR_ID, ADMIN_ACTOR_ID, now, now]
      );

      wallet = {
        id: walletInsertResult.insertId,
        user_id: user.id,
        country_id: CRYSTAL_COUNTRY_ID,
        currency_type: CRYSTAL_CURRENCY_TYPE,
        balance: 0,
        status: 1,
        show: 1
      };
    }

    if (Number(wallet.show) !== 1 || Number(wallet.status) !== 1) {
      const error = new Error('Crystal wallet is not active.');
      error.statusCode = 400;
      throw error;
    }

    const balanceBefore = Number(wallet.balance || 0);
    const balanceAfter = Number((balanceBefore + normalizedAmount).toFixed(2));
    const now = Date.now();
    await connection.query(
      `
        UPDATE user_currency
        SET balance = ?,
            record_updated_by = ?,
            record_updated_at = ?
        WHERE id = ?
      `,
      [balanceAfter, ADMIN_ACTOR_ID, now, wallet.id]
    );

    const [transactionResult] = await connection.query(
      `
        INSERT INTO user_currency_transaction (
          user_currency_id,
          outlet_id,
          trans_type,
          trans_mode,
          trans_amount,
          balance_before,
          balance_after,
          trans_at,
          trans_charge_rate,
          trans_charge_fee,
          sender_id,
          receiver_id,
          parent_id,
          reference_id,
          refund_reason,
          refund_at,
          remarks,
          status,
          \`show\`,
          record_created_by,
          record_updated_by,
          record_created_at,
          record_updated_at
        ) VALUES (?, NULL, ?, 'CREDIT', ?, ?, ?, ?, NULL, NULL, ?, ?, 0, 0, NULL, 0, ?, 1, 1, ?, ?, ?, ?)
      `,
      [
        wallet.id,
        normalizedTransType,
        normalizedAmount,
        balanceBefore,
        balanceAfter,
        now,
        ADMIN_ACTOR_ID,
        wallet.user_id,
        normalizedRemarks,
        ADMIN_ACTOR_ID,
        ADMIN_ACTOR_ID,
        now,
        now
      ]
    );

    await connection.commit();

    return {
      userCurrencyId: wallet.id,
      userId: wallet.user_id,
      uid: normalizedUid,
      balanceBefore,
      balanceAfter,
      transactionId: transactionResult.insertId,
      amount: normalizedAmount,
      remarks: normalizedRemarks,
      displayType: normalizedTransType,
      storedType: normalizedTransType
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function getUserCurrencyTransactions(userCurrencyId, options = {}) {
  const limit = normalizePositiveInteger(options.limit, 50);
  const offset = Math.max(Number(options.offset) || 0, 0);
  const show = normalizeBooleanFlag(options.show, 1);
  const status = options.status === undefined ? 1 : Number(options.status);
  const transMode = String(options.transMode || '').trim().toUpperCase();
  const startDate = normalizeLedgerDateRange(options.startDate, 'start');
  const endDate = normalizeLedgerDateRange(options.endDate, 'end');
  const filters = [
    'uct.user_currency_id = ?',
    'uct.show = ?',
    'uct.status = ?'
  ];
  const params = [userCurrencyId, show, status];

  if (['CREDIT', 'DEBIT'].includes(transMode)) {
    filters.push('uct.trans_mode = ?');
    params.push(transMode);
  }

  if (startDate !== null) {
    filters.push('uct.trans_at >= ?');
    params.push(startDate);
  }

  if (endDate !== null) {
    filters.push('uct.trans_at <= ?');
    params.push(endDate);
  }

  const query = `
    SELECT
      uct.id,
      uct.user_currency_id,
      uct.outlet_id,
      o.name AS outlet_name,
      uct.trans_type,
      uct.trans_mode,
      uct.trans_amount,
      uct.balance_before,
      uct.balance_after,
      uct.trans_at,
      uct.trans_charge_rate,
      uct.trans_charge_fee,
      uct.sender_id,
      uct.receiver_id,
      uct.parent_id,
      uct.reference_id,
      uct.refund_reason,
      uct.refund_at,
      uct.remarks,
      uct.status,
      uct.show,
      uct.record_created_at,
      uct.record_updated_at
    FROM user_currency_transaction uct
    LEFT JOIN outlet o ON o.id = uct.outlet_id
    WHERE ${filters.join('\n      AND ')}
    ORDER BY uct.trans_at DESC, uct.id DESC
    LIMIT ?
    OFFSET ?
  `;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM user_currency_transaction uct
    WHERE ${filters.join('\n      AND ')}
  `;

  const [rows] = await pool.query(query, [...params, limit, offset]);
  const [countRows] = await pool.query(countQuery, params);

  return {
    rows,
    total: Number(countRows[0]?.total || 0),
    limit,
    offset
  };
}

async function getTransactionsByType(options = {}) {
  const limit = normalizePositiveInteger(options.limit, 50);
  const offset = Math.max(Number(options.offset) || 0, 0);
  const show = normalizeBooleanFlag(options.show, 1);
  const status = options.status === undefined ? 1 : Number(options.status);
  const transType = String(options.transType || '').trim().toUpperCase();
  const startDate = normalizeLedgerDateRange(options.startDate, 'start');
  const endDate = normalizeLedgerDateRange(options.endDate, 'end');
  const name = String(options.name || '').trim();
  const uid = String(options.uid || '').trim();
  const filters = [
    'uct.trans_type = ?',
    'uct.show = ?',
    'uct.status = ?',
    'uc.country_id = ?',
    'uc.currency_type = ?'
  ];
  const params = [transType, show, status, CRYSTAL_COUNTRY_ID, CRYSTAL_CURRENCY_TYPE];

  if (name) {
    filters.push('u.first_name LIKE ?');
    params.push(`%${name}%`);
  }

  if (uid) {
    filters.push('u.uuid LIKE ?');
    params.push(`%${uid}%`);
  }

  if (startDate !== null) {
    filters.push('uct.trans_at >= ?');
    params.push(startDate);
  }

  if (endDate !== null) {
    filters.push('uct.trans_at <= ?');
    params.push(endDate);
  }

  const query = `
    SELECT
      uct.id,
      uct.user_currency_id,
      uc.user_id,
      u.first_name AS name,
      u.uuid,
      u.thumbnail,
      uct.trans_type,
      uct.trans_mode,
      uct.trans_amount,
      uct.balance_before,
      uct.balance_after,
      uct.trans_at,
      uct.remarks,
      uct.reference_id,
      uct.record_created_at
    FROM user_currency_transaction uct
    INNER JOIN user_currency uc ON uc.id = uct.user_currency_id
    LEFT JOIN \`user\` u ON u.id = uc.user_id
    WHERE ${filters.join('\n      AND ')}
    ORDER BY uct.trans_at DESC, uct.id DESC
    LIMIT ?
    OFFSET ?
  `;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM user_currency_transaction uct
    INNER JOIN user_currency uc ON uc.id = uct.user_currency_id
    LEFT JOIN \`user\` u ON u.id = uc.user_id
    WHERE ${filters.join('\n      AND ')}
  `;

  const [rows] = await pool.query(query, [...params, limit, offset]);
  const [countRows] = await pool.query(countQuery, params);

  return {
    rows,
    total: Number(countRows[0]?.total || 0),
    limit,
    offset
  };
}

module.exports = {
  adjustCrystalBalance,
  counterTopupCrystalByUid,
  getCrystalBalancesByUuids,
  getCrystalUsers,
  getTransactionsByType,
  getUserCurrencies,
  getUserCurrencyByType,
  getUserCurrencyTransactions,
  topupCrystalByUidWithType
};
