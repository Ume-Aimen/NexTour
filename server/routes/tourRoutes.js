const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { upload } = require("../config/cloudinary"); 
const {
  createTour,
  getTours,
  getTourById,
  updateTour,
  deleteTour
} = require("../controllers/tourController");

//public
router.get("/", getTours);
router.get("/:id", getTourById);
//admin only
router.post("/",protect, adminOnly, createTour);

router.put("/:id",protect, adminOnly, updateTour);
router.delete("/:id",protect, adminOnly, deleteTour);

module.exports = router;