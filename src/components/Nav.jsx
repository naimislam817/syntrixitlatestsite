import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useScrolled, T } from "../utils";

export default function Nav({ openModal }) {
  const scrolled  = useScrolled(60);
  const [mob, setMob] = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const isHome    = location.pathname === "/";

  const D = T.D, M = T.M;

  const scrollTo = (id) => {
    setMob(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const navLinks = [
    { label: "Services", id: "solutions" },
    { label: "Work",     id: "work",      href: "/work" },
    { label: "Process",  id: "process" },
    { label: "About",    id: "about" },
  ];

  return (
    <>
      <style>{`
        .nav-link { transition: color 0.2s; }
        .nav-link:hover { color: #00ffff !important; }
        .nav-link::after { content:''; display:block; height:2px; width:0; background:#00ffff; transition:width 0.25s; }
        .nav-link:hover::after { width:100%; }
      `}</style>

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "0 32px",
        background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
        borderBottom: scrolled ? `2px solid ${T.cyan}` : "2px solid transparent",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>

          {/* Logo */}
          <Link to="/" style={{ fontFamily: D, fontSize: 26, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", cursor: "pointer", textDecoration: "none" }}>
            SYNT<span style={{ color: T.cyan }}>RIX</span> IT
          </Link>

          {/* Desktop links */}
          <div className="desktop-nav" style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {navLinks.map(l => (
              l.href
                ? <Link key={l.label} to={l.href} className="nav-link"
                    style={{ fontFamily: M, fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "#f0f0ec", textTransform: "uppercase", cursor: "pointer" }}>
                    {l.label}
                  </Link>
                : <span key={l.label} className="nav-link" onClick={() => scrollTo(l.id)}
                    style={{ fontFamily: M, fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "#f0f0ec", textTransform: "uppercase", cursor: "pointer" }}>
                    {l.label}
                  </span>
            ))}
            <button onClick={openModal}
              style={{ fontFamily: D, fontWeight: 800, fontSize: 13, letterSpacing: 3, textTransform: "uppercase", padding: "11px 24px", background: T.cyan, color: "#000", border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s", animation: "pulse-c 2.5s infinite" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}>
              Free Consult →
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMob(!mob)}
            style={{ display: "none", background: "none", border: `1px solid #2a2a2a`, color: "#888", padding: "8px 12px", cursor: "pointer", fontFamily: D, fontSize: 20 }}
            className="mobile-toggle">
            {mob ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mob && (
        <div style={{ position: "fixed", inset: 0, background: "#080809", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36 }}>
          {navLinks.map(l => (
            l.href
              ? <Link key={l.label} to={l.href} onClick={() => setMob(false)}
                  style={{ fontFamily: D, fontSize: 36, fontWeight: 900, color: "#f0f0ec", textTransform: "uppercase", letterSpacing: 4 }}>
                  {l.label}
                </Link>
              : <span key={l.label} onClick={() => scrollTo(l.id)}
                  style={{ fontFamily: D, fontSize: 36, fontWeight: 900, color: "#f0f0ec", textTransform: "uppercase", letterSpacing: 4, cursor: "pointer" }}>
                  {l.label}
                </span>
          ))}
          <button onClick={() => { openModal(); setMob(false); }}
            style={{ fontFamily: D, fontWeight: 900, fontSize: 16, letterSpacing: 3, textTransform: "uppercase", padding: "16px 44px", background: T.cyan, color: "#000", border: "none", cursor: "pointer", marginTop: 12 }}>
            Book Free Consultation →
          </button>
        </div>
      )}
    </>
  );
}
