import { theme, BOOKINGS } from "../data/data";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import Card from "../components/Card";

function BookingsPage({ isMobile }) {
  const statusColor = { confirmed: theme.primary, completed: theme.accentGreen, cancelled: theme.danger };
  const statusLabel = { confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" };
  return (
    <div style={{ animation: "fadeUp 0.4s ease", background: theme.bg, minHeight: "100vh" }}>
      <div style={{ background: "#fff", padding: "20px 20px 16px", borderBottom: "1px solid " + theme.border }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: theme.dark }}>My Bookings</h2>
        <p style={{ color: theme.textMuted, fontSize: 13, marginTop: 4 }}>Your All Bookings are here.</p>
      </div>
      <div style={{ padding: "16px 16px 100px", display: "flex", flexDirection: "column", gap: 12 }}>
        {BOOKINGS.map(b => (
          <Card key={b.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: theme.dark }}>{b.provider}</div>
                <div style={{ fontSize: 12, color: theme.textMuted }}>{b.service}</div>
              </div>
              <Badge color={statusColor[b.status]}>{statusLabel[b.status]}</Badge>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[{ label: "Date", value: b.date },{ label: "Time", value: b.time },{ label: "Amount", value: b.price }].map(d => (
                <div key={d.label} style={{ background: theme.surface, border: "1px solid " + theme.border, borderRadius: 10, padding: "8px 10px" }}>
                  <div style={{ fontSize: 10, color: theme.textLight, marginBottom: 2 }}>{d.label}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: theme.dark }}>{d.value}</div>
                </div>
              ))}
            </div>
            {b.status === "completed" && <Btn variant="outline" style={{ marginTop: 12, width: "100%", fontSize: 13 }}>Review Do</Btn>}
          </Card>
        ))}
      </div>
    </div>
  );
}
export default BookingsPage;
