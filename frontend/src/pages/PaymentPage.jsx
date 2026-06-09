import { useState } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";
import Card from "../components/Card";

function PaymentPage({ provider, setPage }) {
  const [method, setMethod] = useState("");
  const [step, setStep] = useState(1);
  const [paid, setPaid] = useState(false);

  const methods = [
    { id: "jazzcash", icon: "💳", name: "JazzCash", color: "#E5002B", sub: "Mobile Account se pay karo" },
    { id: "easypaisa", icon: "📱", name: "EasyPaisa", color: "#00A651", sub: "EasyPaisa account se pay karo" },
    { id: "card", icon: "💳", name: "Debit/Credit Card", color: "#1D4ED8", sub: "Visa, Mastercard accepted" },
    { id: "cash", icon: "💵", name: "Cash on Delivery", color: "#F59E0B", sub: "Service ke baad cash dein" },
  ];

  const amount = provider?.price || "Rs. 1,500";

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 10,
    border: "1.5px solid " + theme.borderMid, background: "#fff",
    color: theme.text, fontSize: 14, outline: "none",
    fontFamily: "Outfit, sans-serif", marginBottom: 12,
  };

  const labelStyle = {
    fontSize: 12, fontWeight: 600, color: theme.textMuted,
    marginBottom: 6, display: "block",
  };

  return (
    <div style={{ minHeight: "100vh", background: theme.bg }}>

      {/* Header */}
      <div style={{ background: "#fff", padding: "16px 20px", borderBottom: "1px solid " + theme.border, display: "flex", alignItems: "center", gap: 14 }}>
        <button onClick={() => step === 1 ? setPage("booking") : setStep(1)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: theme.textMuted }}>←</button>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: theme.dark }}>Payment</div>
          <div style={{ fontSize: 12, color: theme.textMuted }}>Secure payment gateway</div>
        </div>
        <div style={{ marginLeft: "auto", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "4px 10px" }}>
          <span style={{ fontSize: 11, color: "#15803D", fontWeight: 600 }}>🔒 Secure</span>
        </div>
      </div>

      {/* Step Indicator */}
      <div style={{ display: "flex", gap: 4, padding: "16px 20px 0" }}>
        {[1, 2].map(s => (
          <div key={s} style={{ flex: 1, height: 4, borderRadius: 4, background: step >= s ? theme.primary : theme.border, transition: "all 0.3s" }} />
        ))}
      </div>

      <div style={{ padding: "20px 20px 100px" }}>

        {/* Order Summary */}
        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 12, color: theme.dark }}>Order Summary</div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + theme.border }}>
            <span style={{ fontSize: 13, color: theme.textMuted }}>Service</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>{provider?.category || "Plumber"}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + theme.border }}>
            <span style={{ fontSize: 13, color: theme.textMuted }}>Provider</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>{provider?.name || "Ustad Tariq"}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + theme.border }}>
            <span style={{ fontSize: 13, color: theme.textMuted }}>Base Rate</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>{amount}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + theme.border }}>
            <span style={{ fontSize: 13, color: theme.textMuted }}>Service Fee (5%)</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>Rs. 75</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0" }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: theme.dark }}>Total</span>
            <span style={{ fontSize: 18, fontWeight: 800, color: theme.primary }}>Rs. 1,575</span>
          </div>
        </Card>

        {/* Step 1 — Payment Method */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 14 }}>Payment Method Choose Karo</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {methods.map(m => (
                <div key={m.id} onClick={() => setMethod(m.id)} style={{ padding: "14px 16px", borderRadius: 14, border: "2px solid " + (method === m.id ? m.color : theme.border), background: method === m.id ? m.color + "10" : "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: m.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{m.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: theme.dark }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: theme.textMuted }}>{m.sub}</div>
                  </div>
                  {method === m.id && <div style={{ width: 22, height: 22, borderRadius: "50%", background: m.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12 }}>✓</div>}
                </div>
              ))}
            </div>
            <Btn onClick={() => method && setStep(2)} style={{ width: "100%", padding: "14px", fontSize: 15, opacity: method ? 1 : 0.5 }}>Continue →</Btn>
          </div>
        )}

        {/* Step 2 — Payment Details */}
        {step === 2 && !paid && (
          <div>
            {(method === "jazzcash" || method === "easypaisa") && (
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 14 }}>
                  {method === "jazzcash" ? "JazzCash" : "EasyPaisa"} Details
                </h3>
                <label style={labelStyle}>Mobile Number</label>
                <input placeholder="03XX-XXXXXXX" style={inputStyle} />
                <label style={labelStyle}>MPIN</label>
                <input type="password" placeholder="4-digit MPIN" maxLength={4} style={inputStyle} />
                <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 10, padding: "10px 14px", marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: "#92400E" }}>📱 Aapke phone pe confirmation SMS aayega</div>
                </div>
              </div>
            )}

            {method === "card" && (
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.dark, marginBottom: 14 }}>Card Details</h3>
                <label style={labelStyle}>Card Number</label>
                <input placeholder="XXXX XXXX XXXX XXXX" maxLength={19} style={inputStyle} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <label style={labelStyle}>Expiry Date</label>
                    <input placeholder="MM/YY" maxLength={5} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>CVV</label>
                    <input type="password" placeholder="XXX" maxLength={3} style={inputStyle} />
                  </div>
                </div>
                <label style={labelStyle}>Card Holder Name</label>
                <input placeholder="Aapka naam" style={inputStyle} />
              </div>
            )}

            {method === "cash" && (
              <div>
                <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 14, padding: 20, marginBottom: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>💵</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#92400E", marginBottom: 6 }}>Cash on Delivery</div>
                  <div style={{ fontSize: 13, color: "#B45309" }}>Service complete hone ke baad provider ko cash dein</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#92400E", marginTop: 12 }}>Rs. 1,575</div>
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="outline" onClick={() => setStep(1)} style={{ flex: 1, padding: "12px" }}>← Back</Btn>
              <Btn onClick={() => setPaid(true)} style={{ flex: 2, padding: "14px", fontSize: 15, boxShadow: "0 4px 12px rgba(29,78,216,0.25)" }}>
                {method === "cash" ? "Confirm Booking ✓" : "Pay Now 🔒"}
              </Btn>
            </div>
          </div>
        )}

        {/* Success */}
        {paid && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#F0FDF4", border: "3px solid #86EFAC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 20px" }}>✅</div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: "#15803D", marginBottom: 8 }}>Payment Successful!</h2>
            <p style={{ fontSize: 14, color: theme.textMuted, marginBottom: 20 }}>Aapki booking confirm ho gayi hai</p>
            <Card style={{ marginBottom: 20, textAlign: "left" }}>
              {[
                { label: "Booking ID", value: "#KG-2026-001" },
                { label: "Provider", value: provider?.name || "Ustad Tariq" },
                { label: "Amount Paid", value: "Rs. 1,575" },
                { label: "Payment Method", value: methods.find(m => m.id === method)?.name },
                { label: "Status", value: "Confirmed ✓" },
              ].map(d => (
                <div key={d.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid " + theme.border }}>
                  <span style={{ fontSize: 13, color: theme.textMuted }}>{d.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>{d.value}</span>
                </div>
              ))}
            </Card>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="outline" onClick={() => setPage("chat")} style={{ flex: 1, padding: "12px" }}>💬 Chat</Btn>
              <Btn onClick={() => setPage("bookings")} style={{ flex: 2, padding: "12px" }}>My Bookings →</Btn>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default PaymentPage;
