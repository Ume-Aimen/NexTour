import React, { useEffect, useState } from "react";

const css = `
.dash-container { min-height: 100vh; background: #fdfaf6; padding: 30px 20px; font-family: 'Outfit', sans-serif; }
.dash-card { max-width: 1020px; margin: 0 auto; }
.tab-row { display: flex; gap: 10px; margin-bottom: 24px; border-bottom: 2px solid rgba(139,110,82,0.1); padding-bottom: 12px; }
.tab-btn { padding: 8px 18px; border-radius: 8px; border: none; background: transparent; color: #8b6e52; font-family: inherit; font-size: .92rem; font-weight: 600; cursor: pointer; transition: all .2s; }
.tab-btn:hover { background: rgba(139,110,82,0.06); }
.tab-btn.active { background: #3d2b1f; color: #fff; }

/* Alert Styles */
.alert-box { background: rgba(11,164,160,0.08); border: 1.5px solid #0BA4A0; border-radius: 12px; padding: 16px 20px; margin-bottom: 20px; color: #076d6a; display: flex; align-items: flex-start; gap: 12px; font-size: .9rem; }
.alert-icon { font-size: 1.2rem; line-height: 1; }

/* Payment Modal */
.pay-overlay { position: fixed; inset: 0; background: rgba(26,20,16,0.72); z-index: 2000; display: grid; place-items: center; padding: 16px; }
.pay-box { background: #fff; border-radius: 18px; width: min(440px, 100%); padding: 28px; box-shadow: 0 16px 48px rgba(0,0,0,0.18); border: 1px solid rgba(139,110,82,0.2); }
.pay-hdr { font-family: 'Cormorant Garamond', serif; font-size: 1.7rem; color: #3d2b1f; font-weight: 700; margin-bottom: 18px; }
.pay-inp-group { display: grid; gap: 12px; margin-bottom: 20px; }
.pay-lbl { display: block; font-size: .72rem; font-weight: 600; text-transform: uppercase; letter-spacing: .8px; color: #8b6e52; margin-bottom: 4px; }
.pay-inp { width: 100%; padding: 10px 12px; border-radius: 7px; border: 1.5px solid #dccfc0; outline: none; font-size: .9rem; font-family: inherit; }
.pay-btn-row { display: flex; gap: 10px; justify-content: flex-end; }

/* Community styles */
.comm-post-card { background: #fff; border: 1.5px solid rgba(139,110,82,0.12); border-radius: 14px; padding: 20px; margin-bottom: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.02); }
.comm-post-hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.comm-post-author { font-weight: 600; color: #3d2b1f; font-size: .95rem; }
.comm-post-date { font-size: .78rem; color: #8b6e52; }
.comm-post-text { color: #5c4a3a; font-size: .92rem; line-height: 1.6; }
.comm-post-footer { margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(139,110,82,0.08); display: flex; gap: 14px; }
.comm-like-btn { border: none; background: transparent; cursor: pointer; color: #8b6e52; font-size: .82rem; display: flex; align-items: center; gap: 4px; }

.lock-screen { text-align: center; padding: 60px 40px; background: #fff; border: 1.5px solid rgba(139,110,82,0.12); border-radius: 18px; max-width: 520px; margin: 40px auto; }
.lock-icon { font-size: 3rem; color: #c9974a; margin-bottom: 16px; }

.spinner { border: 3px solid rgba(139,110,82,0.2); border-radius: 50%; border-top: 3px solid #c9974a; width: 24px; height: 24px; animation: spin 1s linear infinite; margin: 0 auto; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
`;

const DEFAULT_POSTS = [
  {
    id: 1,
    author: "NexTour Admin",
    text: "Welcome to the private NexTour community! Here we share travel guides, discuss trip planning, and help you find travel buddies. Feel free to write a post below!",
    date: "2026-06-01",
    likes: 12,
  },
  {
    id: 2,
    author: "Mutahira Shahid",
    text: "Can't recommend Swat Kalam highly enough! The river drive was unforgettable. If anyone is planning Swat next month, let me know!",
    date: "2026-06-15",
    likes: 8,
  },
];

