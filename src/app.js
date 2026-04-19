const path = require('path');
const express = require('express');

const authRoute = require('./routes/auth');
const fomopayInvoicesRoute = require('./routes/fomopayInvoices');
const healthRoute = require('./routes/health');
const { requireAdminAuth } = require('./middleware/auth');
const onlineUsersRoute = require('./routes/onlineUsers');
const userCurrenciesRoute = require('./routes/userCurrencies');

const app = express();
const publicDir = path.join(__dirname, '..', 'public');

app.use(express.json());
app.use(express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.use(authRoute);
app.use('/health', healthRoute);
app.use('/api', requireAdminAuth);
app.use('/api', userCurrenciesRoute);
app.use('/api', fomopayInvoicesRoute);
app.use('/api', onlineUsersRoute);

module.exports = app;
