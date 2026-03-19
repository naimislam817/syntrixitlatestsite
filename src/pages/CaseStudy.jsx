import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import { T, styles } from "../utils";
import Reveal from "../components/Reveal";

const { inner } = styles;
const D = T.D, M = T.M, B = T.B;

export default function CaseStudy({ openModal }) {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const project    = projects.find(p => p.id === id);
  const idx        = projects.findIndex(p => p.id === id);
  const prev       = idx > 0              ? projects[idx - 1] : null;
  const next       = idx < projects.length - 1 ? projects[idx + 1] : null;

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!project) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
      <div style={{ fontFamily: D, fontSize: 48, fontWeight: 900, color: "#333" }}>404</div>
      <p style={{ fontFamily: B, color: "#666" }}>Project not found.</p>
      <Link to="/work" style={{ color: T.cyan, fontFamily: M, fontSize: 11, letterSpacing: 3, textTransform: "uppercase" }}>← Back to Work</Link>
    </div>
  );

  const w = project;

  return (
    <>
      {/* ── HERO BANNER ──────────────────────────────────────────────────── */}
      <section style={{ background: T.dark, paddingTop: 70, position: "relative", overflow: "hidden" }}>
        {/* Fullwidth screenshot with gradient overlay */}
        <div style={{ position: "relative", width: "100%", height: "clamp(340px, 55vh, 640px)", overflow: "hidden" }}>
          {w.screenshot ? (
            <img src={w.screenshot} alt={w.imgAlt}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "brightness(0.35)" }} />
          ) : (
            <div style={{ width: "100%", height: "100%", background: "#0a0a0a" }} />
          )}
          {/* Gradient fade to dark */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 40%, ${T.dark} 100%)` }} />

          {/* Breadcrumb */}
          <div style={{ position: "absolute", top: 32, left: 32, display: "flex", alignItems: "center", gap: 10 }}>
            <Link to="/work" style={{ fontFamily: M, fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 3, textTransform: "uppercase", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = T.cyan}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}>
              ← All Projects
            </Link>
            <span style={{ color: "#333", fontFamily: M, fontSize: 10 }}>/</span>
            <span style={{ fontFamily: M, fontSize: 10, color: w.color, letterSpacing: 3, textTransform: "uppercase" }}>{w.title}</span>
          </div>

          {/* Hero text over image */}
          <div style={{ position: "absolute", bottom: 48, left: 32, right: 32, maxWidth: 1240, margin: "0 auto" }}>
            <div style={{ fontFamily: M, fontSize: 10, color: w.color, letterSpacing: 4, textTransform: "uppercase", marginBottom: 14 }}>{w.tag}</div>
            <h1 style={{ fontFamily: D, fontSize: "clamp(44px,6vw,100px)", fontWeight: 900, textTransform: "uppercase", color: "#f0f0ec", lineHeight: 0.9, letterSpacing: -1, marginBottom: 14 }}>
              {w.title}
            </h1>
            <div style={{ fontFamily: B, fontSize: 13, color: "#666", letterSpacing: 2, textTransform: "uppercase" }}>{w.industry}</div>
          </div>
        </div>
      </section>

      {/* ── BODY ─────────────────────────────────────────────────────────── */}
      <section style={{ background: T.dark, padding: "80px 32px 110px" }}>
        <div style={{ ...inner }}>

          {/* ── Meta bar ── */}
          <div style={{ display: "flex", gap: 2, flexWrap: "wrap", marginBottom: 64, background: "#0d0d0d", borderTop: `3px solid ${w.color}` }}>
            {[
              { label: "Client",   val: w.client },
              { label: "Industry", val: w.industry },
              { label: "Live Site", val: w.url ? "↗ Visit" : "In Progress", href: w.url },
            ].map((item, i) => (
              <div key={i} style={{ flex: 1, minWidth: 140, padding: "20px 24px", borderRight: i < 2 ? "1px solid #1a1a1a" : "none" }}>
                <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>{item.label}</div>
                {item.href
                  ? <a href={item.href} target="_blank" rel="noreferrer"
                      style={{ fontFamily: D, fontSize: 18, fontWeight: 800, color: w.color, textTransform: "uppercase", letterSpacing: 1, textDecoration: "none" }}>
                      {item.val}
                    </a>
                  : <div style={{ fontFamily: D, fontSize: 18, fontWeight: 800, color: "#f0f0ec", textTransform: "uppercase", letterSpacing: 1 }}>{item.val}</div>
                }
              </div>
            ))}
            <div style={{ flex: 1, minWidth: 140, padding: "20px 24px" }}>
              <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Tech Stack</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {w.tech.map((t, j) => (
                  <span key={j} style={{ fontFamily: M, fontSize: 8, padding: "3px 8px", border: `1px solid ${w.color}44`, color: w.color, letterSpacing: 1 }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* ── 2-col layout ── */}
          <div className="cs-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, marginBottom: 80 }}>

            {/* Left */}
            <div>
              <Reveal>
                <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>Overview</div>
                <p style={{ fontFamily: B, fontSize: 16, color: "#999", lineHeight: 2, marginBottom: 48 }}>{w.summary}</p>

                <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>The Challenge</div>
                <p style={{ fontFamily: B, fontSize: 15, color: "#888", lineHeight: 1.95, marginBottom: 48 }}>{w.challenge}</p>

                <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>The Solution</div>
                <p style={{ fontFamily: B, fontSize: 15, color: "#888", lineHeight: 1.95 }}>{w.solution}</p>
              </Reveal>
            </div>

            {/* Right */}
            <div>
              <Reveal delay={0.1}>
                {/* Deliverables */}
                <div style={{ marginBottom: 40 }}>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 18 }}>What Was Built</div>
                  {w.what.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 14, marginBottom: 14, alignItems: "flex-start" }}>
                      <div style={{ width: 6, height: 6, background: w.color, flexShrink: 0, marginTop: 7 }} />
                      <span style={{ fontFamily: B, fontSize: 15, color: "#888", lineHeight: 1.7 }}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Outcome */}
                <div style={{ borderLeft: `4px solid ${w.color}`, padding: "20px 24px", background: "#0d0d0d", marginBottom: 32 }}>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Outcome</div>
                  <p style={{ fontFamily: B, fontSize: 16, color: "#ccc", lineHeight: 1.9, fontStyle: "italic" }}>"{w.result}"</p>
                </div>

                {/* Facebook services */}
                {w.facebook && (
                  <div style={{ background: "#080b14", borderLeft: "3px solid #1877f2", padding: "22px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                      <div style={{ width: 22, height: 22, background: "#1877f2", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, fontFamily: D }}>f</span>
                      </div>
                      <span style={{ fontFamily: M, fontSize: 9, color: "#4a7aab", letterSpacing: 3, textTransform: "uppercase" }}>Facebook Services Delivered</span>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {["Media Setup", "Page Optimization", "Ad Campaigns", "SEO", "Branding", "Growth Strategy"].map((fb, fi) => (
                        <span key={fi} style={{ fontFamily: M, fontSize: 9, padding: "4px 10px", border: "1px solid #1877f233", color: "#4a7aab", letterSpacing: 1, background: "#08101e" }}>{fb}</span>
                      ))}
                    </div>
                  </div>
                )}
              </Reveal>
            </div>
          </div>

          {/* ── Live site CTA ── */}
          <Reveal>
            <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 48, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              {w.url && (
                <a href={w.url} target="_blank" rel="noreferrer"
                  style={{ fontFamily: D, fontWeight: 900, fontSize: 16, letterSpacing: 3, textTransform: "uppercase", padding: "16px 44px", background: w.color, color: "#000", textDecoration: "none", transition: "opacity 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                  ↗ Visit Live Site
                </a>
              )}
              <button onClick={openModal}
                style={{ fontFamily: D, fontWeight: 800, fontSize: 15, letterSpacing: 3, textTransform: "uppercase", padding: "15px 40px", background: "transparent", color: T.cyan, border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}>
                Build Something Similar →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PREV / NEXT ──────────────────────────────────────────────────── */}
      <div style={{ background: T.darker, borderTop: "1px solid #1a1a1a", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
        {prev ? (
          <Link to={`/work/${prev.id}`} style={{ textDecoration: "none", display: "block", padding: "32px 36px", background: "#0a0a0a", transition: "background 0.2s", borderRight: "1px solid #1a1a1a" }}
            onMouseEnter={e => e.currentTarget.style.background = "#0d0d0d"}
            onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}>
            <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>← Previous</div>
            <div style={{ fontFamily: D, fontSize: 22, fontWeight: 900, textTransform: "uppercase", color: prev.color }}>{prev.title}</div>
            <div style={{ fontFamily: B, fontSize: 12, color: "#555", marginTop: 4 }}>{prev.industry}</div>
          </Link>
        ) : <div />}

        {next ? (
          <Link to={`/work/${next.id}`} style={{ textDecoration: "none", display: "block", padding: "32px 36px", background: "#0a0a0a", transition: "background 0.2s", textAlign: "right" }}
            onMouseEnter={e => e.currentTarget.style.background = "#0d0d0d"}
            onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}>
            <div style={{ fontFamily: M, fontSize: 9, color: "#444", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Next →</div>
            <div style={{ fontFamily: D, fontSize: 22, fontWeight: 900, textTransform: "uppercase", color: next.color }}>{next.title}</div>
            <div style={{ fontFamily: B, fontSize: 12, color: "#555", marginTop: 4 }}>{next.industry}</div>
          </Link>
        ) : <div />}
      </div>
    </>
  );
}
