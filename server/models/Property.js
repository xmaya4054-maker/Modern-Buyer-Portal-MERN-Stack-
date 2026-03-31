const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a property name'],
    trim: true
  },
  price: {
    type: String,
    required: [true, 'Please provide a price']
  },
  location: {
    type: String,
    required: [true, 'Please provide a location']
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL']
  },
  description: {
    type: String,
    default: 'A beautiful property listing for your consideration.'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Property', propertySchema);
