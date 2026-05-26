const Hotel = require('../models/Hotel');

// @desc    Get all hotels (with filtering, searching, sorting)
// @route   GET /api/hotels
// @access  Public
const getHotels = async (req, res) => {
  try {
    const {
      destination,
      minPrice,
      maxPrice,
      rating,
      propertyType,
      amenities,
      guests,
      sort,
    } = req.query;

    let query = {};

    // Destination filter (matches city or address or country, case-insensitive)
    if (destination) {
      query.$or = [
        { 'location.city': { $regex: destination, $options: 'i' } },
        { 'location.address': { $regex: destination, $options: 'i' } },
        { 'location.country': { $regex: destination, $options: 'i' } },
        { name: { $regex: destination, $options: 'i' } },
      ];
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.pricePerNight = {};
      if (minPrice) query.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
    }

    // Star rating filter
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    // Property Type filter (can support multiple comma-separated types)
    if (propertyType) {
      const types = propertyType.split(',');
      query.propertyType = { $in: types };
    }

    // Amenities filter (all matching amenities)
    if (amenities) {
      const amenitiesList = amenities.split(',');
      query.amenities = { $all: amenitiesList };
    }

    // Guests filter (filter hotels where at least one room can fit the requested guests)
    if (guests) {
      query.rooms = {
        $elemMatch: {
          capacity: { $gte: Number(guests) },
          availability: true,
        },
      };
    }

    // Sorting
    let sortOptions = {};
    if (sort) {
      if (sort === 'priceAsc') {
        sortOptions.pricePerNight = 1;
      } else if (sort === 'priceDesc') {
        sortOptions.pricePerNight = -1;
      } else if (sort === 'ratingDesc') {
        sortOptions.rating = -1;
      } else {
        sortOptions.createdAt = -1; // Default: newest
      }
    } else {
      sortOptions.createdAt = -1;
    }

    const hotels = await Hotel.find(query).sort(sortOptions);

    res.status(200).json({
      success: true,
      count: hotels.length,
      data: hotels,
    });
  } catch (error) {
    console.error('GetHotels Error:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get single hotel by ID
// @route   GET /api/hotels/:id
// @access  Public
const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    // Find and attach reviews for this hotel
    const Review = require('../models/Review');
    const reviews = await Review.find({ hotel: hotel._id }).populate({
      path: 'user',
      select: 'name',
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        ...hotel.toObject(),
        reviewsList: reviews,
      },
    });
  } catch (error) {
    console.error('GetHotelById Error:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getHotels,
  getHotelById,
};
