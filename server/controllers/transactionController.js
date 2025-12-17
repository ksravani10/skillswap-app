const Transaction = require('../models/Transaction');
const User = require('../models/User');
const Service = require('../models/Service');

// @desc    Buy a service (Transfer Credits)
// @route   POST /api/transactions
// @access  Private
const createTransaction = async (req, res) => {
  try {
    const { serviceId } = req.body;
    const buyerId = req.user.id;

    // 1. Find the service and the seller
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    const sellerId = service.provider;
    const cost = service.price;

    // 2. Prevent buying your own service
    if (buyerId === sellerId.toString()) {
      return res.status(400).json({ message: 'You cannot buy your own service' });
    }

    // 3. Check if Buyer has enough money
    const buyer = await User.findById(buyerId);
    if (buyer.walletBalance < cost) {
      return res.status(400).json({ message: 'Insufficient credits' });
    }

    // 4. EXECUTE THE TRADE (Atomic-like logic)
    // Deduct from Buyer
    buyer.walletBalance -= cost;
    await buyer.save();

    // Add to Seller
    const seller = await User.findById(sellerId);
    seller.walletBalance += cost;
    await seller.save();

    // Create Receipt
    const transaction = await Transaction.create({
      service: serviceId,
      buyer: buyerId,
      seller: sellerId,
      cost,
      status: 'completed',
    });

    res.status(201).json({ 
      message: 'Transaction successful', 
      transaction, 
      newBalance: buyer.walletBalance 
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my transaction history (Orders & Sales)
// @route   GET /api/transactions/my-transactions
// @access  Private
const getMyTransactions = async (req, res) => {
  try {
    // 1. Orders: Things I bought (I am the buyer)
    const orders = await Transaction.find({ buyer: req.user.id })
      .populate('service', 'title') // Get the service name
      .populate('seller', 'name email'); // Get the seller's name

    // 2. Sales: Things I sold (I am the seller)
    // THIS IS HOW YOU SEE EARNED CREDITS!
    const sales = await Transaction.find({ seller: req.user.id })
      .populate('service', 'title')
      .populate('buyer', 'name email'); 

    res.json({ orders, sales });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { createTransaction, getMyTransactions };