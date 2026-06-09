import { useState } from "react";
import { theme, PROVIDERS } from "../data/data";
import Stars from "../components/Stars";
import Badge from "../components/Badge";
import Btn from "../components/Btn";
import Card from "../components/Card";

function SearchPage({ setPage, setSelectedProvider, isMobile }) {
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const filters = ["All","Plumber","Electrician","AC Mechanic","Carpenter"];
  const filtered = filter === "All" ? PROVIDERS : PROVIDERS.filter(p => p.category === filter);
  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ background: "#fff", padding: "16px", borderBottom: "1px solid " + theme.border }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: theme.surface, borderRadius: 12, padding: "10px 14px", border: "1px solid " + theme.borderMid, marginBottom: 12 }}>
          <span>🔍</span>
          <input placeholder="Find Service or provider ..." style={{ flex: 1, border: "none", background: "transparent", color: theme.text, fontSize: 14, outline: "none" }} />
          <span style={{ fontSize: 12, color: theme.textMuted }}>📍 Lahore</span>
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ background: filter === f ? theme.primary : "#fff", color: filter === f ? "#fff" : theme.textMuted, border: "1px solid " + (filter === f ? theme.primary : theme.border), borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>{f}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid " + theme.border, background: theme.surface }}>
        <span style={{ color: theme.textMuted, fontSize: 13 }}>{filtered.length} providers mile</span>
        <div style={{ display: "flex", gap: 6 }}>
          {["rating","price","reviews"].map(s => (
            <button key={s} onClick={() => setSortBy(s)} style={{ background: sortBy === s ? theme.primaryGlow : "transparent", color: sortBy === s ? theme.primary : theme.textMuted, border: "1px solid " + (sortBy === s ? theme.borderMid : theme.border), borderRadius: 8, padding: "4px 10px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{s}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "12px 16px 100px", display: "flex", flexDirection: "column", gap: 12, background: theme.bg }}>
        {filtered.map(p => (
          <Card key={p.id} onClick={() => { setSelectedProvider(p); setPage("provider"); }}>
            <div style={{ display: "flex", gap: 14 }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: p.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: p.color, flexShrink: 0, border: "1.5px solid " + p.color + "33" }}>{p.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: theme.dark }}>{p.name}</div>
                  <Badge color={p.available ? theme.accentGreen : theme.textLight}>{p.available ? "Free" : "Busy"}</Badge>
                </div>
                <div style={{ fontSize: 12, color: theme.textMuted, marginBottom: 5 }}>📍 {p.area} · {p.experience} exp</div>
                <Stars rating={p.rating} />
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", margin: "7px 0" }}>
                  {p.skills.map(s => <span key={s} style={{ background: theme.primaryGlow, color: theme.primary, fontSize: 10, padding: "2px 8px", borderRadius: 6, fontWeight: 500 }}>{s}</span>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: theme.primary, fontWeight: 700, fontSize: 15 }}>{p.price}</span>
                  <Btn style={{ padding: "6px 14px", fontSize: 12, borderRadius: 8 }}>Book Now</Btn>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
export default SearchPage;
