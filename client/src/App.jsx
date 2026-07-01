import React, { useCallback, useEffect, useMemo, useState } from "react";
import HomePage from "./pages/HomePage";
import ToursPage from "./pages/ToursPage";
import LoginPage from "./pages/LoginPage";
import BookingsPage from "./pages/BookingsPage";
import TourDetailPage from "./pages/TourDetailPage";
import AdminDashboard from "./pages/admin/AdminDashboard";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

const FALLBACK_TOURS = [
  {
    id: "local-1",
    title: "Hunza Valley Explorer",
    location: "Hunza, Gilgit-Baltistan",
    duration: "5 Days",
    group: "14",
    price: 52000,
    rating: 4.8,
    reviews: 124,
    category: "Cultural",
    status: "Active",
    dates: ["2026-05-10", "2026-06-15", "2026-07-20"],
    description: "A scenic retreat to Attabad Lake, Altit Fort, and Eagle Nest viewpoints.",
    highlights: [
      { icon: "🏞️", text: "Attabad Lake boat ride" },
      { icon: "🏰", text: "Historic Altit and Baltit forts" },
    ],
    color1: "#1e5f3f",
    color2: "#2d8a5e",
    emoji: "🌿",
  },
  {
    id: "local-2",
    title: "Skardu & Deosai Adventure",
    location: "Skardu, GB",
    duration: "6 Days",
    group: "16",
    price: 68000,
    rating: 4.7,
    reviews: 97,
    category: "Adventure",
    status: "Active",
    dates: ["2026-05-22", "2026-06-28"],
    description: "Experience lakes, valleys, and the majestic Deosai Plains in one route.",
    highlights: [
      { icon: "🏔️", text: "Shangrila and Upper Kachura" },
      { icon: "🌼", text: "Deosai National Park day tour" },
    ],
    color1: "#1e3a5f",
    color2: "#2d5a8e",
    emoji: "⛰️",
  },
  {
    id: "local-3",
    title: "Fairy Meadows Trek",
    location: "Diamer, GB",
    duration: "4 Days",
    group: "10",
    price: 47000,
    rating: 4.9,
    reviews: 156,
    category: "Adventure",
    status: "Active",
    dates: ["2026-06-05", "2026-07-12"],
    description: "A classic trek with unforgettable views of Nanga Parbat.",
    highlights: [
      { icon: "🥾", text: "Guided mountain trek" },
      { icon: "🌌", text: "Overnight camp experience" },
    ],
    color1: "#5f3a1e",
    color2: "#8e5a2d",
    emoji: "🧭",
  },
];

const DEFAULT_TOURS = [
  {
    _id: "tour-1",
    title: "Hunza Blossom Escape",
    description:
      "A scenic spring tour through Hunza with Attabad Lake, Altit Fort, and Eagle's Nest sunset.",
    price: 65000,
    duration: "5 days",
    type: "family",
    places: ["Hunza Valley", "Attabad Lake", "Altit Fort", "Eagle's Nest"],
    hotel: "Serena Hunza",
    maxGroupSize: 18,
    availableSeats: 18,
  },
  {
    _id: "tour-2",
    title: "Skardu Adventure Circuit",
    description:
      "Explore Skardu's top attractions with guided visits to Shangrila, Shigar Fort, and Upper Kachura.",
    price: 72000,
    duration: "6 days",
    type: "group",
    places: ["Skardu", "Shangrila Resort", "Shigar Fort", "Kachura Lakes"],
    hotel: "PC Legacy Skardu",
    maxGroupSize: 22,
    availableSeats: 22,
  },
  {
    _id: "tour-3",
    title: "Fairy Meadows Trek",
    description:
      "A classic per-person journey to Fairy Meadows with camp night views of Nanga Parbat.",
    price: 54000,
    duration: "4 days",
    type: "per_person",
    places: ["Raikot Bridge", "Tattu Village", "Fairy Meadows"],
    hotel: "Fairy Meadows Cottages",
    maxGroupSize: 12,
    availableSeats: 12,
  },
  {
    _id: "tour-4",
    title: "Naran Kaghan Summer Tour",
    description:
      "Comfort trip for families covering Saif-ul-Malook, Babusar Top, and Kaghan Valley highlights.",
    price: 48000,
    duration: "4 days",
    type: "family",
    places: ["Naran", "Lake Saif-ul-Malook", "Babusar Top", "Kaghan"],
    hotel: "Arcadian Sprucewoods",
    maxGroupSize: 20,
    availableSeats: 20,
  },
  {
    _id: "tour-5",
    title: "Swat Kalam Green Valley Tour",
    description:
      "Relaxing valley package to Swat and Kalam with river views, local cuisine, and mountain drives.",
    price: 43000,
    duration: "3 days",
    type: "group",
    places: ["Mingora", "Malam Jabba", "Kalam Valley", "Ushu Forest"],
    hotel: "Rock City Resort",
    maxGroupSize: 25,
    availableSeats: 25,
  },
];

