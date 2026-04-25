const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    tour: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tour",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"],
    },
    comment: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// One user can only review the same tour once
reviewSchema.index({ user: 1, tour: 1 }, { unique: true });

// Auto calculate average rating on the Tour after a review is saved
reviewSchema.statics.calcAverageRating = async function (tourId) {
  const stats = await this.aggregate([
    { $match: { tour: tourId } },
    {
      $group: {
        _id: "$tour",
        avgRating: { $avg: "$rating" },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await mongoose.model("Tour").findByIdAndUpdate(tourId, {
      averageRating: stats[0].avgRating.toFixed(1),
      numReviews: stats[0].numReviews,
    });
  } else {
    // No reviews left — reset to default
    await mongoose.model("Tour").findByIdAndUpdate(tourId, {
      averageRating: 0,
      numReviews: 0,
    });
  }
};

// Trigger after save
reviewSchema.post("save", function () {
  this.constructor.calcAverageRating(this.tour);
});

// Trigger after delete
reviewSchema.post("findOneAndDelete", function (doc) {
  if (doc) {
    doc.constructor.calcAverageRating(doc.tour);
  }
});

module.exports = mongoose.model("Review", reviewSchema);