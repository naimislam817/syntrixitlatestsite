import { useState } from "react";
import { T } from "../utils";

const D = T.D, M = T.M, B = T.B;

export default function NewsletterPopup({ onClose }) {
  const [email,  setEmail]  = useState("");
  const [name,   setName]   = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async () => {
    if (!email || !email.includes("@")) return;
    setStatus("loading");
    try {
      const res  = await fetch("/subscribe.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (res.ok && data.success) setStatus("success");
      else { console.error(data); setStatus("error"); }
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  };

  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 9100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(4px)", animation: "fadeIn 0.35s ease" };
  const box     = { background: "#0d0d0d", border: `2px solid ${T.cyan}`, maxWidth: 480, width: "100%", position: "relative", animation: "slideUp 0.35s cubic-bezier(0.16,1,0.3,1)" };
  const inp     = { width: "100%", background: "#111", border: "1px solid #222", borderBottom: "2px solid #2a2a2a", color: "#f0f0ec", fontFamily: B, fontSize: 15, padding: "12px 16px", outline: "none", transition: "border-color 0.2s", display: "block" };

  return (
    <div style={overlay} onClick={onClose}>
      <div style={box} onClick={e => e.stopPropagation()}>
        <div style={{ height: 4, background: `linear-gradient(90deg,${T.cyan},#00aaaa)` }} />
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", color: "#555", fontSize: 20, cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.color = T.cyan}
          onMouseLeave={e => e.currentTarget.style.color = "#555"}>✕</button>

        <div style={{ padding: "36px 36px 32px" }}>
          {status === "success" ? (
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
              <h3 style={{ fontFamily: D, fontSize: 32, fontWeight: 900, textTransform: "uppercase", color: T.cyan, marginBottom: 12 }}>You're In!</h3>
              <p style={{ fontFamily: B, fontSize: 15, color: "#777", lineHeight: 1.8, marginBottom: 28 }}>Thanks for subscribing. Tips and updates coming your way — no spam.</p>
              <button onClick={onClose} style={{ fontFamily: D, fontWeight: 900, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", padding: "12px 32px", background: T.cyan, color: "#000", border: `2px solid ${T.cyan}`, cursor: "pointer" }}>Close</button>
            </div>
          ) : (
            <>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#0a1a1a", border: `1px solid ${T.cyan}33`, padding: "5px 12px", marginBottom: 20 }}>
                <span style={{ width: 6, height: 6, background: T.cyan, borderRadius: "50%", display: "inline-block" }} />
                <span style={{ fontFamily: M, fontSize: 9, color: T.cyan, letterSpacing: 3, textTransform: "uppercase" }}>Free Newsletter</span>
              </div>
              <h3 style={{ fontFamily: D, fontSize: 34, fontWeight: 900, textTransform: "uppercase", color: "#f0f0ec", lineHeight: 1, marginBottom: 12 }}>
                GET TIPS TO<br /><span style={{ color: T.cyan }}>GROW YOUR</span><br />BUSINESS ONLINE.
              </h3>
              <p style={{ fontFamily: B, fontSize: 14, color: "#666", lineHeight: 1.8, marginBottom: 24 }}>
                Practical advice on websites, Facebook ads, SEO and digital growth — straight to your inbox.
              </p>
              <div style={{ background: "#111", borderLeft: `3px solid ${T.cyan}`, padding: "14px 16px", marginBottom: 22 }}>
                {["💡 Website & app tips", "📈 Facebook ad strategies", "🔍 SEO tricks", "🚀 Real growth examples"].map((item, i) => (
                  <div key={i} style={{ fontFamily: B, fontSize: 13, color: "#888", marginBottom: i < 3 ? 6 : 0 }}>{item}</div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
                <input style={inp} placeholder="Your first name (optional)" value={name} onChange={e => setName(e.target.value)}
                  onFocus={e => e.target.style.borderBottomColor = T.cyan} onBlur={e => e.target.style.borderBottomColor = "#2a2a2a"} />
                <input style={inp} type="email" placeholder="Your email address *" value={email} onChange={e => setEmail(e.target.value)}
                  onFocus={e => e.target.style.borderBottomColor = T.cyan} onBlur={e => e.target.style.borderBottomColor = "#2a2a2a"}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()} />
              </div>
              {status === "error" && <div style={{ fontFamily: B, fontSize: 13, color: T.red, marginBottom: 10 }}>⚠️ Something went wrong. Try again or email contact@syntrixit.com</div>}
              <button onClick={handleSubmit} disabled={status === "loading" || !email}
                style={{ width: "100%", fontFamily: D, fontWeight: 900, fontSize: 16, letterSpacing: 3, textTransform: "uppercase", padding: "15px", background: email ? T.cyan : "#1a1a1a", color: email ? "#000" : "#444", border: `2px solid ${email ? T.cyan : "#222"}`, cursor: email ? "pointer" : "default", transition: "all 0.2s", marginBottom: 10 }}
                onMouseEnter={e => { if (email) { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; } }}
                onMouseLeave={e => { if (email) { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; } }}>
                {status === "loading" ? "Subscribing..." : "Subscribe — It's Free →"}
              </button>
              <p style={{ fontFamily: M, fontSize: 9, color: "#333", textAlign: "center", letterSpacing: 1 }}>NO SPAM · UNSUBSCRIBE ANYTIME</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
