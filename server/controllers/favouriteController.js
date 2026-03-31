const Favourite = require('../models/Favourite');

// @desc    Get user favourites
// @route   GET /api/favourites
// @access  Private
const getFavourites = async (req, res) => {
  try {
    const favourites = await Favourite.find({ user: req.user.id });
    res.json(favourites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a property to favourites
// @route   POST /api/favourites
// @access  Private
const addFavourite = async (req, res) => {
  const { propertyId, propertyName, propertyDetails } = req.body;

  if (!propertyId || !propertyName) {
    return res.status(400).json({ message: 'Please provide property details' });
  }

  try {
    const exists = await Favourite.findOne({
      user: req.user.id,
      propertyId
    });

    if (exists) {
      return res.status(400).json({ message: 'Property already in favourites' });
    }

    const favourite = await Favourite.create({
      user: req.user.id,
      propertyId,
      propertyName,
      propertyDetails
    });

    res.status(201).json(favourite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove a property from favourites
// @route   DELETE /api/favourites/:id
// @access  Private
const removeFavourite = async (req, res) => {
  try {
    const favourite = await Favourite.findById(req.params.id);

    if (!favourite) {
      return res.status(404).json({ message: 'Favourite not found' });
    }

    // Check if user owns the favourite
    if (favourite.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await favourite.deleteOne();
    res.json({ message: 'Favourite removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getFavourites,
  addFavourite,
  removeFavourite
};
