import { useState } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";

function RegisterPage({ setPage }) {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "", city: "" });
  const [otp, setOtp] = useState("");

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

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
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔧</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.primary }}>KhidmatGar</div>
          <div style={{ fontSize: 13, color: theme.textMuted, marginTop: 4 }}>Create Account — Totally Free!</div>
        </div>

        {/* Step Indicator */}
        <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 4, background: step >= s ? theme.primary : theme.border, transition: "all 0.3s" }} />
          ))}
        </div>

        {/* Step 1 — Role Select */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 6 }}>Select your Role</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Choose the role that best describes you</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
              {[
                { id: "customer", icon: "👤", title: "Customer", sub: "Find Services" },
                { id: "provider", icon: "🔧", title: "Service Provider", sub: "Offer Services" },
              ].map(r => (
                <div key={r.id} onClick={() => setRole(r.id)} style={{ padding: "16px 20px", borderRadius: 14, border: "2px solid " + (role === r.id ? theme.primary : theme.border), background: role === r.id ? theme.primaryGlow : "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s" }}>
                  <div style={{ fontSize: 28 }}>{r.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: theme.dark }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: theme.textMuted }}>{r.sub}</div>
                  </div>
                  {role === r.id && <div style={{ marginLeft: "auto", width: 20, height: 20, borderRadius: "50%", background: theme.primary, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12 }}>✓</div>}
                </div>
              ))}
            </div>
            <Btn onClick={() => role && setStep(2)} style={{ width: "100%", padding: "14px", fontSize: 15, opacity: role ? 1 : 0.5 }}>Next Page →</Btn>
          </div>
        )}

        {/* Step 2 — Form */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 6 }}>Submit your details</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Please provide information</p>
            <label style={labelStyle}>Complete Name</label>
            <input value={form.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Enter your full name" style={inputStyle} />
            <label style={labelStyle}>Phone Number</label>
            <input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="e.g. 03001234567" style={inputStyle} />
            <label style={labelStyle}>Email Address</label>
            <input value={form.email} onChange={e => update("email", e.target.value)} placeholder="e.g. ....@gmail.com" style={inputStyle} />
            <label style={labelStyle}>Password</label>
            <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="At least 8 characters" style={inputStyle} />
            <label style={labelStyle}>City</label>
            <select value={form.city} onChange={e => update("city", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
              <option value="">Choose City</option>
              {["Lahore","Karachi","Islamabad","Rawalpindi","Faisalabad"].map(c => <option key={c}>{c}</option>)}
            </select>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="outline" onClick={() => setStep(1)} style={{ flex: 1, padding: "12px" }}>← Back</Btn>
              <Btn onClick={() => form.name && form.phone && form.password && setStep(3)} style={{ flex: 2, padding: "12px", fontSize: 15 }}>Send OTP →</Btn>
            </div>
          </div>
        )}

        {/* Step 3 — OTP */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 6 }}>Verify OTP</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>{form.phone} "A 6-digit code was sent" .</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 20 }}>
              {[0,1,2,3,4,5].map(i => (
                <input key={i} maxLength={1} style={{ width: 44, height: 52, textAlign: "center", fontSize: 22, fontWeight: 700, borderRadius: 10, border: "2px solid " + theme.borderMid, outline: "none", color: theme.dark }} />
              ))}
            </div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <span style={{ fontSize: 13, color: theme.textMuted }}>Code not received? </span>
              <span style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Send Again</span>
            </div>
          
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="outline" onClick={() => setStep(2)} style={{ flex: 1, padding: "12px" }}>← Back</Btn>
              <Btn onClick={() => setPage("home")} style={{ flex: 2, padding: "12px", fontSize: 15 }}>Account Complete ✓</Btn>
            </div>
          </div>
        )}

        {/* Login Link */}
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <span style={{ fontSize: 13, color: theme.textMuted }}>Already have an account? </span>
          <span onClick={() => setPage("login")} style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Login Account</span>
        </div>

      </div>
    </div>
  );
}

export default RegisterPage;

