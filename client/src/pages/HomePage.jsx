import React, { useEffect, useState } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700;900&family=Outfit:wght@300;400;500;600&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Outfit',sans-serif;background:#FDFAF6}
.navbar{position:fixed;top:0;left:0;right:0;height:76px;padding:0 56px;display:flex;align-items:center;justify-content:space-between;background:rgba(253,250,246,.9);z-index:20}
.nav-logo{font-family:'Cormorant Garamond',serif;font-size:1.8rem;font-weight:700}
.nav-logo span{color:#C9974A}
.btn{padding:10px 20px;border-radius:6px;border:none;cursor:pointer}
.btn-filled{background:#3D2B1F;color:#fff}
.hero{min-height:100vh;display:flex;align-items:center;background:linear-gradient(160deg,#1a2e1f 0%,#2C4A3E 35%,#3D2B1F 70%,#1A1410 100%);color:#fff;padding:120px 56px 40px}
.hero h1{font-family:'Cormorant Garamond',serif;font-size:4rem;line-height:1.1;margin-bottom:20px}
.hero p{max-width:620px;color:rgba(255,255,255,.72);line-height:1.8}
.section{padding:70px 56px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:#fff;border:1px solid rgba(139,110,82,.2);border-radius:16px;overflow:hidden;cursor:pointer}
.cover{height:180px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:3rem}
.body{padding:16px}
.title{font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#3D2B1F}
.meta{font-size:.82rem;color:#8B6E52;margin-top:6px}

/* Reviews Section */
.rev-section { padding: 60px 56px; background: #FFFDF9; border-top: 1px solid rgba(139,110,82,.1); }
.rev-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 24px; }
.rev-card { background: #fff; padding: 24px; border-radius: 14px; border: 1.5px solid rgba(139,110,82,.12); box-shadow: 0 4px 20px rgba(0,0,0,0.02); display: flex; flex-direction: column; gap: 8px; }
.rev-stars { color: #C9974A; font-size: .9rem; }
.rev-name { font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; font-weight: 700; color: #3D2B1F; }
.rev-text { color: #5c4a3a; font-size: .88rem; line-height: 1.6; font-style: italic; }

/* About Me Section */
.abt-section { padding: 70px 56px; background: #F8F4EE; border-top: 1px solid rgba(139,110,82,.1); display: flex; align-items: center; gap: 40px; }
.abt-img { width: 150px; height: 150px; border-radius: 50%; background: #2C4A3E; display: flex; align-items: center; justify-content: center; font-size: 3.5rem; border: 3px solid #C9974A; flex-shrink: 0; box-shadow: 0 8px 24px rgba(0,0,0,0.1); }
.abt-content { flex: 1; }
.abt-content h2 { font-family: 'Cormorant Garamond', serif; font-size: 2.3rem; color: #3D2B1F; margin-bottom: 12px; }
.abt-content p { color: #5c4a3a; line-height: 1.7; font-size: .95rem; margin-bottom: 16px; }
.lnkd-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; background: #0077b5; color: #fff; border-radius: 6px; text-decoration: none; font-size: .86rem; font-weight: 600; transition: background .2s; }
.lnkd-btn:hover { background: #005987; }

/* Suggestion Section */
.sug-section { padding: 60px 56px; background: #3D2B1F; color: #fff; text-align: center; border-top: 1px solid rgba(139,110,82,.1); }
.sug-title { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; margin-bottom: 8px; color: #FDFAF6; }
.sug-text { color: rgba(253,250,246,0.7); font-size: .9rem; margin-bottom: 20px; max-width: 500px; margin-inline: auto; }
.sug-form { display: flex; max-width: 540px; margin: 0 auto; gap: 8px; }
.sug-inp { flex: 1; padding: 12px 16px; border-radius: 8px; border: 1px solid rgba(253,250,246,0.25); background: rgba(253,250,246,0.06); color: #fff; outline: none; font-family: inherit; font-size: .9rem; }
.sug-inp::placeholder { color: rgba(253,250,246,0.4); }
.sug-btn { padding: 12px 24px; background: #C9974A; color: #fff; border-radius: 8px; border: none; cursor: pointer; font-weight: 600; font-size: .9rem; transition: opacity .2s; }
.sug-btn:hover { opacity: .9; }
.sug-success { color: #3a9a60; font-size: .9rem; font-weight: 600; margin-top: 12px; }

@media(max-width:900px){
  .hero{padding:110px 20px 30px}.section{padding:50px 20px}.grid{grid-template-columns:1fr}
  .rev-grid { grid-template-columns: 1fr; }
  .abt-section { flex-direction: column; text-align: center; gap: 20px; }
  .sug-form { flex-direction: column; }
}
`;

export default function HomePage({ setPage, onBook, tours = [] }) {
  const [favs, setFavs] = useState([]);
  const [suggestion, setSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const handleSuggestionSubmit = (e) => {
    e.preventDefault();
    if (!suggestion.trim()) return;
    const all = JSON.parse(localStorage.getItem("suggestions") || "[]");
    all.push({
      id: Date.now(),
      text: suggestion.trim(),
      date: new Date().toISOString().split("T")[0]
    });
    localStorage.setItem("suggestions", JSON.stringify(all));
    setSuggestion("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">Nex<span>Tour</span></div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn" onClick={() => setPage("tours")}>Tours</button>
          <button className="btn btn-filled" onClick={() => setPage("login")}>Sign In</button>
        </div>
      </nav>
      <section className="hero">
        <div>
          <h1>Discover Pakistan's Northern Wonders</h1>
          <p>Premium serverless design. All tours, bookings, and reviews are managed directly in the browser's local database.</p>
          <div style={{ marginTop: 18 }}>
            <button className="btn btn-filled" onClick={() => setPage("tours")}>Explore Tours</button>
          </div>
        </div>
      </section>
      <section className="section">
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", marginBottom: 20, color: "#3D2B1F" }}>Featured Tours</h2>
        <div className="grid">
          {tours.map((tour) => (
            <article key={tour.id} className="card" onClick={() => onBook?.(tour)}>
              <div className="cover" style={{ background: `linear-gradient(130deg, ${tour.color1}, ${tour.color2})` }}>
                {tour.emoji}
              </div>
              <div className="body">
                <div className="title">{tour.title}</div>
                <div className="meta">{tour.location} · {tour.duration} · {formatPKR(tour.price)}</div>
                <button
                  style={{ marginTop: 10, border: "none", background: "transparent", cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setFavs((prev) => (prev.includes(tour.id) ? prev.filter((x) => x !== tour.id) : [...prev, tour.id]));
                  }}
                >
                  {favs.includes(tour.id) ? "❤️ Saved" : "🤍 Save"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="rev-section">
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", textAlign: "center", color: "#3D2B1F", marginBottom: 6 }}>
          Customer Reviews
        </h2>
        <p style={{ textAlign: "center", color: "#8b6e52", fontSize: ".9rem", marginBottom: 24 }}>What travelers say about NexTour</p>
        <div className="rev-grid">
          <div className="rev-card">
            <div className="rev-stars">⭐⭐⭐⭐⭐</div>
            <div className="rev-name">Mutahira Shahid</div>
            <div className="rev-text">"Outstanding services, our Skardu trip was flawless! The hotel stay was premium and the tour guide kept us entertained and safe throughout the journey."</div>
          </div>
          <div className="rev-card">
            <div className="rev-stars">⭐⭐⭐⭐⭐</div>
            <div className="rev-name">Ume Kalsoom</div>
            <div className="rev-text">"Amazing attention to detail. Highly recommend the Swat package. We traveled as a family and they accommodated all our custom requests perfectly."</div>
          </div>
          <div className="rev-card">
            <div className="rev-stars">⭐⭐⭐⭐⭐</div>
            <div className="rev-name">Ume Habiba</div>
            <div className="rev-text">"Best tour agency I've used. Beautiful hotel selections and very professional drivers. The Hunza Valley views were absolutely breathtaking!"</div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="abt-section">
        <div className="abt-img">🎓</div>
        <div className="abt-content">
          <h2>About Me</h2>
          <p>
            Hi there! I am a passionate Computer Science student who loves building software products. Alongside my studies, I run a side business and am expanding it to manage this travel and tour agency. I built this modern system to offer seamless, premium travel planning for everyone who wants to explore Pakistan.
          </p>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="lnkd-btn"
          >
            Connect on LinkedIn
          </a>
        </div>
      </section>

      {/* Suggestion Section */}
      <section className="sug-section">
        <h2 className="sug-title">Have suggestions?</h2>
        <p className="sug-text">Kindly give us suggestions to improve my website or our tour options!</p>
        <form onSubmit={handleSuggestionSubmit} className="sug-form">
          <input
            className="sug-inp"
            placeholder="Type your suggestion here..."
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            required
          />
          <button type="submit" className="sug-btn">Submit</button>
        </form>
        {submitted && <div className="sug-success">Thank you! Your suggestion has been recorded.</div>}
      </section>
    </>
  );
}
