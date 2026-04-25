const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Tour = require("../models/Tour");

// POST /api/reviews — customer leaves a review
const createReview = async (req, res) => {
  try {
    const { tourId, rating, comment } = req.body;

    // 1. Check tour exists
    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    // 2. Check customer actually booked this tour
    const booking = await Booking.findOne({
      user: req.user.id,
      tour: tourId,
      status: { $ne: "cancelled" },
    });

    if (!booking) {
      return res.status(403).json({
        message: "You can only review tours you have booked",
      });
    }

    // 3. Create review (unique index handles duplicate review attempt)
    const review = await Review.create({
      user: req.user.id,
      tour: tourId,
      rating,
      comment,
    });

    res.status(201).json({ message: "Review submitted successfully", review });
  } catch (error) {
    // Duplicate review attempt
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this tour" });
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/reviews/tour/:tourId — anyone can see reviews for a tour
const getTourReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ tour: req.params.tourId }).populate(
      "user",
      "name"
    );

    res.status(200).json({ count: reviews.length, reviews });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/reviews/:id — customer deletes their own review
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Make sure review belongs to the logged in user
    if (review.user.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this review" });
    }

    await Review.findOneAndDelete({ _id: req.params.id });

    res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createReview, getTourReviews, deleteReview };