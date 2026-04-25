const Booking = require("../models/Booking");
const Tour = require("../models/Tour");

// POST /api/bookings — customer books a tour
const createBooking = async (req, res) => {
  try {
    const { tourId, numberOfPeople, bookingDate } = req.body;

    // 1. Find the tour
    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    // 2. Check seat availability
    if (numberOfPeople > tour.availableSeats) {
      return res.status(400).json({
        message: `Only ${tour.availableSeats} seats available`,
      });
    }

    // 3. Create booking
    const booking = await Booking.create({
      user: req.user.id,
      tour: tourId,
      numberOfPeople,
      bookingDate,
    });

    // 4. Decrement available seats on the tour
    tour.availableSeats -= numberOfPeople;
    await tour.save();

    res.status(201).json({ message: "Tour booked successfully", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/bookings/my-bookings — logged in customer sees their bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate(
      "tour",
      "title price duration"
    );
    res.status(200).json({ count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/bookings — admin sees all bookings
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("tour", "title price duration")
      .populate("user", "name email");
    res.status(200).json({ count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PATCH /api/bookings/:id/cancel — customer cancels their booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Make sure the booking belongs to the logged in user
    if (booking.user.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to cancel this booking" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    // Restore seats back to the tour
    const tour = await Tour.findById(booking.tour);
    if (tour) {
      tour.availableSeats += booking.numberOfPeople;
      await tour.save();
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({ message: "Booking cancelled successfully", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings, cancelBooking };