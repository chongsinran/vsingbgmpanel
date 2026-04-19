const express = require('express');
const { getEscortGirls, getSingaporeOnlineUsers, makeUserOffline, makeUserOnline, updateEscortStatus, updateOnlineUserAccount, updateOnlineUserEscort } = require('../services/onlineUserService');
const { getCrystalBalancesByUuids } = require('../services/userCurrencyService');

const router = express.Router();

router.get('/postgres/online-users/singapore', async (req, res) => {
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
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

router.get('/postgres/girls', async (req, res) => {
  try {
    const result = await getEscortGirls(req.query);

    res.json({
      success: true,
      count: result.rows.length,
      total: result.total,
      limit: result.limit,
      offset: result.offset,
      data: result.rows
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

router.post('/postgres/girls/:uid/escort', async (req, res) => {
  try {
    const result = await updateEscortStatus(req.params.uid, req.body?.escort);

    res.json({
      success: true,
      message: `Girls status updated for ${result.uid}.`,
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

router.post('/postgres/online-users/:uid/escort', async (req, res) => {
  try {
    const result = await updateOnlineUserEscort(req.params.uid, req.body?.escort);

    res.json({
      success: true,
      message: `Online user girls updated for ${result.uid}.`,
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

router.post('/postgres/online-users/:uid/user-acc', async (req, res) => {
  try {
    const result = await updateOnlineUserAccount(req.params.uid, req.body?.userAcc);

    res.json({
      success: true,
      message: `Online user account type updated for ${result.uid}.`,
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

router.post('/postgres/girls/:uid/make-online', async (req, res) => {
  try {
    const result = await makeUserOnline(req.params.uid);

    res.json({
      success: true,
      message: `Online date updated for ${result.uid}.`,
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

router.post('/postgres/girls/:uid/make-offline', async (req, res) => {
  try {
    const result = await makeUserOffline(req.params.uid);

    res.json({
      success: true,
      message: `Online user row deleted for ${result.uid}.`,
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Unexpected error.'
    });
  }
});

module.exports = router;
