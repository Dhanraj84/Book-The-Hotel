const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  capacity: {
    type: Number,
    required: true, // Number of guests
  },
  description: {
    type: String,
    required: true,
  },
  amenities: [String],
  availability: {
    type: Boolean,
    default: true,
  },
});

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a hotel name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a hotel description'],
    },
    propertyType: {
      type: String,
      required: true,
      enum: ['Hotel', 'Resort', 'Villa', 'Apartment', 'Cabin'],
      default: 'Hotel',
    },
    location: {
      address: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      country: {
        type: String,
        required: true,
      },
    },
    images: {
      type: [String],
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    pricePerNight: {
      type: Number,
      required: true, // Base price for listing search sorting
    },
    amenities: {
      type: [String],
      default: [],
    },
    rooms: [roomSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Hotel', hotelSchema);
