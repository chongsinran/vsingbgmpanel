const express = require('express');
const { getFomopayInvoices } = require('../services/fomopayInvoiceService');

const router = express.Router();

router.get('/postgres/fomopay-invoices', async (req, res) => {
  try {
    const result = await getFomopayInvoices(req.query);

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

module.exports = router;
