import { useState } from "react";
import { theme, CATEGORIES, PROVIDERS } from "../data/data";
import Stars from "../components/Stars";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import Card from "../components/Card";

function HomePage({ setPage, setSelectedProvider, isMobile }) {
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("Lahore");
  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #EFF6FF 100%)", padding: isMobile ? "50px 20px 36px" : "70px 60px 50px", borderBottom: "1px solid " + theme.border }}>
        <div style={{ maxWidth: isMobile ? "100%" : 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#DBEAFE", border: "1px solid #BFDBFE", borderRadius: 20, padding: "4px 14px", marginBottom: 20 }}>
            <span style={{ fontSize: 10 }}>📍</span>
            <span style={{ fontSize: 12, color: theme.primary, fontWeight: 600 }}>Pakistan Ka #1 Service Platform</span>
          </div>
          <h1 style={{ fontSize: isMobile ? 34 : 52, fontWeight: 800, lineHeight: 1.15, marginBottom: 14, color: theme.dark }}>
            Ghar Ka Kaam,<br /><span style={{ color: theme.primary }}>Ek Tap</span> Mein ✨
          </h1>
          <p style={{ color: theme.textMuted, fontSize: isMobile ? 14 : 17, marginBottom: 28, lineHeight: 1.65, maxWidth: 520 }}>
            Verified plumbers, electricians, AC mechanics aur 20+ services — Just one click.
          </p>
          <div style={{ background: "#fff", border: "1.5px solid " + theme.borderMid, borderRadius: 16, padding: 8, display: "flex", flexDirection: isMobile ? "column" : "row", gap: 8, maxWidth: 640 }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: theme.surface, borderRadius: 10, padding: "11px 14px", border: "1px solid " + theme.border }}>
              <span>🔍</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="What are you looking for? (e.g. Plumber)" style={{ border: "none", background: "transparent", color: theme.text, flex: 1, fontSize: 14, outline: "none" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: theme.surface, borderRadius: 10, padding: "11px 14px", border: "1px solid " + theme.border }}>
              <span>📍</span>
              <select value={area} onChange={e => setArea(e.target.value)} style={{ border: "none", background: "transparent", color: theme.text, fontSize: 14, outline: "none" }}>
                {["Lahore","Karachi","Islamabad","Rawalpindi","Faisalabad"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <Btn onClick={() => setPage("search")} style={{ padding: "12px 24px", fontSize: 15, fontWeight: 700, borderRadius: 10, whiteSpace: "nowrap" }}>🔍 Search</Btn>
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: theme.borderMid, borderBottom: "1px solid " + theme.border }}>
        {[{ label: "Service Providers", value: "2,400+" },{ label: "Cities", value: "12" },{ label: "Jobs Done", value: "18K+" }].map(s => (
          <div key={s.label} style={{ background: "#fff", padding: isMobile ? "16px 8px" : "22px 16px", textAlign: "center" }}>
            <div style={{ fontSize: isMobile ? 22 : 30, fontWeight: 800, color: theme.primary }}>{s.value}</div>
            <div style={{ fontSize: isMobile ? 11 : 13, color: theme.textMuted, marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: isMobile ? "20px 16px" : "28px 48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: isMobile ? 17 : 22, fontWeight: 700, color: theme.dark }}>Services Browse </h2>
          <span style={{ color: theme.primary, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>View All  →</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(4, 1fr)" : "repeat(8, 1fr)", gap: 10 }}>
          {CATEGORIES.map(cat => (
            <div key={cat.id} onClick={() => setPage("search")} style={{ background: "#fff", border: "1px solid " + theme.border, borderRadius: 14, padding: isMobile ? "12px 6px" : "18px 10px", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = theme.primary; e.currentTarget.style.background = theme.primaryGlow; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = theme.border; e.currentTarget.style.background = "#fff"; }}>
              <div style={{ fontSize: isMobile ? 22 : 26, marginBottom: 6 }}>{cat.icon}</div>
              <div style={{ fontSize: isMobile ? 10 : 11, fontWeight: 600, color: theme.dark, marginBottom: 2 }}>{cat.label}</div>
              <div style={{ fontSize: 9, color: theme.textLight }}>{cat.count}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: isMobile ? "0 16px 100px" : "0 48px 60px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2 style={{ fontSize: isMobile ? 17 : 22, fontWeight: 700, color: theme.dark }}>⭐ Top Rated</h2>
          <span onClick={() => setPage("search")} style={{ color: theme.primary, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>View All  →</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 14 }}>
          {PROVIDERS.map(p => (
            <Card key={p.id} onClick={() => { setSelectedProvider(p); setPage("provider"); }}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: p.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: p.color, flexShrink: 0, border: "1.5px solid " + p.color + "33" }}>{p.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, color: theme.dark }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: theme.textMuted }}>📍 {p.area}</div>
                    </div>
                    <Badge color={p.available ? theme.accentGreen : theme.textLight}>{p.available ? "Available" : "Busy"}</Badge>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "6px 0" }}>
                    <Stars rating={p.rating} />
                    <span style={{ fontSize: 12, color: theme.textMuted }}>({p.reviews} reviews)</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: theme.primary, fontWeight: 700, fontSize: 15 }}>{p.price}</span>
                    {p.verified && <Badge color={theme.primary}>✓ Verified</Badge>}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
export default HomePage;
