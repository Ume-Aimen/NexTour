import React, { useState, useEffect } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:'Poppins',sans-serif; }
.adm { display:flex; min-height:100vh; background:#0F1419; color:#F0EDE8; font-family:'Poppins',sans-serif; }
.sb { width:240px; min-height:100vh; background:#161C26; border-right:1px solid rgba(255,255,255,0.06); display:flex; flex-direction:column; position:fixed; top:0; left:0; z-index:50; }
.sb-logo { padding:24px 20px; border-bottom:1px solid rgba(255,255,255,0.06); }
.sb-logo h2 { font-size:1.2rem; font-weight:700; color:#0BA4A0; }
.sb-logo p { font-size:.7rem; color:#4A6A6A; margin-top:2px; }
.sb-nav { flex:1; padding:16px 10px; }
.sb-label { font-size:.62rem; color:#4A6A6A; text-transform:uppercase; letter-spacing:1.5px; padding:6px 10px; margin-top:10px; }
.sb-btn { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; cursor:pointer; transition:all .2s; color:#6A8A8A; font-size:.85rem; font-weight:500; margin-bottom:2px; border:none; background:none; width:100%; text-align:left; font-family:'Poppins',sans-serif; }
.sb-btn:hover { background:rgba(11,164,160,0.07); color:#C0D0D0; }
.sb-btn.active { background:rgba(11,164,160,0.12); color:#0BA4A0; }
.sb-footer { padding:16px 20px; border-top:1px solid rgba(255,255,255,0.06); }
.sb-logout { width:100%; padding:9px; border-radius:8px; border:1.5px solid rgba(255,255,255,0.1); background:none; color:#6A8A8A; font-family:'Poppins',sans-serif; font-size:.82rem; cursor:pointer; transition:all .2s; }
.sb-logout:hover { border-color:#0BA4A0; color:#0BA4A0; }
.adm-main { margin-left:240px; flex:1; padding:32px 36px; min-height:100vh; }
.adm-hdr { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:28px; flex-wrap:wrap; gap:12px; }
.adm-hdr h1 { font-size:1.7rem; font-weight:700; margin-bottom:3px; }
.adm-hdr p { color:#6A8A8A; font-size:.85rem; }
.stats { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:16px; margin-bottom:28px; }
.stat-c { background:#1C2433; border:1px solid rgba(255,255,255,0.06); border-radius:14px; padding:20px; position:relative; overflow:hidden; }
.stat-ico { position:absolute; top:16px; right:16px; font-size:1.6rem; opacity:.18; }
.stat-lbl { font-size:.7rem; color:#6A8A8A; text-transform:uppercase; letter-spacing:.8px; margin-bottom:6px; }
.stat-num { font-size:1.75rem; font-weight:700; color:#0BA4A0; line-height:1; }
.stat-sub { font-size:.72rem; color:#3A9A60; margin-top:6px; }
.tbl-wrap { background:#1C2433; border:1px solid rgba(255,255,255,0.06); border-radius:14px; overflow:hidden; margin-bottom:24px; }
.tbl-hdr { padding:16px 22px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.06); }
.tbl { width:100%; border-collapse:collapse; }
.tbl th { background:rgba(255,255,255,0.03); padding:10px 16px; text-align:left; font-size:.68rem; color:#6A8A8A; text-transform:uppercase; letter-spacing:.7px; font-weight:600; border-bottom:1px solid rgba(255,255,255,0.06); }
.tbl td { padding:12px 16px; font-size:.83rem; border-bottom:1px solid rgba(255,255,255,0.03); vertical-align:middle; }
.bdg { padding:3px 10px; border-radius:100px; font-size:.67rem; font-weight:700; letter-spacing:.3px; text-transform:capitalize; }
.bdg-green  { background:rgba(58,154,96,0.15);  color:#3A9A60; }
.bdg-red    { background:rgba(196,91,58,0.15);  color:#C45B3A; }
.bdg-yellow { background:rgba(201,151,74,0.15); color:#c9974a; }
.bdg-blue   { background:rgba(11,164,160,0.15); color:#0BA4A0; }
.ab { padding:8px 20px; border-radius:8px; font-family:'Poppins',sans-serif; font-weight:600; font-size:.82rem; cursor:pointer; transition:all .2s; border:none; }
.ab-teal  { background:#0BA4A0; color:#fff; }
.ab-out   { background:none; border:1.5px solid rgba(255,255,255,0.12); color:#C0D0D0; }
.ab-del   { background:none; border:1.5px solid rgba(196,91,58,0.35); color:#C45B3A; }
.ab-sm { padding:5px 12px; font-size:.75rem; }
.fm-ov { position:fixed; inset:0; background:rgba(0,0,0,0.75); z-index:200; display:flex; align-items:center; justify-content:center; padding:20px; }
.fm-box { background:#1C2433; border:1px solid rgba(255,255,255,0.08); border-radius:18px; padding:32px; width:100%; max-width:540px; max-height:90vh; overflow-y:auto; }
.fm-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.fm-full { grid-column:1/-1; }
.fm-lbl { display:block; font-size:.68rem; font-weight:600; text-transform:uppercase; letter-spacing:.7px; color:#0BA4A0; margin-bottom:5px; }
.fm-inp { width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:7px; padding:10px 12px; color:#F0EDE8; font-family:'Poppins',sans-serif; font-size:.87rem; outline:none; }
.fm-actions { display:flex; gap:10px; margin-top:20px; justify-content:flex-end; }
.del-box { background:#1C2433; border:1px solid rgba(196,91,58,0.3); border-radius:18px; padding:32px; max-width:380px; width:100%; text-align:center; }
.adm-toast { position:fixed; bottom:24px; right:24px; background:#1C2433; border:1px solid #0BA4A0; border-radius:10px; padding:12px 20px; z-index:999; font-size:.87rem; }
@media(max-width:880px){ .sb { display:none; } .adm-main { margin-left:0; padding:20px; } .fm-grid { grid-template-columns:1fr; } }
`;

const EMPTY = {
  title: "",
  location: "",
  duration: "",
  group: "",
  price: "",
  category: "Adventure",
  status: "Active",
  dates: "",
  description: "",
};

export default function AdminDashboard({
  tours,
  bookings,
  users,
  revenue,
  onSaveTour,
  onDeleteTour,
  onRefreshAdminData,
  onLogout,
  onSendInvoice,
  onSendMessage,
}) {
  const [view, setView] = useState("dashboard");
  const [tourSearch, setTourSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editTour, setEditTour] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [delId, setDelId] = useState(null);
  const [toast, setToast] = useState(null);

  // Suggestions state
  const [suggestions, setSuggestions] = useState([]);

  // Message modal state
  const [msgEmail, setMsgEmail] = useState("");
  const [msgText, setMsgText] = useState("Thank you for trusting us and we will love to travel and make memories together");

  const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

  useEffect(() => {
    // Load suggestions from local storage
    const list = JSON.parse(localStorage.getItem("suggestions") || "[]");
    setSuggestions(list);
  }, [view]);

  const pop = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const openAdd = () => {
    setForm(EMPTY);
    setEditTour(null);
    setShowForm(true);
  };

  const openEdit = (t) => {
    setForm({
      title: t.title || "",
      location: t.location || "",
      duration: t.duration || "",
      group: t.group || "",
      price: t.price || "",
      category: t.category || "Adventure",
      status: t.status || "Active",
      dates: t.dates?.join(", ") || "",
      description: t.description || "",
    });
    setEditTour(t);
    setShowForm(true);
  };

  const save = async () => {
    try {
      await onSaveTour(editTour?.id, form);
      pop(editTour ? "✅ Tour updated!" : "✅ Tour added!");
      setShowForm(false);
      setEditTour(null);
    } catch (error) {
      pop(`❌ ${error.message}`);
    }
  };

  const del = async (id) => {
    try {
      await onDeleteTour(id);
      pop("🗑 Tour deleted.");
    } catch (error) {
      pop(`❌ ${error.message}`);
    } finally {
      setDelId(null);
    }
  };

  // Trigger Send Invoice
  const sendInvoiceClick = async (bookingId) => {
    try {
      await onSendInvoice?.(bookingId);
      pop("📄 Invoice sent to traveler!");
    } catch (error) {
      pop(`❌ ${error.message}`);
    }
  };

  // Submit Admin Message
  const submitMessage = () => {
    if (!msgText.trim()) return;
    try {
      onSendMessage?.(msgEmail, msgText.trim());
      pop(`✉️ Message sent to ${msgEmail}!`);
      setMsgEmail("");
    } catch (error) {
      pop(`❌ ${error.message}`);
    }
  };

  const filteredTours = tours.filter((t) => {
    if (!tourSearch.trim()) return true;
    const q = tourSearch.toLowerCase();
    return (
      String(t.title || "").toLowerCase().includes(q) ||
      String(t.location || "").toLowerCase().includes(q) ||
      String(t.category || "").toLowerCase().includes(q)
    );
  });

  return (
    <>
      <style>{css}</style>
      <div className="adm">
        <div className="sb">
          <div className="sb-logo">
            <h2>✈ NexTour Admin</h2>
            <p>Management Panel</p>
          </div>
          <div className="sb-nav">
            <div className="sb-label">Menu</div>
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "tours", label: "Manage Tours" },
              { id: "bookings", label: "Bookings" },
              { id: "users", label: "Users" },
              { id: "suggestions", label: "Suggestions" },
            ].map((n) => (
              <button
                key={n.id}
                className={`sb-btn${view === n.id ? " active" : ""}`}
                onClick={() => setView(n.id)}
              >
                {n.label}
              </button>
            ))}
          </div>
          <div className="sb-footer">
            <button className="sb-logout" onClick={onLogout}>
              ← Logout
            </button>
          </div>
        </div>

        <div className="adm-main">
          {view === "dashboard" && (
            <>
              <div className="adm-hdr">
                <div>
                  <h1>Dashboard</h1>
                  <p>Welcome back, Admin!</p>
                </div>
                <button
                  className="ab ab-teal"
                  onClick={async () => {
                    await onRefreshAdminData();
                    setView("tours");
                    openAdd();
                  }}
                >
                  + Add Tour
                </button>
              </div>
              <div className="stats">
                {[
                  { lbl: "Total Tours", num: tours.length, sub: "Active tours", ico: "🌍" },
                  { lbl: "Total Bookings", num: bookings.length, sub: "All bookings", ico: "📋" },
                  { lbl: "Revenue", num: formatPKR(revenue), sub: "Total earned", ico: "💰" },
                  { lbl: "Users", num: users.length, sub: "Registered users", ico: "👥" },
                ].map((s) => (
                  <div key={s.lbl} className="stat-c">
                    <span className="stat-ico">{s.ico}</span>
                    <div className="stat-lbl">{s.lbl}</div>
                    <div className="stat-num">{s.num}</div>
                    <div className="stat-sub">{s.sub}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {view === "tours" && (
            <>
              <div className="adm-hdr">
                <div>
                  <h1>Manage Tours</h1>
                  <p>{tours.length} total tours</p>
                </div>
                <button className="ab ab-teal" onClick={openAdd}>
                  + Add New Tour
                </button>
              </div>
              <div style={{ marginBottom: 12 }}>
                <input
                  className="fm-inp"
                  placeholder="Search tours by title, location, or category"
                  value={tourSearch}
                  onChange={(e) => setTourSearch(e.target.value)}
                />
              </div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Tour</th>
                      <th>Location</th>
                      <th>Duration</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Rating</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTours.map((t) => (
                      <tr key={t.id}>
                        <td>{t.title}</td>
                        <td>{t.location}</td>
                        <td>{t.duration}</td>
                        <td>{formatPKR(t.price)}</td>
                        <td>
                          <span className={`bdg ${t.status === "Active" ? "bdg-green" : "bdg-red"}`}>
                            {t.status}
                          </span>
                        </td>
                        <td>⭐ {t.rating}</td>
                        <td>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button className="ab ab-out ab-sm" onClick={() => openEdit(t)}>
                              Edit
                            </button>
                            <button className="ab ab-del ab-sm" onClick={() => setDelId(t.id)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {view === "bookings" && (
            <div className="tbl-wrap">
              <div className="tbl-hdr">
                <h3>All Bookings</h3>
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Traveler</th>
                    <th>Tour ID</th>
                    <th>Date</th>
                    <th>Guests</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => {
                    const isPending = b.status === "Pending";
                    const isInvoice = b.status === "Invoice Sent";
                    const isPaid = b.status === "Paid & Confirmed" || b.status === "Confirmed";

                    return (
                      <tr key={b.id}>
                        <td>{b.userName}</td>
                        <td>{b.tourId}</td>
                        <td>{b.date}</td>
                        <td>{b.guests}</td>
                        <td>{formatPKR(b.total)}</td>
                        <td>
                          <span
                            className={`bdg ${
                              isPaid
                                ? "bdg-green"
                                : isInvoice
                                  ? "bdg-blue"
                                  : "bdg-yellow"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td>
                          {isPending && (
                            <button
                              className="ab ab-teal ab-sm"
                              onClick={() => sendInvoiceClick(b.id)}
                            >
                              Send Invoice
                            </button>
                          )}
                          {isInvoice && (
                            <span style={{ fontSize: ".76rem", color: "#6A8A8A" }}>
                              Pending payment...
                            </span>
                          )}
                          {isPaid && (
                            <span style={{ fontSize: ".76rem", color: "#3A9A60", fontWeight: 600 }}>
                              ✓ Complete
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {view === "users" && (
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Bookings</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.email}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>{u.joinDate || "—"}</td>
                      <td>{u.bookings || 0}</td>
                      <td>
                        {u.role === "customer" && (
                          <button
                            className="ab ab-teal ab-sm"
                            onClick={() => setMsgEmail(u.email)}
                          >
                            ✉️ Message Customer
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {view === "suggestions" && (
            <div className="tbl-wrap">
              <div className="tbl-hdr">
                <h3>Customer Suggestions</h3>
              </div>
              {suggestions.length === 0 ? (
                <div style={{ padding: 22, color: "#6A8A8A", fontSize: ".9rem" }}>
                  No suggestions submitted yet.
                </div>
              ) : (
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: 140 }}>Date</th>
                      <th>Feedback Suggestion</th>
                    </tr>
                  </thead>
                  <tbody>
                    {suggestions.map((s) => (
                      <tr key={s.id}>
                        <td>{s.date}</td>
                        <td style={{ color: "#F0EDE8" }}>"{s.text}"</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tour Add/Edit Modal */}
      {showForm && (
        <div className="fm-ov" onClick={() => setShowForm(false)}>
          <div className="fm-box" onClick={(e) => e.stopPropagation()}>
            <h2>{editTour ? "Edit Tour" : "Add New Tour"}</h2>
            <div className="fm-grid">
              {[
                ["Tour Title", "title"],
                ["Location", "location"],
                ["Duration", "duration"],
                ["Price (USD)", "price"],
                ["Max Group", "group"],
              ].map(([label, key]) => (
                <div key={key}>
                  <label className="fm-lbl">{label}</label>
                  <input
                    className="fm-inp"
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                </div>
              ))}
              <div>
                <label className="fm-lbl">Category</label>
                <select
                  className="fm-inp"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>Adventure</option>
                  <option>Cultural</option>
                  <option>Beach</option>
                </select>
              </div>
              <div className="fm-full">
                <label className="fm-lbl">Description</label>
                <textarea
                  className="fm-inp"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
            </div>
            <div className="fm-actions">
              <button className="ab ab-out" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button className="ab ab-teal" onClick={save}>
                {editTour ? "Save Changes" : "Add Tour"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Tour Modal */}
      {delId && (
        <div className="fm-ov" onClick={() => setDelId(null)}>
          <div className="del-box" onClick={(e) => e.stopPropagation()}>
            <h3>Delete this tour?</h3>
            <p>This cannot be undone.</p>
            <div style={{ display: "flex", gap: 10, justifycontent: "center" }}>
              <button className="ab ab-out" onClick={() => setDelId(null)}>
                Cancel
              </button>
              <button className="ab ab-del" onClick={() => del(delId)}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message Customer Modal */}
      {msgEmail && (
        <div className="fm-ov" onClick={() => setMsgEmail("")}>
          <div className="fm-box" onClick={(e) => e.stopPropagation()}>
            <h2>✉️ Send Message to Customer</h2>
            <p style={{ fontSize: ".82rem", color: "#6A8A8A", marginBottom: 16 }}>
              Recipient: {msgEmail}
            </p>
            <div style={{ marginBottom: 18 }}>
              <label className="fm-lbl">Message Body</label>
              <textarea
                className="fm-inp"
                value={msgText}
                onChange={(e) => setMsgText(e.target.value)}
                style={{ height: 110, resize: "none" }}
              />
            </div>
            <div className="fm-actions">
              <button className="ab ab-out" onClick={() => setMsgEmail("")}>
                Cancel
              </button>
              <button className="ab ab-teal" onClick={submitMessage}>
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="adm-toast">{toast}</div>}
    </>
  );
}
