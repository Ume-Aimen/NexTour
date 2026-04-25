const Tour = require("../models/Tour");

// CREATE TOUR (admin)
const createTour = async (req, res) => {
  try {
    const tourData = { ...req.body };

    // If image was uploaded, save the cloudinary URL
    if (req.file) {
      tourData.image = req.file.path;
    }

    const tour = await Tour.create(tourData);
    res.status(201).json({ message: "Tour created successfully", tour });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET ALL TOURS (with filters)
const getTours = async (req, res) => {
  try {
    const { type, minPrice, maxPrice } = req.query;

    let filter = {};

    if (type) {
      filter.type = type;
    }

    if (minPrice && maxPrice) {
      filter.price = { $gte: minPrice, $lte: maxPrice };
    }

    const tours = await Tour.find(filter);

    res.status(200).json({ count: tours.length, tours });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET SINGLE TOUR
const getTourById = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);

    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    res.status(200).json(tour);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// UPDATE TOUR
const updateTour = async (req, res) => {
  try {
    const tourData = { ...req.body };

    // If new image was uploaded, save the new cloudinary URL
    if (req.file) {
      tourData.image = req.file.path;
    }

    const tour = await Tour.findByIdAndUpdate(req.params.id, tourData, {
      new: true,
      runValidators: true,
    });

    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    res.status(200).json({ message: "Tour updated successfully", tour });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE TOUR
const deleteTour = async (req, res) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);

    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    res.status(200).json({ message: "Tour deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createTour,
  getTours,
  getTourById,
  updateTour,
  deleteTour,
};