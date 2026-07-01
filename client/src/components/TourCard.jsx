function TourCard({
  tour,
  isAdmin,
  user,
  bookingForm,
  onStartEdit,
  onDelete,
  onBookingFieldChange,
  onBookTour,
}) {
  return (
    <article className="tour-card">
      <img
        src={
          tour.image ||
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"
        }
        alt={tour.title}
      />
      <div className="tour-body">
        <h3>{tour.title}</h3>
        <p>{tour.description}</p>
        <p className="meta">
          {tour.duration} | {tour.type} | PKR {tour.price}
        </p>
        {Array.isArray(tour.places) && tour.places.length > 0 && (
          <p className="meta">Places: {tour.places.join(", ")}</p>
        )}
        <p className="meta">
          Seats: {tour.availableSeats}/{tour.maxGroupSize}
        </p>

        {isAdmin && (
          <div className="tour-actions">
            <button type="button" className="btn secondary" onClick={() => onStartEdit(tour)}>
              Edit
            </button>
            <button type="button" className="btn danger" onClick={() => onDelete(tour._id)}>
              Delete
            </button>
          </div>
        )}

        {user?.role === "customer" && (
          <div className="booking-box">
            <div className="two-col">
              <label>
                People
                <input
                  type="number"
                  min="1"
                  max={tour.availableSeats || 1}
                  value={bookingForm.numberOfPeople || 1}
                  onChange={(event) =>
                    onBookingFieldChange(tour._id, "numberOfPeople", event.target.value)
                  }
                />
              </label>
              <label>
                Date
                <input
                  type="date"
                  value={bookingForm.bookingDate || ""}
                  onChange={(event) =>
                    onBookingFieldChange(tour._id, "bookingDate", event.target.value)
                  }
                />
              </label>
            </div>
            <button type="button" className="btn primary" onClick={() => onBookTour(tour._id)}>
              Book Tour
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default TourCard;
