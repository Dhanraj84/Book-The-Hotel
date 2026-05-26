const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: [true, 'Please add a rating between 1 and 5'],
    },
    comment: {
      type: String,
      required: [true, 'Please add a comment'],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent user from submitting more than one review per hotel
reviewSchema.index({ hotel: 1, user: 1 }, { unique: true });

// Static method to get average rating and update Hotel document
reviewSchema.statics.getAverageRating = async function (hotelId) {
  const obj = await this.aggregate([
    {
      $match: { hotel: hotelId },
    },
    {
      $group: {
        _id: '$hotel',
        averageRating: { $avg: '$rating' },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  try {
    if (obj.length > 0) {
      await mongoose.model('Hotel').findByIdAndUpdate(hotelId, {
        rating: Math.round(obj[0].averageRating * 10) / 10,
        numReviews: obj[0].numReviews,
      });
    } else {
      await mongoose.model('Hotel').findByIdAndUpdate(hotelId, {
        rating: 0,
        numReviews: 0,
      });
    }
  } catch (err) {
    console.error('Error updating average rating:', err);
  }
};

// Call getAverageRating after save
reviewSchema.post('save', function () {
  this.constructor.getAverageRating(this.hotel);
});

// Call getAverageRating before remove (in case a review is deleted)
reviewSchema.post('remove', function () {
  this.constructor.getAverageRating(this.hotel);
});

module.exports = mongoose.model('Review', reviewSchema);