const TOUR_THEMES = [
  { color1: "#1e5f3f", color2: "#2d8a5e", emoji: "🌿" },
  { color1: "#1e3a5f", color2: "#2d5a8e", emoji: "⛰️" },
  { color1: "#5f3a1e", color2: "#8e5a2d", emoji: "🕌" },
  { color1: "#5f1e3a", color2: "#8e2d5a", emoji: "🌸" },
  { color1: "#1a3a1e", color2: "#2d5a30", emoji: "🦅" },
  { color1: "#1e3a5f", color2: "#1e6090", emoji: "⛵" },
];

const typeToCategory = (type) => {
  if (type === "family") return "Cultural";
  if (type === "group") return "Adventure";
  return "Beach";
};

const categoryToType = (category) => {
  if (category === "Adventure") return "group";
  if (category === "Beach") return "per_person";
  return "family";
};

const toYmd = (dateValue) => new Date(dateValue).toISOString().split("T")[0];

const mapTourFromApi = (tour, idx = 0) => {
  const theme = TOUR_THEMES[idx % TOUR_THEMES.length];
  return {
    id: tour._id,
    title: tour.title,
    location: tour.places?.[0] || "Northern Pakistan",
    duration: tour.duration,
    group: String(tour.maxGroupSize ?? 10),
    price: Number(tour.price || 0),
    rating: Number(tour.averageRating || 4.6),
    reviews: Number(tour.numReviews || 0),
    category: typeToCategory(tour.type),
    status: tour.availableSeats > 0 ? "Active" : "Full",
    dates: [],
    description: tour.description || "Premium northern areas tour package.",
    highlights: [
      { icon: "📍", text: "Curated destination highlights" },
      { icon: "🛏️", text: `Hotel: ${tour.hotel || "Standard comfort stay"}` },
    ],
    color1: theme.color1,
    color2: theme.color2,
    emoji: theme.emoji,
    _raw: tour,
  };
};

const toTourPayload = (form, original) => {
  const maxGroup = Number(form.group || original?.maxGroupSize || 10);
  const availableSeats =
    original?.availableSeats != null
      ? Number(original.availableSeats)
      : Number(form.group || 10);

  return {
    title: form.title,
    description: form.description || "Explore the beauty of northern Pakistan.",
    price: Number(form.price || 0),
    duration: form.duration || "5 Days",
    type: categoryToType(form.category || "Cultural"),
    places: form.location
      ? form.location.split(",").map((x) => x.trim()).filter(Boolean)
      : ["Northern Pakistan"],
    hotel: "Premium local stay",
    maxGroupSize: maxGroup,
    availableSeats,
  };
};

