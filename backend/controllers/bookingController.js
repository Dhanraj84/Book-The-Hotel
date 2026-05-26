const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { hotelId, roomType, checkIn, checkOut, guests, totalAmount } = req.body;

    if (!hotelId || !roomType || !checkIn || !checkOut || !totalAmount) {
      return res.status(400).json({ success: false, message: 'Please provide all booking details' });
    }

    // Check check-in / check-out dates validity
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (checkInDate >= checkOutDate) {
      return res.status(400).json({ success: false, message: 'Check-out date must be after check-in date' });
    }

    // Verify hotel exists
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    // Find the specific room to ensure validity
    const room = hotel.rooms.find((r) => r.type === roomType);
    if (!room) {
      return res.status(404).json({ success: false, message: `Room type ${roomType} not found in this hotel` });
    }

    // Create the booking
    const booking = await Booking.create({
      user: req.user._id,
      hotel: hotelId,
      roomType,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      totalAmount,
      status: 'confirmed', // Defaults to confirmed for this booking flow
    });

    // Populate hotel details for response
    const populatedBooking = await Booking.findById(booking._id).populate({
      path: 'hotel',
      select: 'name location images rating propertyType',
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: populatedBooking,
    });
  } catch (error) {
    console.error('CreateBooking Error:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: 'hotel',
        select: 'name location images rating propertyType',
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error('GetMyBookings Error:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
};
