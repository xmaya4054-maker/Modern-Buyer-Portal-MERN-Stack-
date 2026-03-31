const User = require('../models/User');
const Favourite = require('../models/Favourite');
const Property = require('../models/Property');

// @desc    Get admin statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments({});
    const propertyCount = await Property.countDocuments({});
    
    // Get all favourites and group by user
    // In a production app, we might use aggregation, but for this task, a simple find and group is clearer
    const allFavourites = await Favourite.find({}).populate('user', 'email');
    
    // Summarize which users have saved which properties
    const userSavedSummary = {};
    allFavourites.forEach(fav => {
      const email = fav.user ? fav.user.email : 'Unknown User';
      if (!userSavedSummary[email]) {
        userSavedSummary[email] = [];
      }
      userSavedSummary[email].push({
        id: fav.propertyId,
        name: fav.propertyName
      });
    });

    res.json({
      userCount,
      propertyCount,
      userSavedSummary
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAdminStats };
