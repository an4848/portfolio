// models/Visit.js
const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now
  },
  page: {
    type: String,
    default: '/'
  },
  userAgent: {
    type: String
  },
  browser: {
    type: String
  },
  device: {
    type: String
  },
  ip: {
    type: String
  }
});

module.exports = mongoose.model('Visit', visitSchema);
