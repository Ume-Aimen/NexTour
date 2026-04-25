const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: String, // e.g. "5 days"
      required: true,
    },
    type: {
      type: String,
      enum: ["family", "per_person", "group"],
      required: true,
    },
    places: {
      type: [String], // ["Hunza", "Skardu"]
    },
    hotel: {
      type: String,
    },
    maxGroupSize: {
      type: Number,
      required: true,
    },
    availableSeats: {
      type: Number,
      required: true,
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default:
        "https://res.cloudinary.com/your_cloud_name/image/upload/v1/tour-agency/default-tour.jpg",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Tour", tourSchema);
