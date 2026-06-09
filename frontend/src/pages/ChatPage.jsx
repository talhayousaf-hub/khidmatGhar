import { useState, useRef, useEffect } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";

function ChatPage({ provider, setPage }) {
  const [messages, setMessages] = useState([
    { id: 1, from: "provider", text: "Assalam o Alaikum! Main aapki kya madad kar sakta hun?", time: "10:00 AM", type: "text" },
    { id: 2, from: "customer", text: "Mere ghar mein pipe leak ho rahi hai", time: "10:01 AM", type: "text" },
    { id: 3, from: "provider", text: "Koi baat nahi, photo bhejein taake main andaza laga sakun", time: "10:02 AM", type: "text" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text, type = "text", fileUrl = null) => {
    if (!text && !fileUrl) return;
    const newMsg = { id: Date.now(), from: "customer", text, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), type, fileUrl };
    setMessages(p => [...p, newMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(p => [...p, { id: Date.now() + 1, from: "provider", text: "Shukriya! Main dekh raha hun...", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), type: "text" }]);
    }, 2000);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    sendMessage("", "image", url);
  };

  const handleVideo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    sendMessage(file.name, "video", url);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: theme.bg }}>

      {/* Header */}
      <div style={{ background: "#fff", padding: "12px 16px", borderBottom: "1px solid " + theme.border, display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <button onClick={() => setPage("provider")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: theme.textMuted }}>←</button>
        <div style={{ width: 42, height: 42, borderRadius: 12, background: (provider?.color || theme.primary) + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: provider?.color || theme.primary, border: "1.5px solid " + (provider?.color || theme.primary) + "33" }}>
          {provider?.avatar || "UT"}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: theme.dark }}>{provider?.name || "Ustad Tariq"}</div>
          <div style={{ fontSize: 11, color: theme.accentGreen, fontWeight: 600 }}>● Online</div>
        </div>
        <button onClick={() => setPage("booking")} style={{ background: theme.primary, border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer", color: "#fff", fontSize: 12, fontWeight: 600 }}>📅 Book Now</button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: "flex", justifyContent: msg.from === "customer" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "75%", background: msg.from === "customer" ? theme.primary : "#fff", borderRadius: msg.from === "customer" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: msg.type === "image" ? 4 : "10px 14px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: msg.from === "customer" ? "none" : "1px solid " + theme.border }}>
              {msg.type === "text" && <div style={{ fontSize: 14, color: msg.from === "customer" ? "#fff" : theme.dark, lineHeight: 1.5 }}>{msg.text}</div>}
              {msg.type === "image" && (
                <div>
                  <img src={msg.fileUrl} style={{ width: 200, height: 150, objectFit: "cover", borderRadius: 14, display: "block" }} />
                  {msg.text && <div style={{ fontSize: 12, color: msg.from === "customer" ? "#fff" : theme.dark, padding: "6px 8px" }}>{msg.text}</div>}
                </div>
              )}
              {msg.type === "video" && (
                <div style={{ padding: "8px 12px" }}>
                  <video src={msg.fileUrl} controls style={{ width: 200, borderRadius: 10 }} />
                  <div style={{ fontSize: 11, color: msg.from === "customer" ? "#fff" : theme.dark, marginTop: 4 }}>{msg.text}</div>
                </div>
              )}
              <div style={{ fontSize: 10, color: msg.from === "customer" ? "rgba(255,255,255,0.7)" : theme.textLight, marginTop: 4, textAlign: "right" }}>{msg.time}</div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ background: "#fff", borderRadius: "18px 18px 18px 4px", padding: "12px 16px", border: "1px solid " + theme.border, display: "flex", gap: 4, alignItems: "center" }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: theme.textLight, animation: "bounce 1s infinite", animationDelay: i * 0.2 + "s" }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <div style={{ background: "#fff", borderTop: "1px solid " + theme.border, padding: "10px 12px", flexShrink: 0 }}>

        {/* Media Buttons */}
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, background: theme.primaryGlow, border: "1px solid " + theme.borderMid, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600, color: theme.primary }}>
            📸 Photo
            <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleImage} />
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 6, background: theme.primaryGlow, border: "1px solid " + theme.borderMid, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600, color: theme.primary }}>
            🎥 Video
            <input type="file" accept="video/*" style={{ display: "none" }} onChange={handleVideo} />
          </label>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button style={{ display: "flex", alignItems: "center", gap: 6, background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600, color: "#15803D" }}>
              📞 Call
            </button>
          </div>
        </div>

        {/* Text Input */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage(input)}
            placeholder="Message likhein..."
            style={{ flex: 1, padding: "10px 16px", borderRadius: 24, border: "1.5px solid " + theme.borderMid, background: theme.surface, color: theme.text, fontSize: 14, outline: "none", fontFamily: "Outfit, sans-serif" }}
          />
          <button onClick={() => sendMessage(input)} style={{ width: 44, height: 44, borderRadius: "50%", background: theme.primary, border: "none", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
            ➤
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

export default ChatPage;
