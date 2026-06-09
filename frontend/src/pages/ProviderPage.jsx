import { useState } from "react";
import { theme } from "../data/data";
import Stars from "../components/Stars";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import Card from "../components/Card";

function ProviderPage({ provider, setPage, isMobile }) {
  if (!provider) return null;
  return (
    <div style={{ animation: "fadeUp 0.4s ease", background: theme.bg, minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #DBEAFE, #EFF6FF)", padding: "24px 20px 20px", borderBottom: "1px solid " + theme.border }}>
        <button onClick={() => setPage("search")} style={{ background: "#fff", border: "1px solid " + theme.border, color: theme.textMuted, cursor: "pointer", marginBottom: 18, fontSize: 13, padding: "6px 14px", borderRadius: 8 }}>← Back</button>
        <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: provider.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: provider.color, border: "2px solid " + provider.color + "44" }}>{provider.avatar}</div>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: theme.dark, marginBottom: 4 }}>{provider.name}</h2>
            <div style={{ color: theme.textMuted, fontSize: 13, marginBottom: 8 }}>📍 {provider.area}</div>
            <div style={{ display: "flex", gap: 8 }}>
              {provider.verified && <Badge color={theme.primary}>✓ Verified</Badge>}
              <Badge color={provider.available ? theme.accentGreen : theme.textLight}>{provider.available ? "Available" : "Busy"}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: theme.borderMid, borderBottom: "1px solid " + theme.border }}>
        {[{ label: "Rating", value: provider.rating + "★", color: theme.star },{ label: "Jobs Done", value: provider.jobs, color: theme.primary },{ label: "Experience", value: provider.experience, color: theme.accent }].map(s => (
          <div key={s.label} style={{ background: "#fff", padding: "14px 8px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: "16px 16px 100px" }}>
        <Card style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 12, color: theme.dark }}>🛠️ Skills & Services</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {provider.skills.map(s => <span key={s} style={{ background: theme.primaryGlow, color: theme.primary, border: "1px solid " + theme.borderMid, borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 500 }}>{s}</span>)}
          </div>
        </Card>

        <Card style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 12, color: theme.dark }}>💰 Pricing</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: theme.textMuted }}>Base Rate</span>
            <span style={{ color: theme.primary, fontWeight: 800, fontSize: 20 }}>{provider.price}</span>
          </div>
          <div style={{ color: theme.textLight, fontSize: 12, marginTop: 6 }}>+ Travel charges may apply</div>
        </Card>

        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 12, color: theme.dark }}>💬 Reviews ({provider.reviews})</div>
          {[{ name: "Raza A.", comment: "Bahut acha kaam kiya, time pe aya", rating: 5 },{ name: "Sana M.", comment: "Professional aur honest service", rating: 5 },{ name: "Bilal K.", comment: "Price thora zyada laga lekin kaam accha tha", rating: 4 }].map((r, i) => (
            <div key={i} style={{ padding: "10px 0", borderBottom: i < 2 ? "1px solid " + theme.border : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 13, color: theme.dark }}>{r.name}</span>
                <Stars rating={r.rating} />
              </div>
              <p style={{ fontSize: 13, color: theme.textMuted }}>{r.comment}</p>
            </div>
          ))}
        </Card>

        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="outline" onClick={() => setPage("chat")} style={{ flex: 1 }}>💬 Chat</Btn>
          <Btn onClick={() => setPage("booking")} style={{ flex: 2, fontSize: 15, padding: "14px", boxShadow: "0 4px 12px rgba(29,78,216,0.25)" }}>📅 Book Now</Btn>
        </div>
      </div>
    </div>
  );
}

export default ProviderPage;

