const path = require('path');
const express = require('express');

const authRoute = require('./routes/auth');
const healthRoute = require('./routes/health');
const { requireAdminAuth } = require('./middleware/auth');
const noGstRoute = require('./routes/noGst');

const app = express();
const publicDir = path.join(__dirname, '..', 'public-nogst');
const sharedPublicDir = path.join(__dirname, '..', 'public');

app.use(express.json());
app.use(express.static(publicDir));
app.use(express.static(sharedPublicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.use(authRoute);
app.use('/health', healthRoute);
app.use('/api', requireAdminAuth);
app.use('/api', noGstRoute);

module.exports = app;
