import { Link } from "react-router-dom";

function Header({ user, onLogout }) {
  return (
    <header className="hero">
      <nav className="topbar">
        <Link className="brand-link" to="/">
          <div className="brand">NexTour Pakistan</div>
        </Link>
        <div className="menu-links">
          <Link to="/tours">Tours</Link>
          {!user && <Link to="/login">Login</Link>}
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}
          {user && <Link to="/my-bookings">My Bookings</Link>}
        </div>
        <div className="auth-pill">
          {user ? (
            <>
              <span>
                {user.name} ({user.role})
              </span>
              <button type="button" className="btn secondary" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <span>Login as user or admin</span>
          )}
        </div>
      </nav>
      <div className="hero-content">
        <h1>Explore Northern Pakistan With Premium Local Tours</h1>
        <p>
          Hunza, Skardu, Fairy Meadows and more. Built for families, groups, and
          solo travelers.
        </p>
      </div>
    </header>
  );
}

export default Header;
