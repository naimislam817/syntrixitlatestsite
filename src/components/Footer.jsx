import { Link } from "react-router-dom";
import { T } from "../utils";

const D = T.D, M = T.M, B = T.B;

export default function Footer() {
  return (
    <footer style={{ background: "#050505", borderTop: "1px solid #0e0e0e", padding: "68px 32px 32px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60, marginBottom: 60 }}>

          <div>
            <div style={{ fontFamily: D, fontSize: 30, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>
              SYNT<span style={{ color: T.cyan }}>RIX</span> IT
            </div>
            <p style={{ fontFamily: B, fontSize: 14, color: "#555", lineHeight: 1.8, maxWidth: 280, marginBottom: 20 }}>
              Full-stack websites, apps and digital marketing for small businesses. Custom built, honestly priced.
            </p>
            <a href="https://www.syntrixit.com" target="_blank" rel="noreferrer"
              style={{ fontFamily: M, fontSize: 10, color: T.cyan, letterSpacing: 3, textTransform: "uppercase" }}>
              www.syntrixit.com
            </a>
          </div>

          <div>
            <h4 style={{ fontFamily: D, fontSize: 14, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: "#f0f0ec", marginBottom: 20 }}>Services</h4>
            {["Full-Stack Websites", "Mobile & Web Apps", "Facebook Page Setup", "Ad Campaign Management", "SEO Optimization", "Branding & Growth"].map(l => (
              <div key={l} style={{ fontFamily: B, fontSize: 13, color: "#555", marginBottom: 10, cursor: "default", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = T.cyan}
                onMouseLeave={e => e.currentTarget.style.color = "#555"}>
                {l}
              </div>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: D, fontSize: 14, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: "#f0f0ec", marginBottom: 20 }}>Contact</h4>
            {[
              { l: "Email",     v: "contact@syntrixit.com", href: "mailto:contact@syntrixit.com" },
              { l: "WhatsApp",  v: "+880 1305 784 441",     href: "https://wa.me/8801305784441" },
              { l: "Website",   v: "www.syntrixit.com",     href: "https://www.syntrixit.com" },
              { l: "Available", v: "Remote · Worldwide",    href: null },
            ].map(c => (
              <div key={c.l} style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: M, fontSize: 8, color: "#2a2a2a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 }}>{c.l}</div>
                {c.href
                  ? <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      style={{ fontFamily: B, fontSize: 13, color: "#555", transition: "color 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.color = T.cyan}
                      onMouseLeave={e => e.currentTarget.style.color = "#555"}>
                      {c.v}
                    </a>
                  : <div style={{ fontFamily: B, fontSize: 13, color: "#555" }}>{c.v}</div>
                }
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid #0e0e0e", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div style={{ fontFamily: M, fontSize: 9, color: "#2a2a2a", letterSpacing: 2 }}>© 2025 SYNTRIX IT — ALL RIGHTS RESERVED</div>
          <div style={{ fontFamily: M, fontSize: 9, color: "#2a2a2a", letterSpacing: 2 }}>BUILT BY SYNTRIX IT · syntrixit.com</div>
        </div>
      </div>
    </footer>
  );
}