function Toast({ msg, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 9999,
        background: "#fff",
        border: "1.5px solid #0BA4A0",
        borderRadius: 12,
        padding: "14px 22px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "Poppins, sans-serif",
        fontSize: ".9rem",
      }}
    >
      <span>✅</span> {msg}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null"),
  );
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [tours, setTours] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [selTour, setSelTour] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
  };

  const persistAuth = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("token", nextToken);
    localStorage.setItem("user", JSON.stringify(nextUser));
  };

  const clearAuth = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const fetchTours = useCallback(async () => {
    try {
      let stored = localStorage.getItem("tours");
      if (!stored) {
        stored = JSON.stringify(DEFAULT_TOURS);
        localStorage.setItem("tours", stored);
      }
      const data = JSON.parse(stored);
      const mapped = data.map((tour, idx) => mapTourFromApi(tour, idx));
      setTours(mapped);
      return true;
    } catch (error) {
      console.error(error);
      setTours(FALLBACK_TOURS);
      return false;
    }
  }, []);

  const fetchMyBookings = useCallback(async () => {
    if (!token || user?.role !== "customer") return;
    try {
      const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      const myBookings = allBookings.filter(
        (b) => b.user?._id === user._id || b.user?.email === user.email
      );
      const mapped = myBookings.map((booking) => ({
        id: booking._id,
        tourId: booking.tour?._id || "",
        userId: user._id || user.id,
        userName: user.name,
        date: toYmd(booking.bookingDate),
        guests: booking.numberOfPeople,
        total: booking.numberOfPeople * Number(booking.tour?.price || 0),
        status:
          booking.status === "confirmed"
            ? "Confirmed"
            : booking.status === "cancelled"
              ? "Cancelled"
              : "Pending",
        bookedOn: toYmd(booking.createdAt || booking.bookingDate),
      }));
      setBookings(mapped);
    } catch (error) {
      console.error("Failed to fetch bookings", error);
    }
  }, [token, user]);

  const fetchAdminBookings = useCallback(async () => {
    if (!token || user?.role !== "admin") return;
    try {
      const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      const mapped = allBookings.map((booking) => ({
        id: booking._id,
        tourId: booking.tour?._id || "",
        userId: booking.user?._id || "",
        userName: booking.user?.name || "User",
        userEmail: booking.user?.email || "",
        date: toYmd(booking.bookingDate),
        guests: booking.numberOfPeople,
        total: booking.numberOfPeople * Number(booking.tour?.price || 0),
        status:
          booking.status === "confirmed"
            ? "Confirmed"
            : booking.status === "cancelled"
              ? "Cancelled"
              : "Pending",
        bookedOn: toYmd(booking.createdAt || booking.bookingDate),
      }));
      setBookings(mapped);

      const byEmail = {};
      mapped.forEach((b) => {
        if (!b.userEmail) return;
        byEmail[b.userEmail] = byEmail[b.userEmail] || {
          id: b.userId,
          name: b.userName,
          email: b.userEmail,
          role: "customer",
          joinDate: b.bookedOn,
          bookings: 0,
        };
        byEmail[b.userEmail].bookings += 1;
      });
      if (user) {
        byEmail[user.email] = byEmail[user.email] || {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          joinDate: toYmd(new Date()),
          bookings: 0,
        };
      }
      setUsers(Object.values(byEmail));
    } catch (error) {
      console.error("Failed to fetch admin bookings", error);
    }
  }, [token, user]);

  useEffect(() => {
    fetchTours().catch(() => {});
  }, [fetchTours]);

  useEffect(() => {
    if (!user) return;
    if (user.role === "customer") {
      fetchMyBookings().catch(() => {});
    } else if (user.role === "admin") {
      fetchAdminBookings().catch(() => {});
    }
  }, [user, token, fetchMyBookings, fetchAdminBookings]);

  const revenue = useMemo(
    () => bookings.reduce((sum, b) => sum + Number(b.total || 0), 0),
    [bookings],
  );

  const handleLogin = async ({ email, password }) => {
    // Fixed admin credentials requested by user.
    if (email === "admin123@gmail.com" && password === "aimen@12345") {
      const adminUser = {
        _id: "fixed-admin",
        name: "NexTour Admin",
        email: "admin123@gmail.com",
        role: "admin",
      };
      persistAuth("mock-jwt-token-admin", adminUser);
      setPage("admin");
      showToast("Welcome NexTour Admin!");
      return;
    }

    const localUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const matchedUser = localUsers.find((u) => u.email === email.trim());

    if (!matchedUser) {
      throw new Error("User not found");
    }

    if (matchedUser.password !== password) {
      throw new Error("Invalid credentials");
    }

    persistAuth("mock-jwt-token-" + matchedUser._id, {
      _id: matchedUser._id,
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
    });
    setPage("tours");
    showToast(`Welcome ${matchedUser.name}!`);
  };

  const handleRegister = async ({ name, email, password, role }) => {
    const localUsers = JSON.parse(localStorage.getItem("users") || "[]");
    if (
      localUsers.some((u) => u.email === email.trim()) ||
      email.trim() === "admin123@gmail.com"
    ) {
      throw new Error("User already exists");
    }

    const newUser = {
      _id: "user_" + Date.now(),
      name,
      email: email.trim(),
      password,
      role: role === "admin" ? "customer" : (role || "customer"),
    };

    localUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(localUsers));

    await handleLogin({ email, password });
    return newUser;
  };

  const handleLogout = () => {
    clearAuth();
    setPage("home");
    showToast("Logged out successfully.");
  };

  const openTour = (tour) => {
    setSelTour(tour);
  };

  const handleBook = async (tour, date, guests) => {
    if (!user || user.role !== "customer") {
      setPage("login");
      return;
    }

    const localTours = JSON.parse(localStorage.getItem("tours") || "[]");
    const idx = localTours.findIndex((t) => t._id === tour.id);
    if (idx === -1) throw new Error("Tour not found");

    if (localTours[idx].availableSeats < guests) {
      throw new Error(`Only ${localTours[idx].availableSeats} seats available`);
    }

    localTours[idx].availableSeats -= guests;
    localStorage.setItem("tours", JSON.stringify(localTours));

    const newBooking = {
      _id: "booking_" + Date.now(),
      tour: {
        _id: tour.id,
        title: tour.title,
        price: tour.price,
      },
      user: {
        _id: user._id || user.id,
        name: user.name,
        email: user.email,
      },
      numberOfPeople: guests,
      bookingDate: date,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const localBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    localBookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(localBookings));

    setSelTour(null);
    await fetchTours();
    await fetchMyBookings();
    showToast("Booking confirmed!");
    setPage("bookings");
    return newBooking;
  };

  const handleSaveTour = async (tourId, formData) => {
    if (!token || user?.role !== "admin") throw new Error("Admin only");
    const localTours = JSON.parse(localStorage.getItem("tours") || "[]");

    if (tourId) {
      const idx = localTours.findIndex((t) => t._id === tourId);
      if (idx === -1) throw new Error("Tour not found");
      const original = localTours[idx];
      const payload = toTourPayload(formData, original);

      localTours[idx] = {
        ...original,
        ...payload,
        _id: tourId,
      };
    } else {
      const payload = toTourPayload(formData, null);
      const newTour = {
        ...payload,
        _id: "tour_" + Date.now(),
        averageRating: 4.6,
        numReviews: 0,
        image:
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
      };
      localTours.push(newTour);
    }

    localStorage.setItem("tours", JSON.stringify(localTours));
    await fetchTours();
    showToast(tourId ? "Tour updated!" : "Tour added!");
    return { success: true };
  };

  const handleDeleteTour = async (tourId) => {
    if (!token || user?.role !== "admin") throw new Error("Admin only");
    const localTours = JSON.parse(localStorage.getItem("tours") || "[]");
    const updated = localTours.filter((t) => t._id !== tourId);
    localStorage.setItem("tours", JSON.stringify(updated));

    await fetchTours();
    showToast("Tour deleted.");
  };

  const handleSendInvoice = (bookingId) => {
    if (!token || user?.role !== "admin") return;
    const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    const idx = allBookings.findIndex((b) => b._id === bookingId);
    if (idx !== -1) {
      allBookings[idx].status = "Invoice Sent";
      localStorage.setItem("bookings", JSON.stringify(allBookings));
    }
    fetchAdminBookings();
  };

  const handleSendAdminMessage = (userEmail, message) => {
    if (!token || user?.role !== "admin") return;
    const allMessages = JSON.parse(localStorage.getItem("admin_messages") || "[]");
    allMessages.push({
      id: Date.now(),
      recipient: userEmail,
      text: message,
      date: new Date().toISOString().split("T")[0]
    });
    localStorage.setItem("admin_messages", JSON.stringify(allMessages));
  };

  if (page === "admin") {
    if (!user || user.role !== "admin") {
      setPage("login");
      return null;
    }
    return (
      <>
        <AdminDashboard
          tours={tours}
          bookings={bookings}
          users={users}
          revenue={revenue}
          onSaveTour={handleSaveTour}
          onDeleteTour={handleDeleteTour}
          onRefreshAdminData={async () => {
            await fetchTours();
            await fetchAdminBookings();
          }}
          onLogout={handleLogout}
          onSendInvoice={handleSendInvoice}
          onSendMessage={handleSendAdminMessage}
        />
        {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
      </>
    );
  }

  return (
    <>
      {page === "home" && (
        <HomePage setPage={setPage} onBook={openTour} tours={tours.slice(0, 6)} />
      )}

      {page === "tours" && (
        <ToursPage
          setPage={setPage}
          user={user}
          onLogout={handleLogout}
          onBookTour={openTour}
          tours={tours}
        />
      )}

      {(page === "login" || page === "register") && (
        <LoginPage
          setPage={setPage}
          defaultTab={page === "register" ? "register" : "login"}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      )}

      {page === "bookings" && (
        <BookingsPage
          bookings={bookings}
          tours={tours}
          user={user}
          setPage={setPage}
          onLogout={handleLogout}
          onRefreshBookings={fetchMyBookings}
        />
      )}

      {selTour && (
        <TourDetailPage
          tour={selTour}
          onClose={() => setSelTour(null)}
          onBook={handleBook}
          user={user}
          setPage={setPage}
        />
      )}

      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </>
  );
}
