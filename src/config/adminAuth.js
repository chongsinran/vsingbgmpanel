const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const credentialsPath = path.join(__dirname, '..', '..', 'admin-credentials.json');

function base64UrlEncode(value) {
  return Buffer.from(value)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(value) {
  const normalized = value
    .replaceAll('-', '+')
    .replaceAll('_', '/')
    .padEnd(Math.ceil(value.length / 4) * 4, '=');

  return Buffer.from(normalized, 'base64').toString('utf8');
}

function readAdminCredentials() {
  const file = fs.readFileSync(credentialsPath, 'utf8');
  const credentials = JSON.parse(file);

  if (!credentials.jwtSecret || !Array.isArray(credentials.users) || !credentials.users.length) {
    const error = new Error('admin-credentials.json must contain jwtSecret and a non-empty users array.');
    error.statusCode = 500;
    throw error;
  }

  if (!/^\d{4}$/.test(String(credentials.pinCode || ''))) {
    const error = new Error('admin-credentials.json must contain a 4-digit pinCode.');
    error.statusCode = 500;
    throw error;
  }

  return credentials;
}

function writeAdminCredentials(credentials) {
  fs.writeFileSync(credentialsPath, `${JSON.stringify(credentials, null, 2)}\n`, 'utf8');
}

function signJwt(payload, secret) {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const unsigned = `${encodedHeader}.${encodedPayload}`;
  const signature = crypto
    .createHmac('sha256', secret)
    .update(unsigned)
    .digest('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/g, '');

  return `${unsigned}.${signature}`;
}

function verifyJwt(token, secret) {
  const parts = String(token || '').split('.');

  if (parts.length !== 3) {
    const error = new Error('Invalid token format.');
    error.statusCode = 401;
    throw error;
  }

  const [encodedHeader, encodedPayload, receivedSignature] = parts;
  const unsigned = `${encodedHeader}.${encodedPayload}`;
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(unsigned)
    .digest('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/g, '');

  if (receivedSignature.length !== expectedSignature.length) {
    const error = new Error('Invalid token signature.');
    error.statusCode = 401;
    throw error;
  }

  if (!crypto.timingSafeEqual(Buffer.from(receivedSignature), Buffer.from(expectedSignature))) {
    const error = new Error('Invalid token signature.');
    error.statusCode = 401;
    throw error;
  }

  const payload = JSON.parse(base64UrlDecode(encodedPayload));

  if (!payload.exp || Date.now() >= Number(payload.exp) * 1000) {
    const error = new Error('Token expired.');
    error.statusCode = 401;
    throw error;
  }

  return payload;
}

function authenticateAdmin(username, password) {
  const credentials = readAdminCredentials();
  const matchedUser = credentials.users.find((user) => user.username === username && user.password === password);

  if (!matchedUser) {
    const error = new Error('Invalid username or password.');
    error.statusCode = 401;
    throw error;
  }

  const expiresInHours = Number(credentials.expiresInHours || 24);
  const issuedAtSeconds = Math.floor(Date.now() / 1000);
  const payload = {
    sub: matchedUser.username,
    role: matchedUser.role || 'staff',
    iat: issuedAtSeconds,
    exp: issuedAtSeconds + expiresInHours * 60 * 60
  };

  return {
    token: signJwt(payload, credentials.jwtSecret),
    username: matchedUser.username,
    role: matchedUser.role || 'staff',
    expiresAt: payload.exp * 1000
  };
}

function verifyAdminToken(token) {
  const credentials = readAdminCredentials();
  return verifyJwt(token, credentials.jwtSecret);
}

function verifySecurityPin(pinCode) {
  const credentials = readAdminCredentials();

  if (String(pinCode || '').trim() !== String(credentials.pinCode)) {
    const error = new Error('Invalid 4-digit PIN code.');
    error.statusCode = 401;
    throw error;
  }

  return true;
}

function updateSecurityPin(nextPinCode) {
  const credentials = readAdminCredentials();
  const normalizedPin = String(nextPinCode || '').trim();

  if (!/^\d{4}$/.test(normalizedPin)) {
    const error = new Error('PIN code must be exactly 4 digits.');
    error.statusCode = 400;
    throw error;
  }

  credentials.pinCode = normalizedPin;
  writeAdminCredentials(credentials);

  return {
    pinCodeUpdated: true
  };
}

module.exports = {
  authenticateAdmin,
  credentialsPath,
  updateSecurityPin,
  verifyAdminToken,
  verifySecurityPin
};
