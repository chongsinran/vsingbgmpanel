const express = require('express');
const { authenticateAdmin, updateSecurityPin, verifyAdminToken, verifySecurityPin } = require('../config/adminAuth');
const { requireAdminAuth, requireAdminRole } = require('../middleware/auth');

const router = express.Router();

router.post('/auth/login', (req, res) => {
  try {
    const username = String(req.body?.username || '').trim();
    const password = String(req.body?.password || '').trim();
    const result = authenticateAdmin(username, password);

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Login failed.'
    });
  }
});

router.get('/auth/session', requireAdminAuth, (req, res) => {
  try {
    const authorization = String(req.headers.authorization || '');
    const token = authorization.slice('Bearer '.length).trim();
    const payload = verifyAdminToken(token);

    res.json({
      success: true,
      data: {
        username: payload.sub,
        role: payload.role,
        expiresAt: payload.exp * 1000
      }
    });
  } catch (error) {
    res.status(error.statusCode || 401).json({
      success: false,
      message: error.message || 'Session invalid.'
    });
  }
});

router.post('/api/settings/pin', requireAdminAuth, requireAdminRole, (req, res) => {
  try {
    const currentPin = String(req.body?.currentPin || '').trim();
    const newPin = String(req.body?.newPin || '').trim();

    verifySecurityPin(currentPin);
    updateSecurityPin(newPin);

    res.json({
      success: true,
      message: 'PIN code updated successfully.'
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || 'Failed to update PIN code.'
    });
  }
});

module.exports = router;
