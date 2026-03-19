import { useEffect } from "react";
import { T, styles } from "../utils";
import Reveal from "../components/Reveal";
import WorkGrid from "../components/WorkGrid";

const { inner, tag, h2base, divider } = styles;

export default function WorkPage({ openModal }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <section style={{ background: T.darker, padding: "140px 32px 110px", minHeight: "100vh" }}>
      <div style={inner}>
        <Reveal>
          <span style={tag}>// Portfolio</span>
          <h2 style={{ ...h2base, fontSize: "clamp(42px,6vw,90px)" }}>
            ALL<br /><span style={{ color: T.cyan }}>PROJECTS</span><br />BUILT.
          </h2>
          <div style={divider()} />
          <p style={{ fontFamily: T.B, fontSize: 16, color: "#666", maxWidth: 560, lineHeight: 1.85, marginBottom: 56 }}>
            A complete look at what I've built — full-stack websites, digital marketplaces, and hospitality platforms. Each project is custom-built from scratch.
          </p>
        </Reveal>
        <WorkGrid openModal={openModal} preview={false} />
      </div>
    </section>
  );
}
