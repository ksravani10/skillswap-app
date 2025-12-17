const Service = require('../models/Service');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res) => {
  try {
    // .populate('provider', 'name') replaces the user ID with their actual Name
    const services = await Service.find().populate('provider', 'name email');
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new service
// @route   POST /api/services
// @access  Private (Login Required)
const createService = async (req, res) => {
  try {
    const { title, description, category, price, location } = req.body;

    if (!title || !description || !price || !location) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    const service = await Service.create({
      title,
      description,
      category,
      price,
      location,
      provider: req.user.id, // We get this ID from the middleware (coming next)
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get services posted by the logged-in user
// @route   GET /api/services/my-services
// @access  Private
const getMyServices = async (req, res) => {
  try {
    const services = await Service.find({ provider: req.user.id });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check if the user trying to delete OWNS the service
    if (service.provider.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await service.deleteOne();
    res.json({ message: 'Service removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getServices, createService, getMyServices, deleteService };
