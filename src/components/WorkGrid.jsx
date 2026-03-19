import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import Reveal from "./Reveal";
import { T } from "../utils";

const D = T.D, M = T.M, B = T.B;

// preview=true shows only 3 cards + "View All" button (for Home page)
export default function WorkGrid({ openModal, preview = false }) {
  const list = preview ? projects.slice(0, 3) : projects;

  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 2, marginBottom: 40 }}>
        {list.map((w, i) => (
          <Reveal key={w.id} delay={i * 0.07}>
            <Link to={`/work/${w.id}`} style={{ textDecoration: "none", display: "block" }}>
              <div
                className="project-card"
                style={{
                  background: "#0d0d0d", border: "1px solid #1a1a1a",
                  borderTop: `3px solid ${w.color}`,
                  cursor: "pointer", transition: "transform 0.25s",
                  position: "relative", overflow: "hidden",
                  height: "100%",
                }}
              >
                {/* Screenshot */}
                <div style={{ width: "100%", height: 200, overflow: "hidden", background: "#111", position: "relative" }}>
                  {w.screenshot ? (
                    <img
                      className="card-img"
                      src={w.screenshot}
                      alt={w.imgAlt}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "brightness(0.82)", transition: "filter 0.35s, transform 0.4s" }}
                    />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10, background: "#0a0a0a", border: "1px dashed #1e1e1e" }}>
                      <div style={{ fontFamily: D, fontSize: 56, fontWeight: 900, color: "#1a1a1a" }}>+</div>
                      <div style={{ fontFamily: M, fontSize: 9, color: "#333", letterSpacing: 3, textTransform: "uppercase" }}>Your project</div>
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="card-overlay" style={{ position: "absolute", inset: 0, background: `${w.color}33`, opacity: 0, transition: "opacity 0.3s", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: D, fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: 3, textTransform: "uppercase", background: "rgba(0,0,0,0.6)", padding: "8px 18px" }}>
                      View Case Study →
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: "24px 24px 22px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div style={{ fontFamily: M, fontSize: 9, color: w.color, letterSpacing: 3, textTransform: "uppercase" }}>{w.tag}</div>
                    <div style={{ fontFamily: M, fontSize: 10, color: "#2a2a2a" }}>{w.num}</div>
                  </div>
                  <h3 style={{ fontFamily: D, fontSize: 26, fontWeight: 900, textTransform: "uppercase", color: "#f0f0ec", marginBottom: 4, letterSpacing: 1 }}>{w.title}</h3>
                  <div style={{ fontFamily: B, fontSize: 11, color: "#555", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>{w.industry}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
                    {w.tech.slice(0, 4).map((t, j) => (
                      <span key={j} style={{ fontFamily: M, fontSize: 8, padding: "3px 8px", border: `1px solid ${w.color}33`, color: w.color, letterSpacing: 1 }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: M, fontSize: 9, color: w.color, letterSpacing: 2, textTransform: "uppercase" }}>View Case Study →</span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* CTA row */}
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        {preview && (
          <Link to="/work"
            style={{ fontFamily: D, fontWeight: 800, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", padding: "14px 40px", background: T.cyan, color: "#000", textDecoration: "none", transition: "opacity 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
            View All Projects →
          </Link>
        )}
        <span style={{ fontFamily: B, fontSize: 14, color: "#555" }}>Want to build something similar?</span>
        <button onClick={openModal}
          style={{ fontFamily: D, fontWeight: 800, fontSize: 14, letterSpacing: 3, textTransform: "uppercase", padding: "14px 40px", background: "transparent", color: T.cyan, border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}>
          Start a Project →
        </button>
      </div>
    </>
  );
}
