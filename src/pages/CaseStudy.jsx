import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import { T, styles } from "../utils";
import Reveal from "../components/Reveal";
import BrowserPreview from "../components/BrowserPreview";

const { inner } = styles;
const D = T.D, M = T.M, B = T.B;

export default function CaseStudy({ openModal }) {
  const { id }   = useParams();
  const project  = projects.find(p => p.id === id);
  const idx      = projects.findIndex(p => p.id === id);
  const prev     = idx > 0 ? projects[idx - 1] : null;
  const next     = idx < projects.length - 1 ? projects[idx + 1] : null;

  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveMediaIdx(0);
    setFailedSrcs({});
  }, [id]);

  if (!project) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
      <div style={{ fontFamily: D, fontSize: 48, fontWeight: 900, color: "#333" }}>404</div>
      <p style={{ fontFamily: B, color: "#666" }}>Project not found.</p>
      <Link to="/work" style={{ color: T.cyan, fontFamily: M, fontSize: 11, letterSpacing: 3, textTransform: "uppercase" }}>← Back to Work</Link>
    </div>
  );

  const w = project;
  const isLive = w.status === "Live";
  const statusColor = isLive ? "#4ade80" : "#f5e642";
  const gallery = w.gallery && w.gallery.length > 0 ? w.gallery : null;
  const currentGalleryItem = gallery ? gallery[activeMediaIdx] || gallery[0] : null;
  const activeScreenshot = currentGalleryItem ? currentGalleryItem.src : w.screenshot;
  const previewProject = { ...w, screenshot: activeScreenshot };

  return (
    <>
      {/* ── HERO HEADER + REALISTIC BROWSER SHOWCASE ─────────────────────── */}
      <section style={{ background: T.dark, padding: "110px 32px 40px", position: "relative" }}>
        <div style={inner}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
            <Link
              to="/work"
              style={{ fontFamily: M, fontSize: 10, color: "#777", letterSpacing: 3, textTransform: "uppercase", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = T.cyan}
              onMouseLeave={e => e.currentTarget.style.color = "#777"}
            >
              ← All Projects
            </Link>
            <span style={{ color: "#333", fontFamily: M, fontSize: 10 }}>/</span>
            <span style={{ fontFamily: M, fontSize: 10, color: w.color, letterSpacing: 3, textTransform: "uppercase" }}>{w.title}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap", marginBottom: 36 }}>
            <div>
              <div style={{ fontFamily: M, fontSize: 10, color: w.color, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>
                {w.tag}
              </div>
              <h1 style={{ fontFamily: D, fontSize: "clamp(44px,6vw,92px)", fontWeight: 900, textTransform: "uppercase", color: "#f4f4f5", lineHeight: 0.9, letterSpacing: -1, marginBottom: 14 }}>
                {w.title}
              </h1>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontFamily: B, fontSize: 14, color: "#777", letterSpacing: 1.5, textTransform: "uppercase" }}>{w.industry}</span>
                <span style={{ color: "#333" }}>•</span>
                <span style={{ fontFamily: M, fontSize: 10, color: statusColor, letterSpacing: 2, textTransform: "uppercase" }}>
                  ● {w.status}
                </span>
                <span style={{ color: "#333" }}>•</span>
                <span style={{ fontFamily: M, fontSize: 10, color: "#888", letterSpacing: 2, textTransform: "uppercase" }}>
                  Delivery: {w.delivery}
                </span>
              </div>
            </div>

            {w.url && (
              <a
                href={w.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontFamily: D,
                  fontWeight: 900,
                  fontSize: 15,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  padding: "14px 32px",
                  background: w.color,
                  color: "#000",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                ↗ Visit Live Site
              </a>
            )}
          </div>

          {/* Interactive Browser Showcase */}
          <div style={{ border: "1px solid #1e1e24", borderTop: `3px solid ${w.color}`, borderRadius: 3, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.65)" }}>
            <BrowserPreview project={previewProject} height="clamp(280px, 50vh, 520px)" showOverlay={false} />
          </div>

          {/* Interactive Gallery Switcher (when project has gallery items) */}
          {gallery && (
            <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {gallery.map((item, gIdx) => {
                const isActive = gIdx === activeMediaIdx;
                const isMissing = failedSrcs[item.src];
                return (
                  <button
                    key={item.src}
                    onClick={() => setActiveMediaIdx(gIdx)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 14px",
                      background: isActive ? "#15151a" : "#0c0c0e",
                      border: `1px solid ${isActive ? w.color : "#1e1e24"}`,
                      color: isActive ? w.color : "#888",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {!isMissing && (
                      <img
                        src={item.src}
                        alt={item.label}
                        onError={() => setFailedSrcs(prevState => ({ ...prevState, [item.src]: true }))}
                        style={{ width: 28, height: 20, objectFit: "cover", borderRadius: 2, border: "1px solid #27272a" }}
                      />
                    )}
                    <span style={{ fontFamily: M, fontSize: 9.5, letterSpacing: 1.2, textTransform: "uppercase" }}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── BODY ─────────────────────────────────────────────────────────── */}
      <section style={{ background: T.dark, padding: "48px 32px 110px" }}>
        <div style={{ ...inner }}>

          {/* ── Meta bar ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 1, marginBottom: 64, background: "#1a1a1f", borderTop: `3px solid ${w.color}` }}>
            {[
              { label: "Client",   val: w.client },
              { label: "Status",   val: w.status, accent: statusColor },
              { label: "Delivery", val: w.delivery },
              { label: "Live URL", val: w.domain || "Visit Site", href: w.url },
            ].map((item, i) => (
              <div key={i} style={{ padding: "20px 22px", background: "#0d0d0f" }}>
                <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>{item.label}</div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontFamily: D, fontSize: 18, fontWeight: 800, color: w.color, textTransform: "uppercase", letterSpacing: 0.8, textDecoration: "none", wordBreak: "break-word" }}
                  >
                    ↗ {item.val}
                  </a>
                ) : (
                  <div style={{ fontFamily: D, fontSize: 18, fontWeight: 800, color: item.accent || "#f0f0ec", textTransform: "uppercase", letterSpacing: 0.8 }}>
                    {item.val}
                  </div>
                )}
              </div>
            ))}
            <div style={{ padding: "20px 22px", background: "#0d0d0f" }}>
              <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Tech Stack</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {w.tech.map((t, j) => (
                  <span key={j} style={{ fontFamily: M, fontSize: 8.5, padding: "3px 8px", border: `1px solid ${w.color}44`, color: w.color, letterSpacing: 1 }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── 2-col layout ── */}
          <div className="cs-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, marginBottom: 80 }}>
            {/* Left */}
            <div>
              <Reveal>
                <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>Overview</div>
                <p style={{ fontFamily: B, fontSize: 16, color: "#b4b4bc", lineHeight: 1.95, marginBottom: 44 }}>{w.summary}</p>

                <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>The Challenge</div>
                <p style={{ fontFamily: B, fontSize: 15, color: "#8e8e98", lineHeight: 1.9, marginBottom: 44 }}>{w.challenge}</p>

                <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>The Solution</div>
                <p style={{ fontFamily: B, fontSize: 15, color: "#8e8e98", lineHeight: 1.9 }}>{w.solution}</p>
              </Reveal>
            </div>

            {/* Right */}
            <div>
              <Reveal delay={0.1}>
                {/* Deliverables */}
                <div style={{ marginBottom: 40 }}>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 18 }}>Key Capabilities Built</div>
                  {w.what.map((item, j) => (
                    <div key={j} style={{ display: "flex", gap: 14, marginBottom: 14, alignItems: "flex-start" }}>
                      <div style={{ width: 6, height: 6, background: w.color, flexShrink: 0, marginTop: 8 }} />
                      <span style={{ fontFamily: B, fontSize: 15, color: "#a1a1aa", lineHeight: 1.7 }}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Outcome */}
                <div style={{ borderLeft: `4px solid ${w.color}`, padding: "22px 24px", background: "#0d0d0f", marginBottom: 28 }}>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 10 }}>Outcome</div>
                  <p style={{ fontFamily: B, fontSize: 16, color: "#e4e4e7", lineHeight: 1.85, fontStyle: "italic" }}>"{w.result}"</p>
                </div>

                {/* Facebook / Meta Pixel services */}
                {w.facebook && (
                  <div style={{ background: "#080b14", borderLeft: "3px solid #1877f2", padding: "22px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                      <div style={{ width: 22, height: 22, background: "#1877f2", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ color: "#fff", fontSize: 12, fontWeight: 700, fontFamily: D }}>f</span>
                      </div>
                      <span style={{ fontFamily: M, fontSize: 9, color: "#60a5fa", letterSpacing: 3, textTransform: "uppercase" }}>Meta & Growth Integration</span>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {["Meta Pixel Tracking", "Page Optimization", "Ad Campaigns", "SEO", "Conversion Flows"].map((fb, fi) => (
                        <span key={fi} style={{ fontFamily: M, fontSize: 9, padding: "4px 10px", border: "1px solid #1877f233", color: "#60a5fa", letterSpacing: 1, background: "#08101e" }}>{fb}</span>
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
                <a
                  href={w.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: D, fontWeight: 900, fontSize: 16, letterSpacing: 3, textTransform: "uppercase", padding: "16px 44px", background: w.color, color: "#000", textDecoration: "none", transition: "opacity 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  ↗ Visit Live Site
                </a>
              )}
              <button
                onClick={openModal}
                style={{ fontFamily: D, fontWeight: 800, fontSize: 15, letterSpacing: 3, textTransform: "uppercase", padding: "15px 40px", background: "transparent", color: T.cyan, border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}
              >
                Build Something Similar →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PREV / NEXT ──────────────────────────────────────────────────── */}
      <div style={{ background: T.darker, borderTop: "1px solid #1a1a1a", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
        {prev ? (
          <Link
            to={`/work/${prev.id}`}
            style={{ textDecoration: "none", display: "block", padding: "32px 36px", background: "#0a0a0a", transition: "background 0.2s", borderRight: "1px solid #1a1a1a" }}
            onMouseEnter={e => e.currentTarget.style.background = "#0d0d0d"}
            onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}
          >
            <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>← Previous</div>
            <div style={{ fontFamily: D, fontSize: 22, fontWeight: 900, textTransform: "uppercase", color: prev.color }}>{prev.title}</div>
            <div style={{ fontFamily: B, fontSize: 12, color: "#666", marginTop: 4 }}>{prev.industry}</div>
          </Link>
        ) : <div />}

        {next ? (
          <Link
            to={`/work/${next.id}`}
            style={{ textDecoration: "none", display: "block", padding: "32px 36px", background: "#0a0a0a", transition: "background 0.2s", textAlign: "right" }}
            onMouseEnter={e => e.currentTarget.style.background = "#0d0d0d"}
            onMouseLeave={e => e.currentTarget.style.background = "#0a0a0a"}
          >
            <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Next →</div>
            <div style={{ fontFamily: D, fontSize: 22, fontWeight: 900, textTransform: "uppercase", color: next.color }}>{next.title}</div>
            <div style={{ fontFamily: B, fontSize: 12, color: "#666", marginTop: 4 }}>{next.industry}</div>
          </Link>
        ) : <div />}
      </div>
    </>
  );
}
