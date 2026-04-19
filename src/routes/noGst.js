const express = require('express');

const { getSingaporeOnlineUsers, updateOnlineUserAccount } = require('../services/onlineUserService');
const { getCrystalBalancesByUuids, getTransactionsByType, topupCrystalByUidWithType } = require('../services/userCurrencyService');

const router = express.Router();

function handleError(res, error) {
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Unexpected error.'
  });
}

router.get('/no-gst/online-users', async (req, res) => {
  try {
    const result = await getSingaporeOnlineUsers(req.query);
    const balancesByUid = await getCrystalBalancesByUuids(result.rows.map((row) => row.uid));
    const rows = result.rows.map((row) => ({
      ...row,
      crystal_balance: balancesByUid[row.uid]?.balance ?? null,
      crystal_user_currency_id: balancesByUid[row.uid]?.userCurrencyId ?? null
    }));

    res.json({
      success: true,
      count: rows.length,
      total: result.total,
      limit: result.limit,
      offset: result.offset,
      data: rows
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.post('/no-gst/online-users/:uid/user-acc', async (req, res) => {
  try {
    const result = await updateOnlineUserAccount(req.params.uid, req.body?.userAcc);

    res.json({
      success: true,
      message: `Online user account type updated for ${result.uid}.`,
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.post('/no-gst/topups/:uid', async (req, res) => {
  try {
    const result = await topupCrystalByUidWithType({
      uid: req.params.uid,
      amount: req.body?.amount,
      remarks: req.body?.remarks,
      pinCode: req.body?.pinCode,
      transType: 'BGM_NO_GST'
    });

    res.json({
      success: true,
      message: 'NO GST topup completed successfully.',
      data: result
    });
  } catch (error) {
    handleError(res, error);
  }
});

router.get('/no-gst/transactions', async (req, res) => {
  try {
    const result = await getTransactionsByType({
      ...req.query,
      transType: 'BGM_NO_GST'
    });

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
