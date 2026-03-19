import { useState } from "react";
import { T } from "../utils";

const D = T.D, M = T.M, B = T.B;

const projectTypes = [
  { val: "ecommerce",  label: "🛒 E-Commerce Website" },
  { val: "restaurant", label: "🍽️ Restaurant / Food Business" },
  { val: "corporate",  label: "🏢 Company / Business Site" },
  { val: "mobileapp",  label: "📱 Mobile App (iOS / Android)" },
  { val: "webapp",     label: "⚙️ Custom Web App" },
  { val: "facebook",   label: "📘 Facebook Page & Ads" },
  { val: "other",      label: "✏️ Other" },
];
const budgets   = ["Under $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000 – $5,000", "$5,000+", "Not sure yet"];
const timelines = ["ASAP (under 2 weeks)", "Within a month", "1–3 months", "Flexible"];

export default function ConsultModal({ onClose }) {
  const [step, setStep]       = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm]       = useState({
    name: "", email: "", phone: "",
    projectType: "", otherType: "",
    budget: "", timeline: "",
    currentSituation: "", goals: "", extra: "",
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.93)", zIndex: 9000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(4px)" };
  const box     = { background: "#0d0d0d", border: `2px solid ${T.cyan}`, maxWidth: 580, width: "100%", maxHeight: "90vh", overflowY: "auto", position: "relative" };
  const lbl     = { fontFamily: M, fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: T.cyan, display: "block", marginBottom: 8 };
  const inp     = { width: "100%", background: "#111", border: "1px solid #222", color: "#f0f0ec", fontFamily: B, fontSize: 15, padding: "12px 16px", outline: "none", transition: "border-color 0.2s", display: "block" };
  const btn     = (primary) => ({ fontFamily: D, fontWeight: 800, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", padding: "13px 30px", cursor: "pointer", border: `2px solid ${T.cyan}`, background: primary ? T.cyan : "transparent", color: primary ? "#000" : T.cyan, transition: "all 0.2s" });
  const onF     = e => e.target.style.borderColor = T.cyan;
  const onBlur  = e => e.target.style.borderColor = "#222";

  if (submitted) return (
    <div style={overlay} onClick={onClose}>
      <div style={{ ...box, padding: "60px 44px", textAlign: "center" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
        <h3 style={{ fontFamily: D, fontSize: 38, fontWeight: 900, textTransform: "uppercase", color: T.cyan, marginBottom: 14 }}>Got It!</h3>
        <p style={{ fontFamily: B, fontSize: 15, color: "#888", lineHeight: 1.8, marginBottom: 28 }}>
          Thanks <strong style={{ color: "#f0f0ec" }}>{form.name}</strong>! I'll review your details and reach out within <strong style={{ color: "#f0f0ec" }}>24 hours</strong>.
        </p>
        <button style={btn(true)} onClick={onClose}>Close</button>
      </div>
    </div>
  );

  return (
    <div style={overlay} onClick={onClose}>
      <div style={box} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "24px 32px", borderBottom: "1px solid #1a1a1a", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: M, fontSize: 9, color: T.cyan, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>Step {step} of 3</div>
            <div style={{ fontFamily: D, fontSize: 22, fontWeight: 800, textTransform: "uppercase", color: "#f0f0ec" }}>
              {step === 1 ? "Your Details" : step === 2 ? "Your Project" : "Tell Me More"}
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#555", fontSize: 22, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ height: 3, background: "#1a1a1a" }}>
          <div style={{ height: "100%", width: `${(step / 3) * 100}%`, background: T.cyan, transition: "width 0.4s ease" }} />
        </div>
        <div style={{ padding: "32px" }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div><label style={lbl}>Your Name *</label><input style={inp} placeholder="e.g. John Smith" value={form.name} onChange={e => set("name", e.target.value)} onFocus={onF} onBlur={onBlur} /></div>
              <div><label style={lbl}>Email Address *</label><input style={inp} type="email" placeholder="you@email.com" value={form.email} onChange={e => set("email", e.target.value)} onFocus={onF} onBlur={onBlur} /></div>
              <div><label style={lbl}>Phone / WhatsApp (optional)</label><input style={inp} placeholder="+1 234 567 8900" value={form.phone} onChange={e => set("phone", e.target.value)} onFocus={onF} onBlur={onBlur} /></div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button style={btn(true)} disabled={!form.name || !form.email} onClick={() => setStep(2)}
                  onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
                  onMouseLeave={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}>
                  Next →
                </button>
              </div>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <label style={lbl}>What kind of project? *</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {projectTypes.map(pt => (
                    <div key={pt.val} onClick={() => set("projectType", pt.val)}
                      style={{ padding: "12px 14px", border: `2px solid ${form.projectType === pt.val ? T.cyan : "#1e1e1e"}`, background: form.projectType === pt.val ? "#0a1a1a" : "#111", cursor: "pointer", fontFamily: B, fontSize: 13, color: form.projectType === pt.val ? T.cyan : "#888", transition: "all 0.2s", userSelect: "none" }}>
                      {pt.label}
                    </div>
                  ))}
                </div>
              </div>
              {form.projectType === "other" && (
                <div><label style={lbl}>Describe it</label><input style={inp} placeholder="e.g. booking system, portfolio..." value={form.otherType} onChange={e => set("otherType", e.target.value)} onFocus={onF} onBlur={onBlur} /></div>
              )}
              <div>
                <label style={lbl}>Budget range</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {budgets.map(b => (
                    <div key={b} onClick={() => set("budget", b)}
                      style={{ padding: "9px 14px", border: `2px solid ${form.budget === b ? T.cyan : "#1e1e1e"}`, background: form.budget === b ? "#0a1a1a" : "#111", cursor: "pointer", fontFamily: B, fontSize: 12, color: form.budget === b ? T.cyan : "#777", transition: "all 0.2s", userSelect: "none" }}>
                      {b}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label style={lbl}>Timeline</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {timelines.map(t => (
                    <div key={t} onClick={() => set("timeline", t)}
                      style={{ padding: "9px 14px", border: `2px solid ${form.timeline === t ? T.cyan : "#1e1e1e"}`, background: form.timeline === t ? "#0a1a1a" : "#111", cursor: "pointer", fontFamily: B, fontSize: 12, color: form.timeline === t ? T.cyan : "#777", transition: "all 0.2s", userSelect: "none" }}>
                      {t}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button style={btn(false)} onClick={() => setStep(1)}
                  onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}>← Back</button>
                <button style={btn(true)} disabled={!form.projectType} onClick={() => setStep(3)}
                  onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
                  onMouseLeave={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}>Next →</button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <label style={lbl}>Current situation</label>
                <textarea style={{ ...inp, minHeight: 80, resize: "vertical" }} placeholder="e.g. No website yet / need to rebuild..." value={form.currentSituation} onChange={e => set("currentSituation", e.target.value)} onFocus={onF} onBlur={onBlur} />
              </div>
              <div>
                <label style={lbl}>What do you want to achieve? *</label>
                <textarea style={{ ...inp, minHeight: 88, resize: "vertical" }} placeholder="e.g. I want customers to find my restaurant and order online..." value={form.goals} onChange={e => set("goals", e.target.value)} onFocus={onF} onBlur={onBlur} />
              </div>
              <div>
                <label style={lbl}>Anything else? (optional)</label>
                <textarea style={{ ...inp, minHeight: 68, resize: "vertical" }} placeholder="Specific features, inspiration sites, tech preferences..." value={form.extra} onChange={e => set("extra", e.target.value)} onFocus={onF} onBlur={onBlur} />
              </div>
              <div style={{ background: "#111", borderLeft: `3px solid ${T.yellow}`, padding: "14px 18px" }}>
                <p style={{ fontFamily: B, fontSize: 13, color: "#666", lineHeight: 1.7 }}>
                  📩 I'll reply within <strong style={{ color: "#f0f0ec" }}>24 hours</strong> to book a free 30-min call — no commitment.
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button style={btn(false)} onClick={() => setStep(2)}
                  onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}>← Back</button>
                <button style={btn(true)} disabled={!form.goals} onClick={() => setSubmitted(true)}
                  onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
                  onMouseLeave={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}>Submit ✓</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
