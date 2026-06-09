import { theme } from "../data/data";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import Card from "../components/Card";

function ProfilePage({ isMobile }) {
  return (
    <div style={{ animation: "fadeUp 0.4s ease", background: theme.bg, minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #DBEAFE, #EFF6FF)", padding: "30px 20px 24px", textAlign: "center", borderBottom: "1px solid " + theme.border }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: theme.primaryGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800, color: theme.primary, border: "3px solid " + theme.borderMid, margin: "0 auto 14px" }}>TC</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: theme.dark }}>Talha Choudhary</h2>
        <div style={{ color: theme.textMuted, fontSize: 13, marginTop: 4 }}>Lahore, Pakistan</div>
        <div style={{ marginTop: 10, display: "flex", gap: 8, justifyContent: "center" }}>
          <Badge color={theme.primary}>Email Verified</Badge>
          <Badge color={theme.accentGreen}>Phone Verified</Badge>
        </div>
      </div>
      <div style={{ padding: "16px 16px 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 20 }}>
          {[{ label: "Bookings", value: "3" },{ label: "Reviews", value: "2" },{ label: "Saved", value: "5" }].map(s => (
            <Card key={s.label} style={{ textAlign: "center", padding: "14px 8px" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: theme.primary }}>{s.value}</div>
              <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>{s.label}</div>
            </Card>
          ))}
        </div>
        {[{ icon: "📋", label: "My Bookings", sub: "3 total bookings" },{ icon: "❤️", label: "Saved Providers", sub: "5 providers saved" },{ icon: "🔔", label: "Notifications", sub: "2 unread" },{ icon: "📍", label: "Saved Addresses", sub: "Home, Office" },{ icon: "💬", label: "Support", sub: "Help chahiye?" },{ icon: "⚙️", label: "Settings", sub: "Account settings" }].map(item => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid " + theme.border, cursor: "pointer" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: theme.primaryGlow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: "1px solid " + theme.border }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: theme.dark }}>{item.label}</div>
              <div style={{ fontSize: 12, color: theme.textMuted }}>{item.sub}</div>
            </div>
            <span style={{ color: theme.textLight, fontSize: 16 }}>›</span>
          </div>
        ))}
        <Btn variant="ghost" style={{ width: "100%", marginTop: 20, color: theme.danger, textAlign: "center" }}>Logout</Btn>
      </div>
    </div>
  );
}
export default ProfilePage;
