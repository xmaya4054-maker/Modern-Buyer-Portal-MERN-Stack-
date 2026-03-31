const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  propertyId: {
    type: String,
    required: [true, 'Property ID is required']
  },
  propertyName: {
    type: String,
    required: [true, 'Property Name is required']
  },
  propertyDetails: {
    price: String,
    location: String,
    image: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Favourite', favouriteSchema);
