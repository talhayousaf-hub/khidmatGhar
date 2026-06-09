import { useState } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";

function LoginPage({ setPage }) {
  const [form, setForm] = useState({ phone: "", password: "" });
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPage("home");
    }, 1500);
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 10,
    border: "1.5px solid " + theme.borderMid, background: "#fff",
    color: theme.text, fontSize: 14, outline: "none",
    fontFamily: "Outfit, sans-serif", marginBottom: 12,
  };

  const labelStyle = {
    fontSize: 12, fontWeight: 600, color: theme.textMuted,
    marginBottom: 4, display: "block",
  };

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 8px 32px rgba(29,78,216,0.12)", border: "1px solid " + theme.border }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔧</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.primary }}>KhidmatGar</div>
          <div style={{ fontSize: 13, color: theme.textMuted, marginTop: 4 }}>Login your Account</div>
        </div>

        {/* Form */}
        <label style={labelStyle}>Phone Number</label>
        <input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="e.g. 03001234567" style={inputStyle} />

        <label style={labelStyle}>Password</label>
        <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="Enter your password" style={inputStyle} />

        {/* Forgot Password */}
        <div style={{ textAlign: "right", marginBottom: 20, marginTop: -4 }}>
          <span style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Forget Password?</span>
        </div>

        {/* Login Button */}
        <Btn onClick={handleLogin} style={{ width: "100%", padding: "14px", fontSize: 15, marginBottom: 16, opacity: loading ? 0.7 : 1 }}>
          {loading ? "Logging in..." : "Login  →"}
        </Btn>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: theme.border }} />
          <span style={{ fontSize: 12, color: theme.textMuted }}>or</span>
          <div style={{ flex: 1, height: 1, background: theme.border }} />
        </div>

        {/* Demo Accounts
        <div style={{ background: theme.primaryGlow, border: "1px solid " + theme.borderMid, borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: theme.primary, marginBottom: 8 }}>Demo Accounts:</div>
          {[
            { role: "Customer", phone: "03001234567", pass: "customer123" },
            { role: "Provider", phone: "03009876543", pass: "provider123" },
          ].map(d => (
            <div key={d.role} onClick={() => setForm({ phone: d.phone, password: d.pass })} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", cursor: "pointer", borderBottom: d.role === "Customer" ? "1px solid " + theme.borderMid : "none" }}>
              <span style={{ fontSize: 12, color: theme.dark, fontWeight: 600 }}>{d.role}</span>
              <span style={{ fontSize: 11, color: theme.textMuted }}>{d.phone} / {d.pass}</span>
            </div>
          ))}
        </div> */}

        {/* Register Link */}
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 13, color: theme.textMuted }}>Do you have Account? </span>
          <span onClick={() => setPage("register")} style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Register Karein</span>
        </div>

      </div>
    </div>
  );
}

export default LoginPage;
