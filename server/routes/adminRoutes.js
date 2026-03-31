const express = require('express');
const router = express.Router();
const { getAdminStats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// Admin-only analytics route
router.get('/stats', protect, admin, getAdminStats);

module.exports = router;
