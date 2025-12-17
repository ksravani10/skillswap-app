const express = require('express');
const router = express.Router();
const { getServices, createService, getMyServices, deleteService } = require('../controllers/serviceController');
const { protect } = require('../middleware/authMiddleware');

// Public Route: Anyone can see services
router.get('/', getServices);

// Private Route: Only logged-in users can post (Notice the 'protect' added here)
router.post('/', protect, createService);
router.get('/my-services', protect, getMyServices);
router.delete('/:id', protect, deleteService);

module.exports = router;