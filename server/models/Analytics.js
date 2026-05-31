const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
  path: {
    type: String,
    required: true,
  },
  ipHash: {
    type: String,
    required: true,
  },
  userAgent: {
    type: String,
  },
  deviceType: {
    type: String,
    enum: ['Desktop', 'Tablet', 'Mobile', 'Unknown'],
    default: 'Unknown',
  },
  browser: {
    type: String,
    default: 'Unknown',
  },
  os: {
    type: String,
    default: 'Unknown',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Analytics', AnalyticsSchema);
