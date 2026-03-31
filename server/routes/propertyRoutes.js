const express = require('express');
const router = express.Router();
const {
  getProperties,
  createProperty,
  updateProperty,
  deleteProperty
} = require('../controllers/propertyController');
const { protect, admin } = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

// Public route to view listings
router.get('/', getProperties);

// Admin only routes for management
router.post('/', protect, admin, upload.single('image'), createProperty);
router.put('/:id', protect, admin, upload.single('image'), updateProperty);
router.delete('/:id', protect, admin, deleteProperty);

module.exports = router;
