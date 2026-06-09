import { useState } from "react";
import { theme, BOOKINGS } from "../data/data";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Btn from "../components/Btn";

function ProviderDashboard({ setPage }) {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { label: "Total Earnings", value: "Rs. 45,200", icon: "💰", color: theme.accentGreen },
    { label: "Total Jobs", value: "128", icon: "✅", color: theme.primary },
    { label: "Rating", value: "4.9★", icon: "⭐", color: theme.star },
    { label: "Pending", value: "3", icon: "⏳", color: "#F59E0B" },
  ];

  const pendingBookings = [
    { id: 1, customer: "Ahmed Ali", service: "Pipe Leak Fix", date: "30 May 2026", time: "10:00 AM", area: "Gulberg", price: "Rs. 1,500", status: "pending" },
    { id: 2, customer: "Sara Khan", service: "Water Fitting", date: "31 May 2026", time: "2:00 PM", area: "DHA", price: "Rs. 2,000", status: "pending" },
    { id: 3, customer: "Bilal Ahmed", service: "Drainage Fix", date: "1 Jun 2026", time: "11:00 AM", area: "Model Town", price: "Rs. 1,200", status: "pending" },
  ];

  const earnings = [
    { month: "Jan", amount: 32000 },
    { month: "Feb", amount: 41000 },
    { month: "Mar", amount: 38000 },
    { month: "Apr", amount: 52000 },
    { month: "May", amount: 45200 },
  ];

  const maxEarning = Math.max(...earnings.map(e => e.amount));

  const tabs = ["overview", "bookings", "earnings", "profile"];

  return (
    <div style={{ background: theme.bg, minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1D4ED8, #1E40AF)", padding: "24px 20px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: "#BFDBFE", marginBottom: 4 }}>Provider Dashboard</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>🔧 Ustad Tariq</div>
            <div style={{ fontSize: 12, color: "#93C5FD", marginTop: 2 }}>Plumber · Gulberg, Lahore</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "4px 12px", marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: "#fff", fontWeight: 600 }}>● Available</span>
            </div>
            <div style={{ fontSize: 11, color: "#93C5FD" }}>Toggle Status</div>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>{s.value}</div>
              <div style={{ fontSize: 9, color: "#93C5FD", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#fff", borderBottom: "1px solid " + theme.border, display: "flex", overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: "14px 8px", border: "none", background: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, color: activeTab === t ? theme.primary : theme.textMuted, borderBottom: "2px solid " + (activeTab === t ? theme.primary : "transparent"), textTransform: "capitalize", whiteSpace: "nowrap" }}>
            {t === "overview" ? "📊 Overview" : t === "bookings" ? "📅 Bookings" : t === "earnings" ? "💰 Earnings" : "👤 Profile"}
          </button>
        ))}
      </div>

      <div style={{ padding: "16px 16px 100px" }}>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 12 }}>Pending Requests</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {pendingBookings.map(b => (
                <Card key={b.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: theme.dark }}>{b.customer}</div>
                      <div style={{ fontSize: 12, color: theme.textMuted }}>{b.service}</div>
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: theme.primary }}>{b.price}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                    {[{ icon: "📅", val: b.date }, { icon: "🕐", val: b.time }, { icon: "📍", val: b.area }].map(d => (
                      <span key={d.val} style={{ background: theme.surface, border: "1px solid " + theme.border, borderRadius: 6, padding: "3px 8px", fontSize: 11, color: theme.textMuted }}>{d.icon} {d.val}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Btn variant="ghost" style={{ flex: 1, padding: "8px", fontSize: 12, color: theme.danger }}>✕ Reject</Btn>
                    <Btn style={{ flex: 2, padding: "8px", fontSize: 12 }}>✓ Accept</Btn>
                  </div>
                </Card>
              ))}
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 12 }}>Recent Activity</h3>
            {BOOKINGS.map(b => (
              <div key={b.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid " + theme.border }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: theme.dark }}>{b.provider}</div>
                  <div style={{ fontSize: 11, color: theme.textMuted }}>{b.date} · {b.time}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: theme.primary, fontSize: 13 }}>{b.price}</div>
                  <Badge color={b.status === "completed" ? theme.accentGreen : theme.primary}>{b.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 12 }}>All Bookings</h3>
            {[...pendingBookings, { id: 4, customer: "Raza Ahmed", service: "Pipe Fitting", date: "28 May 2026", time: "9:00 AM", area: "Johar Town", price: "Rs. 3,000", status: "completed" }].map(b => (
              <Card key={b.id} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, color: theme.dark }}>{b.customer}</div>
                  <Badge color={b.status === "completed" ? theme.accentGreen : theme.primary}>{b.status}</Badge>
                </div>
                <div style={{ fontSize: 13, color: theme.textMuted, marginBottom: 8 }}>{b.service}</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: theme.textMuted }}>📅 {b.date} · {b.time}</span>
                  <span style={{ fontWeight: 700, color: theme.primary }}>{b.price}</span>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Earnings Tab */}
        {activeTab === "earnings" && (
          <div>
            <Card style={{ marginBottom: 16, textAlign: "center" }}>
              <div style={{ fontSize: 13, color: theme.textMuted, marginBottom: 4 }}>Total Earnings This Month</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: theme.primary }}>Rs. 45,200</div>
              <div style={{ fontSize: 12, color: theme.accentGreen, marginTop: 4 }}>↑ 12% from last month</div>
            </Card>

            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 16 }}>Monthly Chart</h3>
            <Card style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120, padding: "0 8px" }}>
                {earnings.map(e => (
                  <div key={e.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{ fontSize: 9, color: theme.textMuted }}>Rs.{(e.amount/1000).toFixed(0)}k</div>
                    <div style={{ width: "100%", background: theme.primary, borderRadius: "4px 4px 0 0", height: (e.amount / maxEarning) * 80, opacity: e.month === "May" ? 1 : 0.5 }} />
                    <div style={{ fontSize: 10, color: theme.textMuted }}>{e.month}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Btn style={{ width: "100%", padding: "14px", fontSize: 15 }}>💳 Withdraw via EasyPaisa</Btn>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div>
            <Card style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, marginBottom: 12, color: theme.dark }}>Provider Info</div>
              {[{ label: "Name", value: "Ustad Tariq" }, { label: "Category", value: "Plumber" }, { label: "Experience", value: "8 years" }, { label: "Area", value: "Gulberg, Lahore" }, { label: "Price", value: "Rs. 500/hr" }].map(f => (
                <div key={f.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + theme.border }}>
                  <span style={{ fontSize: 13, color: theme.textMuted }}>{f.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>{f.value}</span>
                </div>
              ))}
            </Card>
            <Card style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, marginBottom: 12, color: theme.dark }}>Skills</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["Water Fitting", "Leak Repair", "Drainage"].map(s => (
                  <span key={s} style={{ background: theme.primaryGlow, color: theme.primary, border: "1px solid " + theme.borderMid, borderRadius: 8, padding: "6px 14px", fontSize: 13 }}>{s}</span>
                ))}
              </div>
            </Card>
            <Btn style={{ width: "100%", padding: "14px", fontSize: 15 }}>✏️ Edit Profile</Btn>
          </div>
        )}

      </div>
    </div>
  );
}

export default ProviderDashboard;
