const { verifyAdminToken } = require('../config/adminAuth');

function requireAdminAuth(req, res, next) {
  try {
    const authorization = String(req.headers.authorization || '');

    if (!authorization.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authorization token is required.'
      });
    }

    const token = authorization.slice('Bearer '.length).trim();
    const payload = verifyAdminToken(token);

    req.admin = {
      username: payload.sub,
      role: payload.role
    };

    next();
  } catch (error) {
    res.status(error.statusCode || 401).json({
      success: false,
      message: error.message || 'Unauthorized.'
    });
  }
}

function requireAdminRole(req, res, next) {
  if (req.admin?.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin role is required.'
    });
  }

  next();
}

module.exports = {
  requireAdminAuth,
  requireAdminRole
};
