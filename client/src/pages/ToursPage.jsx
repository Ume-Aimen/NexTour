import React, { useEffect, useMemo, useState } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Outfit:wght@300;400;500;600&display=swap');
.tp-wrap { min-height: 100vh; background: #FDFAF6; font-family: 'Outfit', sans-serif; color: #1A1410; }
.tp-hero { background: linear-gradient(140deg, #1A2E1F 0%, #2C4A3E 45%, #3D2B1F 100%); color: #fff; padding: 34px 56px 78px; }
.tp-nav { display:flex; align-items:center; justify-content:space-between; margin-bottom:32px; }
.tp-logo { font-family:'Cormorant Garamond',serif; font-size:1.75rem; font-weight:700; cursor:pointer; }
.tp-logo span { color:#E8B97A; }
.tp-main { margin-top:-44px; padding:0 56px 66px; }
.tp-filter { background:#fff; border:1px solid rgba(139,110,82,0.15); border-radius:16px; padding:18px; display:grid; gap:12px; grid-template-columns:2fr 1fr 1fr 1fr; }
.tp-filter input,.tp-filter select{width:100%; border:1px solid rgba(139,110,82,0.2); border-radius:8px; padding:11px 12px;}
.tp-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:22px; margin-top:24px}
.tp-card{background:#fff; border:1px solid rgba(139,110,82,0.15); border-radius:18px; overflow:hidden}
.tp-cover{height:190px; display:flex; align-items:center; justify-content:center; font-size:3.3rem; position:relative}
.tp-badge{position:absolute; top:12px; left:12px; border-radius:999px; padding:4px 10px; font-size:.68rem; background:rgba(253,250,246,0.92)}
.tp-body{padding:18px}
.tp-name{margin:0 0 9px; font-size:1.05rem; font-family:'Cormorant Garamond',serif}
.tp-meta{display:flex; gap:14px; flex-wrap:wrap; font-size:.8rem; margin-bottom:14px; color:#7f6b58}
.tp-bottom{display:flex; justify-content:space-between; align-items:center; border-top:1px solid rgba(139,110,82,0.15); padding-top:14px}
.tp-btn{border:none; border-radius:8px; padding:10px 16px; cursor:pointer; font-size:.84rem; font-weight:600}
.tp-btn-fill{background:#C9974A;color:#fff}
.tp-btn-out{background:transparent;border:1.5px solid rgba(255,255,255,0.4);color:#fff}
@media (max-width:1024px){.tp-main,.tp-hero{padding-left:24px;padding-right:24px}.tp-grid{grid-template-columns:repeat(2,1fr)}.tp-filter{grid-template-columns:1fr 1fr}}
@media (max-width:760px){.tp-grid,.tp-filter{grid-template-columns:1fr}}
`;

export default function ToursPage({ setPage, user, onLogout, onBookTour, tours = [] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [budget, setBudget] = useState("Any");
  const [duration, setDuration] = useState("Any");
  const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const filteredTours = useMemo(() => {
    return tours.filter((t) => {
      const matchesQuery =
        !query ||
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.location.toLowerCase().includes(query.toLowerCase());
      const matchesCat = cat === "All" || t.category === cat;
      const matchesBudget =
        budget === "Any" ||
        (budget === "<1500" && t.price < 1500) ||
        (budget === "1500-2500" && t.price >= 1500 && t.price <= 2500) ||
        (budget === ">2500" && t.price > 2500);
      const days = Number.parseInt(t.duration, 10);
      const matchesDuration =
        duration === "Any" ||
        (duration === "1-7" && days <= 7) ||
        (duration === "8-10" && days >= 8 && days <= 10) ||
        (duration === "11+" && days >= 11);
      return matchesQuery && matchesCat && matchesBudget && matchesDuration;
    });
  }, [query, cat, budget, duration, tours]);

  return (
    <div className="tp-wrap">
      <div className="tp-hero">
        <div className="tp-nav">
          <div className="tp-logo" onClick={() => setPage("home")}>
            Nex<span>Tour</span>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="tp-btn tp-btn-out" onClick={() => setPage("home")}>Home</button>
            {user ? (
              <>
                <button className="tp-btn tp-btn-out" onClick={() => setPage("bookings")}>My Bookings</button>
                {user.role === "admin" && <button className="tp-btn tp-btn-out" onClick={() => setPage("admin")}>Admin</button>}
                <button className="tp-btn tp-btn-fill" onClick={onLogout}>Logout</button>
              </>
            ) : (
              <button className="tp-btn tp-btn-fill" onClick={() => setPage("login")}>Sign In</button>
            )}
          </div>
        </div>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 5vw, 3.8rem)", margin: "0 0 10px" }}>Curated Northern Pakistan Tours</h1>
      </div>

      <main className="tp-main">
        <section className="tp-filter">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search destination or tour" />
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Adventure">Adventure</option>
            <option value="Cultural">Cultural</option>
            <option value="Beach">Beach</option>
          </select>
          <select value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="Any">Any Budget</option>
            <option value="<1500">Under $1500</option>
            <option value="1500-2500">$1500 - $2500</option>
            <option value=">2500">Over $2500</option>
          </select>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="Any">Any Duration</option>
            <option value="1-7">1-7 Days</option>
            <option value="8-10">8-10 Days</option>
            <option value="11+">11+ Days</option>
          </select>
        </section>

        <section className="tp-grid">
          {filteredTours.map((tour) => (
            <article key={tour.id} className="tp-card">
              <div className="tp-cover" style={{ background: `linear-gradient(130deg, ${tour.color1}, ${tour.color2})` }}>
                {tour.emoji}
                <div className="tp-badge">{tour.category}</div>
              </div>
              <div className="tp-body">
                <div style={{ fontSize: ".76rem", textTransform: "uppercase", letterSpacing: ".7px", color: "#C9974A", fontWeight: 600, marginBottom: 8 }}>{tour.location}</div>
                <h3 className="tp-name">{tour.title}</h3>
                <div className="tp-meta">
                  <span>📅 {tour.duration}</span>
                  <span>👥 Max {tour.group}</span>
                  <span>⭐ {tour.rating}</span>
                </div>
                <div className="tp-bottom">
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 700, color: "#3D2B1F" }}>
                    {formatPKR(tour.price)}
                  </div>
                  <button className="tp-btn tp-btn-fill" onClick={() => onBookTour?.(tour)}>
                    View & Book
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
