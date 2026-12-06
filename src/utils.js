import { useState, useEffect, useRef } from "react";

// ── useInView ─────────────────────────────────────────────────────────────────
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setInView(true); obs.disconnect(); }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── useScrolled ───────────────────────────────────────────────────────────────
export function useScrolled(offset = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > offset);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, [offset]);
  return scrolled;
}

// ── Style tokens ──────────────────────────────────────────────────────────────
export const T = {
  D: "'Barlow Condensed', sans-serif",
  M: "'Space Mono', monospace",
  B: "'Barlow', sans-serif",
  cyan:   "#00ffff",
  yellow: "#f5e642",
  red:    "#ff6b6b",
  dark:   "#0a0a0a",
  darker: "#050505",
};

export const styles = {
  inner:   { maxWidth: 1240, margin: "0 auto" },
  sec:     (bg = T.dark) => ({ background: bg, padding: "110px 32px" }),
  tag:     { fontFamily: T.M, fontSize: 11, fontWeight: 700, letterSpacing: 4, color: T.cyan, textTransform: "uppercase", display: "block", marginBottom: 16 },
  h2base:  { fontFamily: T.D, fontWeight: 900, textTransform: "uppercase", lineHeight: 0.92, marginBottom: 20 },
  divider: (color = T.cyan) => ({ width: 64, height: 4, background: color, marginBottom: 56 }),
};

// ── Global CSS string ─────────────────────────────────────────────────────────
export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #0a0a0a; color: #f0f0ec; font-family: 'Barlow', sans-serif; overflow-x: hidden; }
  ::selection { background: #00ffff; color: #000; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #0a0a0a; }
  ::-webkit-scrollbar-thumb { background: #00ffff; }
  a { color: inherit; text-decoration: none; }
  @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
  @keyframes pulse-c  { 0%,100%{box-shadow:0 0 0 0 rgba(0,255,255,0.3)} 50%{box-shadow:0 0 0 10px rgba(0,255,255,0)} }
  @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
  @keyframes slideUp  { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes marqueeF { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  textarea, input { font-family: 'Barlow', sans-serif; }
  .pain-card:hover   { transform: translateY(-4px); border-color: #ff6b6b !important; }
  .sol-card:hover    { background: #111 !important; border-left-color: #f5e642 !important; }
  .project-card:hover { transform: translateY(-5px) !important; box-shadow: 0 20px 44px rgba(0,0,0,0.6) !important; border-color: #2e2e38 !important; }
  .project-card:hover .card-img { transform: scale(1.03); filter: brightness(1) !important; }
  .project-card:hover .card-overlay { opacity: 1 !important; }
  @media(max-width:960px) {
    .work-three-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  }
  @media(max-width:900px) {
    .desktop-nav { display: none !important; }
    .mobile-toggle { display: block !important; }
  }
  @media(max-width:768px) {
    .two-col   { grid-template-columns: 1fr !important; gap: 40px !important; }
    .stat-grid { grid-template-columns: 1fr 1fr !important; }
    .pain-grid { grid-template-columns: 1fr 1fr !important; }
    .cs-grid   { grid-template-columns: 1fr !important; }
    .work-featured-grid, .work-three-grid { grid-template-columns: 1fr !important; }
  }
  @media(max-width:540px) {
    .pain-grid { grid-template-columns: 1fr !important; }
    .footer-grid { grid-template-columns: 1fr !important; }
  }
`;
