import { Navigate } from "react-router-dom";
import { TOUR_TYPES } from "../data/mockData";

function AdminDashboard({
  isAdmin,
  editingTourId,
  tourForm,
  adminBookings,
  onTourChange,
  onTourSubmit,
  onClearForm,
  onRefreshBookings,
}) {
  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <section className="card admin-card">
        <h2>{editingTourId ? "Edit Tour" : "Add New Tour"}</h2>
        <form onSubmit={onTourSubmit} className="tour-form">
          <label>
            Title
            <input name="title" value={tourForm.title} onChange={onTourChange} required />
          </label>
          <label>
            Description
            <textarea
              name="description"
              value={tourForm.description}
              onChange={onTourChange}
              rows={3}
              required
            />
          </label>
          <div className="two-col">
            <label>
              Price (PKR)
              <input
                type="number"
                name="price"
                min="0"
                value={tourForm.price}
                onChange={onTourChange}
                required
              />
            </label>
            <label>
              Duration
              <input
                name="duration"
                placeholder="e.g. 5 days"
                value={tourForm.duration}
                onChange={onTourChange}
                required
              />
            </label>
          </div>
          <div className="two-col">
            <label>
              Type
              <select name="type" value={tourForm.type} onChange={onTourChange} required>
                {TOUR_TYPES.map((typeOption) => (
                  <option key={typeOption.value} value={typeOption.value}>
                    {typeOption.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Hotel
              <input name="hotel" value={tourForm.hotel} onChange={onTourChange} />
            </label>
          </div>
          <label>
            Places (comma separated)
            <input
              name="places"
              placeholder="Hunza, Attabad Lake, Passu"
              value={tourForm.places}
              onChange={onTourChange}
            />
          </label>
          <div className="two-col">
            <label>
              Max Group Size
              <input
                type="number"
                name="maxGroupSize"
                min="1"
                value={tourForm.maxGroupSize}
                onChange={onTourChange}
                required
              />
            </label>
            <label>
              Available Seats
              <input
                type="number"
                name="availableSeats"
                min="0"
                value={tourForm.availableSeats}
                onChange={onTourChange}
                required
              />
            </label>
          </div>
          <label>
            Image URL
            <input name="image" value={tourForm.image} onChange={onTourChange} />
          </label>
          <div className="form-actions">
            <button className="btn primary" type="submit">
              {editingTourId ? "Update Tour" : "Create Tour"}
            </button>
            {editingTourId && (
              <button type="button" className="btn secondary" onClick={onClearForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <div className="section-title-row">
          <h2>All Bookings (Admin)</h2>
          <button type="button" className="btn secondary" onClick={onRefreshBookings}>
            Refresh
          </button>
        </div>
        {adminBookings.map((booking) => (
          <div className="booking-item" key={booking._id}>
            <strong>{booking.tour?.title || "Tour"}</strong>
            <span>
              {booking.user?.name} ({booking.user?.email}) | People: {booking.numberOfPeople} |
              Status: {booking.status}
            </span>
          </div>
        ))}
        {!adminBookings.length && <p>No bookings available.</p>}
      </section>
    </>
  );
}

export default AdminDashboard;
