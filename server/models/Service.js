const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Development', 'Design', 'Marketing', 'Music', 'Lifestyle', 'Other'],
  },
  price: {
    type: Number,
    required: true, // Cost in Time Credits (e.g., 2 credits)
  },
  location: {
    type: String, // e.g., "New York, NY" or "Remote"
    required: true,
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Links this service to the User who posted it
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);