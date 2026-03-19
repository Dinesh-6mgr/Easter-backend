const mongoose = require('mongoose');

// Single document that holds the total visitor count
const visitorSchema = new mongoose.Schema({
  count: { type: Number, default: 0 },
});

module.exports = mongoose.model('Visitor', visitorSchema);
