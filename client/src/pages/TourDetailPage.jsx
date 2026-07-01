import React, { useMemo, useState } from "react";

export default function TourDetailPage({ tour, onClose, onBook, user, setPage }) {
  const [date, setDate] = useState(tour?.dates?.[0] || new Date().toISOString().split("T")[0]);
  const [guests, setGuests] = useState(1);
  const total = useMemo(() => Number(tour?.price || 0) * Number(guests || 1), [tour, guests]);
  const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

  if (!tour) return null;

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(26,20,16,0.72)", display: "grid", placeItems: "center", padding: 16, zIndex: 1000 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "min(760px, 100%)", background: "#fff", borderRadius: 18, border: "1px solid rgba(139,110,82,0.2)", overflow: "hidden" }}>
        <div style={{ background: `linear-gradient(130deg, ${tour.color1}, ${tour.color2})`, color: "#fff", padding: "24px 24px 28px" }}>
          <div style={{ fontSize: ".72rem", letterSpacing: ".8px", textTransform: "uppercase", opacity: 0.75 }}>{tour.category}</div>
          <h2 style={{ margin: "8px 0 6px", fontSize: "2rem", lineHeight: 1.2, fontFamily: "'Cormorant Garamond', serif" }}>{tour.title}</h2>
          <p style={{ margin: 0, opacity: 0.86 }}>{tour.location} · {tour.duration}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.25fr .95fr", gap: 22, padding: 24 }}>
          <div>
            <p style={{ marginTop: 0, color: "#5c4a3a", lineHeight: 1.7 }}>{tour.description}</p>
            <div style={{ display: "grid", gap: 8 }}>
              {(tour.highlights || []).map((h) => (
                <div key={h.text} style={{ color: "#5c4a3a" }}>{h.icon} {h.text}</div>
              ))}
            </div>
          </div>
          <div style={{ background: "#f8f4ee", borderRadius: 14, padding: 16, border: "1px solid rgba(139,110,82,0.15)" }}>
            <div style={{ marginBottom: 12, fontSize: ".78rem", color: "#8b6e52", textTransform: "uppercase", letterSpacing: "1.2px", fontWeight: 600 }}>Book This Tour</div>
            <label style={{ display: "grid", gap: 6, marginBottom: 10, fontSize: ".84rem", color: "#5c4a3a" }}>
              Date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: "100%", borderRadius: 8, border: "1px solid #dccfc0", padding: "10px 11px" }} />
            </label>
            <label style={{ display: "grid", gap: 6, marginBottom: 10, fontSize: ".84rem", color: "#5c4a3a" }}>
              Guests
              <input type="number" min={1} max={20} value={guests} onChange={(e) => setGuests(e.target.value)} style={{ width: "100%", borderRadius: 8, border: "1px solid #dccfc0", padding: "10px 11px" }} />
            </label>
            <div style={{ borderTop: "1px solid #e7dccf", paddingTop: 10, marginTop: 10 }}>
              <div style={{ color: "#8b6e52", fontSize: ".75rem", textTransform: "uppercase", letterSpacing: ".9px" }}>Price</div>
              <div style={{ fontSize: "1.4rem", color: "#3d2b1f", fontWeight: 700, fontFamily: "'Cormorant Garamond', serif" }}>{formatPKR(total)}</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", padding: "0 24px 24px" }}>
          <button onClick={onClose} style={{ padding: "10px 14px", borderRadius: 8, border: "1px solid #d8c8b6", background: "transparent", cursor: "pointer" }}>Cancel</button>
          {!user ? (
            <button onClick={() => setPage("login")} style={{ padding: "10px 14px", borderRadius: 8, border: "none", background: "#3d2b1f", color: "#fff", cursor: "pointer" }}>
              Login to Continue
            </button>
          ) : (
            <button onClick={() => onBook?.(tour, date, Number(guests), total)} style={{ padding: "10px 14px", borderRadius: 8, border: "none", background: "#c9974a", color: "#fff", cursor: "pointer" }}>
              Confirm Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
