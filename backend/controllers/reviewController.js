const Review = require('../models/Review');
const Hotel = require('../models/Hotel');

// @desc    Add a review for a hotel
// @route   POST /api/reviews
// @access  Private
const addReview = async (req, res) => {
  try {
    const { hotelId, rating, comment } = req.body;

    if (!hotelId || !rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please provide all review details' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
    }

    // Verify hotel exists
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    // Check if user has already reviewed this hotel
    const alreadyReviewed = await Review.findOne({
      hotel: hotelId,
      user: req.user._id,
    });

    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this hotel' });
    }

    // Create the review
    const review = await Review.create({
      user: req.user._id,
      userName: req.user.name,
      hotel: hotelId,
      rating: Number(rating),
      comment,
    });

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      data: review,
    });
  } catch (error) {
    console.error('AddReview Error:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  addReview,
};
