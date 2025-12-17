const express = require('express');
const router = express.Router();
const { createTransaction, getMyTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createTransaction);
router.get('/my-transactions', protect, getMyTransactions);

module.exports = router;