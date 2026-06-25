const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  originalUrl: {
    type: String,
    required: true
  },
  processedUrl: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['processing', 'completed', 'failed'],
    default: 'processing'
  },
  fileSize: {
    type: Number  // in bytes
  },
  errorMessage: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Image', imageSchema);
