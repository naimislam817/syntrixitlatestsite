import { useEffect } from "react";
import { T, styles } from "../utils";
import { projects } from "../data/projects";
import Reveal from "../components/Reveal";
import WorkGrid from "../components/WorkGrid";

const { inner, tag, h2base, divider } = styles;

export default function WorkPage({ openModal }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const liveCount = projects.filter(p => p.status === "Live").length;
  const prodCount = projects.length - liveCount;

  return (
    <section style={{ background: T.darker, padding: "140px 32px 110px", minHeight: "100vh" }}>
      <div style={inner}>
        <Reveal>
          <span style={tag}>// Portfolio</span>
          <h2 style={{ ...h2base, fontSize: "clamp(42px,6vw,90px)" }}>
            REAL<br /><span style={{ color: T.cyan }}>SYSTEMS</span><br />SHIPPED.
          </h2>
          <div style={divider()} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 32, flexWrap: "wrap", marginBottom: 48 }}>
            <p style={{ fontFamily: T.B, fontSize: 16, color: "#777", maxWidth: 560, lineHeight: 1.85 }}>
              Full-stack booking platforms, e-commerce command centers, digital subscription marketplaces, and agency sites — custom-built with real admin workflows and live deployments.
            </p>
            <div style={{ display: "flex", gap: 2, background: "#141418", border: "1px solid #1e1e24" }}>
              {[
                { val: projects.length, label: "Projects", color: T.cyan },
                { val: liveCount,       label: "Live",     color: "#4ade80" },
                { val: prodCount,       label: "In Prod",  color: T.yellow },
              ].map((s, idx) => (
                <div key={idx} style={{ padding: "14px 22px", background: "#0b0b0d", textAlign: "center", minWidth: 86 }}>
                  <div style={{ fontFamily: T.D, fontSize: 28, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontFamily: T.M, fontSize: 8.5, color: "#666", letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <WorkGrid openModal={openModal} preview={false} />
      </div>
    </section>
  );
}