export default function BookingsPage({
  bookings = [],
  tours = [],
  user,
  setPage,
  onLogout,
  onRefreshBookings,
}) {
  const [activeTab, setActiveTab] = useState("trips");
  const [payBookingId, setPayBookingId] = useState(null);
  const [cardNo, setCardNo] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paying, setPaying] = useState(false);

  // Community States
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  const userBookings = bookings.filter(
    (b) => b.userId === (user?._id || user?.id)
  );
  const totalSpent = userBookings.reduce(
    (sum, b) => sum + Number(b.total || 0),
    0
  );
  const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

  // Check if community is unlocked: user must have at least one booking that is "Confirmed" or "Paid & Confirmed"
  const isCommunityUnlocked = userBookings.some(
    (b) =>
      b.status.toLowerCase() === "confirmed" ||
      b.status.toLowerCase() === "paid & confirmed"
  );

  // Load Admin Messages
  const adminMessages = JSON.parse(
    localStorage.getItem("admin_messages") || "[]"
  ).filter((m) => m.recipient === user?.email);

  useEffect(() => {
    // Inject custom stylesheet
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);

    // Initial load of community posts
    let storedPosts = localStorage.getItem("community_posts");
    if (!storedPosts) {
      storedPosts = JSON.stringify(DEFAULT_POSTS);
      localStorage.setItem("community_posts", storedPosts);
    }
    setPosts(JSON.parse(storedPosts));

    return () => document.head.removeChild(el);
  }, []);

  if (!user) {
    setPage("login");
    return null;
  }

  // Handle Pay Invoice Submission
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (!cardNo || !cardName || !cardExp || !cardCvv) return;

    setPaying(true);
    setTimeout(() => {
      // Update booking status in localStorage
      const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      const idx = allBookings.findIndex((b) => b._id === payBookingId);
      if (idx !== -1) {
        allBookings[idx].status = "Paid & Confirmed";
        localStorage.setItem("bookings", JSON.stringify(allBookings));
      }

      setPaying(false);
      setPayBookingId(null);
      setCardNo("");
      setCardName("");
      setCardExp("");
      setCardCvv("");

      // Refresh listings
      onRefreshBookings?.();
    }, 1800);
  };

  // Submit Community Post
  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const updated = [
      {
        id: Date.now(),
        author: user.name,
        text: newPost.trim(),
        date: new Date().toISOString().split("T")[0],
        likes: 0,
      },
      ...posts,
    ];

    setPosts(updated);
    localStorage.setItem("community_posts", JSON.stringify(updated));
    setNewPost("");
  };

  const handleLikePost = (postId) => {
    const updated = posts.map((p) =>
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    );
    setPosts(updated);
    localStorage.setItem("community_posts", JSON.stringify(updated));
  };

  return (
    <div className="dash-container">
      <div className="dash-card">
        {/* Header Block */}
        <div
          style={{
            background:
              "linear-gradient(140deg, #1a2e1f 0%, #2c4a3e 45%, #3d2b1f 100%)",
            color: "#fff",
            borderRadius: 18,
            padding: 22,
            marginBottom: 18,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1
              style={{
                margin: "0 0 6px",
                fontSize: "2rem",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              My Dashboard
            </h1>
            <p style={{ margin: 0, opacity: 0.76 }}>
              Welcome back, {user.name}! · {userBookings.length} trip
              {userBookings.length === 1 ? "" : "s"} booked
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              onClick={() => setPage("tours")}
              style={{
                border: "1px solid rgba(255,255,255,0.35)",
                background: "transparent",
                color: "#fff",
                borderRadius: 8,
                padding: "10px 14px",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Browse Tours
            </button>
            <button
              onClick={onLogout}
              style={{
                border: "none",
                background: "#c9974a",
                color: "#fff",
                borderRadius: 8,
                padding: "10px 14px",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-row">
          <button
            className={`tab-btn${activeTab === "trips" ? " active" : ""}`}
            onClick={() => setActiveTab("trips")}
          >
            My Trips
          </button>
          <button
            className={`tab-btn${activeTab === "community" ? " active" : ""}`}
            onClick={() => setActiveTab("community")}
          >
            {isCommunityUnlocked ? "💬 Private Community" : "🔒 Private Community"}
          </button>
        </div>

        {/* Trips Tab Content */}
        {activeTab === "trips" && (
          <>
            {/* Admin Messages Display */}
            {adminMessages.map((msg) => (
              <div key={msg.id} className="alert-box">
                <span className="alert-icon">✉️</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 2 }}>
                    Message from NexTour Admin
                  </div>
                  <div>"{msg.text}"</div>
                </div>
              </div>
            ))}

            {userBookings.length === 0 ? (
              <div
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: 24,
                  border: "1px solid rgba(139,110,82,0.15)",
                }}
              >
                <p style={{ marginTop: 0, color: "#5c4a3a" }}>
                  No bookings yet. Start by selecting one of our curated tours!
                </p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {userBookings.map((booking) => {
                  const tour = tours.find((t) => t.id === booking.tourId);
                  const isInvoice = booking.status === "Invoice Sent";
                  const isPaid = booking.status === "Paid & Confirmed";

                  return (
                    <article
                      key={booking.id}
                      style={{
                        background: "#fff",
                        borderRadius: 14,
                        padding: 20,
                        border: "1px solid rgba(139,110,82,0.15)",
                        display: "grid",
                        gridTemplateColumns: "1.2fr .9fr auto",
                        gap: 16,
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            margin: "0 0 6px",
                            color: "#3d2b1f",
                            fontSize: "1.3rem",
                            fontFamily: "'Cormorant Garamond', serif",
                          }}
                        >
                          {tour?.title ?? "Tour Package"}
                        </h3>
                        <p
                          style={{
                            margin: "0 0 4px",
                            color: "#8b6e52",
                            fontSize: ".85rem",
                          }}
                        >
                          {tour?.location ?? "Northern Pakistan"}
                        </p>
                        <p style={{ margin: 0, color: "#5c4a3a", fontSize: ".87rem" }}>
                          Date: {booking.date} · Guests: {booking.guests}
                        </p>
                      </div>
                      <div>
                        <div
                          style={{
                            color: "#8b6e52",
                            fontSize: ".75rem",
                            textTransform: "uppercase",
                            letterSpacing: ".7px",
                          }}
                        >
                          Status
                        </div>
                        <div
                          style={{
                            marginTop: 6,
                            display: "inline-block",
                            borderRadius: 999,
                            padding: "4px 10px",
                            background: isPaid
                              ? "rgba(58,154,96,.13)"
                              : isInvoice
                                ? "rgba(11,164,160,.13)"
                                : "rgba(201,151,74,.13)",
                            color: isPaid
                              ? "#3a9a60"
                              : isInvoice
                                ? "#0BA4A0"
                                : "#c9974a",
                            fontSize: ".75rem",
                            fontWeight: 600,
                            textTransform: "capitalize",
                          }}
                        >
                          {booking.status}
                        </div>
                        {isInvoice && (
                          <div style={{ marginTop: 8 }}>
                            <button
                              onClick={() => setPayBookingId(booking.id)}
                              style={{
                                border: "none",
                                background: "#0BA4A0",
                                color: "#fff",
                                borderRadius: 6,
                                padding: "6px 12px",
                                cursor: "pointer",
                                fontSize: ".76rem",
                                fontWeight: 600,
                                fontFamily: "inherit",
                              }}
                            >
                              💳 Pay Invoice
                            </button>
                          </div>
                        )}
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: "#8b6e52", fontSize: ".78rem" }}>
                          Total Cost
                        </div>
                        <div
                          style={{
                            color: "#3d2b1f",
                            fontWeight: 700,
                            fontSize: "1.2rem",
                          }}
                        >
                          {formatPKR(booking.total || 0)}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Community Tab Content */}
        {activeTab === "community" && (
          <>
            {!isCommunityUnlocked ? (
              <div className="lock-screen">
                <div className="lock-icon">🔒</div>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "#3d2b1f", margin: "0 0 8px" }}>
                  Private Community Locked
                </h2>
                <p style={{ color: "#5c4a3a", fontSize: ".92rem", lineHeight: 1.6 }}>
                  This community space is exclusive to members who have booked a tour and completed their invoice payment. Please pay your invoice or book a trip to unlock the community chat and posts!
                </p>
              </div>
            ) : (
              <div>
                <div style={{ background: "#fff", border: "1.5px solid rgba(139,110,82,0.12)", borderRadius: 14, padding: 20, marginBottom: 20 }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", color: "#3d2b1f", marginBottom: 8 }}>
                    Create a Post
                  </h3>
                  <form onSubmit={handlePostSubmit}>
                    <textarea
                      placeholder="Share travel tips, questions, or memories with the NexTour community..."
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      required
                      style={{
                        width: "100%",
                        height: 90,
                        border: "1.5px solid #dccfc0",
                        borderRadius: 8,
                        padding: 12,
                        fontSize: ".9rem",
                        fontFamily: "inherit",
                        outline: "none",
                        resize: "none",
                        marginBottom: 10
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        border: "none",
                        background: "#3d2b1f",
                        color: "#fff",
                        borderRadius: 6,
                        padding: "8px 16px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: ".85rem",
                        fontFamily: "inherit"
                      }}
                    >
                      Post to Feed
                    </button>
                  </form>
                </div>

                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.45rem", color: "#3d2b1f", marginBottom: 14 }}>
                  Community Discussion
                </h3>

                <div>
                  {posts.map((post) => (
                    <article key={post.id} className="comm-post-card">
                      <div className="comm-post-hdr">
                        <div className="comm-post-author">{post.author}</div>
                        <div className="comm-post-date">{post.date}</div>
                      </div>
                      <div className="comm-post-text">{post.text}</div>
                      <div className="comm-post-footer">
                        <button className="comm-like-btn" onClick={() => handleLikePost(post.id)}>
                          ❤️ {post.likes} Like{post.likes === 1 ? "" : "s"}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Pay Invoice Checkout Modal */}
      {payBookingId && (
        <div className="pay-overlay">
          <div className="pay-box">
            <h3 className="pay-hdr">🔒 Secured Checkout</h3>
            <form onSubmit={handlePaymentSubmit}>
              <div className="pay-inp-group">
                <div>
                  <label className="pay-lbl">Cardholder Name</label>
                  <input
                    className="pay-inp"
                    placeholder="e.g. Aimen Shah"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    disabled={paying}
                  />
                </div>
                <div>
                  <label className="pay-lbl">Card Number</label>
                  <input
                    className="pay-inp"
                    placeholder="4111 2222 3333 4444"
                    maxLength={19}
                    value={cardNo}
                    onChange={(e) => setCardNo(e.target.value)}
                    required
                    disabled={paying}
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label className="pay-lbl">Expiry Date</label>
                    <input
                      className="pay-inp"
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      required
                      disabled={paying}
                    />
                  </div>
                  <div>
                    <label className="pay-lbl">CVV / CVC</label>
                    <input
                      className="pay-inp"
                      type="password"
                      placeholder="123"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      required
                      disabled={paying}
                    />
                  </div>
                </div>
              </div>

              {paying ? (
                <div style={{ textAlign: "center", paddingBlock: 4 }}>
                  <div className="spinner" />
                  <p style={{ margin: "8px 0 0", color: "#8b6e52", fontSize: ".8rem" }}>
                    Processing transaction...
                  </p>
                </div>
              ) : (
                <div className="pay-btn-row">
                  <button
                    type="button"
                    onClick={() => setPayBookingId(null)}
                    style={{
                      border: "1px solid #dccfc0",
                      background: "transparent",
                      padding: "8px 14px",
                      borderRadius: 6,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      fontSize: ".85rem"
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{
                      border: "none",
                      background: "#0BA4A0",
                      color: "#fff",
                      padding: "8px 16px",
                      borderRadius: 6,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      fontSize: ".85rem"
                    }}
                  >
                    Complete Payment
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
