const express = require('express');

const {
  adjustCrystalBalance,
  counterTopupCrystalByUid,
  getCrystalUsers,
  getUserCurrencies,
  getUserCurrencyByType,
  getUserCurrencyTransactions
} = require('../services/userCurrencyService');

const router = express.Router();

function parseId(value, fieldName) {
  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    const error = new Error(`${fieldName} must be a positive integer.`);
    error.statusCode = 400;
    throw error;
  }

  return parsed;
}

function handleError(res, error) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: error.message || 'Unexpected error.'
  });
}

router.get('/users/:userId/currencies', async (req, res) => {
  try {
    const userId = parseId(req.params.userId, 'userId');
    const currencies = await getUserCurrencies(userId, req.query);

    res.json({
      success: true,
      count: currencies.length,
      data: currencies
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.get('/users/crystal', async (req, res) => {
  try {
    const result = await getCrystalUsers(req.query);

    res.json({
      success: true,
      count: result.rows.length,
      total: result.total,
      limit: result.limit,
      offset: result.offset,
      data: result.rows
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.post('/users/crystal/:userCurrencyId/adjust', async (req, res) => {
  try {
    const userCurrencyId = parseId(req.params.userCurrencyId, 'userCurrencyId');
    const result = await adjustCrystalBalance({
      userCurrencyId,
      operation: req.body?.operation,
      amount: req.body?.amount,
      remarks: req.body?.remarks,
      pinCode: req.body?.pinCode
    });

    res.json({
      success: true,
      message: 'Crystal balance updated successfully.',
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.post('/counter-topups/:uid', async (req, res) => {
  try {
    const result = await counterTopupCrystalByUid({
      uid: req.params.uid,
      amount: req.body?.amount,
      remarks: req.body?.remarks,
      pinCode: req.body?.pinCode
    });

    res.json({
      success: true,
      message: 'Counter topup completed successfully.',
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.get('/users/:userId/currencies/:countryId/:currencyType', async (req, res) => {
  try {
    const userId = parseId(req.params.userId, 'userId');
    const countryId = parseId(req.params.countryId, 'countryId');
    const currencyType = String(req.params.currencyType || '').trim().toUpperCase();

    if (!currencyType) {
      return res.status(400).json({
        success: false,
        message: 'currencyType is required.'
      });
    }

    const currency = await getUserCurrencyByType(userId, countryId, currencyType);

    if (!currency) {
      return res.status(404).json({
        success: false,
        message: 'User currency was not found.'
      });
    }

    res.json({
      success: true,
      data: currency
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.get('/user-currencies/:userCurrencyId/transactions', async (req, res) => {
  try {
    const userCurrencyId = parseId(req.params.userCurrencyId, 'userCurrencyId');
    const result = await getUserCurrencyTransactions(userCurrencyId, req.query);

    res.json({
      success: true,
      count: result.rows.length,
      total: result.total,
      limit: result.limit,
      offset: result.offset,
      data: result.rows
    });
  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;
