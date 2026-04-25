const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  createReview,
  getTourReviews,
  deleteReview,
} = require("../controllers/reviewController");

// Public
router.get("/tour/:tourId", getTourReviews);

// Customer protected
router.post("/", protect, createReview);
router.delete("/:id", protect, deleteReview);

module.exports = router;