import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { T, styles } from "../utils";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import MarqueeBar from "../components/MarqueeBar";
import WorkGrid from "../components/WorkGrid";

const { inner, sec, tag, h2base, divider } = styles;
const D = T.D, M = T.M, B = T.B;

const painPoints = [
  { icon: "😤", title: "No Online Presence",       desc: "Customers search for you and find nothing — so they go to your competitor instead." },
  { icon: "🛒", title: "Manual & Slow",             desc: "Taking orders by phone, managing stock in a notebook, missing sales while you're offline." },
  { icon: "📱", title: "Outdated Site",             desc: "A site that breaks on mobile or loads slowly sends visitors straight to the back button." },
  { icon: "🤷", title: "Don't Know Where to Start", desc: "Too many options, confusing tech, unclear costs — hard to know who to actually trust." },
  { icon: "💸", title: "Wasted Money Before",       desc: "Paid someone for a generic template that doesn't work for your specific business." },
  { icon: "🔌", title: "Nothing Connects",          desc: "Payments, inventory, bookings — separate tools that don't talk to each other." },
];

const solutions = [
  { num: "01", title: "Full-Stack Websites",              desc: "Custom-built sites from scratch — e-commerce, company platforms, restaurant and shop sites. No templates." },
  { num: "02", title: "Mobile & Web Apps",                desc: "Full-stack apps for iOS, Android and web — booking systems, dashboards, marketplaces, custom tools." },
  { num: "03", title: "Facebook Page Setup & Optimization", desc: "Complete Facebook business presence — media setup, page optimization, brand-consistent content." },
  { num: "04", title: "Ad Campaign Management",           desc: "Facebook ad campaigns built and managed for your goals — reach, leads, bookings or sales." },
  { num: "05", title: "SEO Optimization",                 desc: "On-page and technical SEO so your website and Facebook page show up when customers search." },
  { num: "06", title: "Branding & Growth Strategy",       desc: "Visual consistency across your website, social and ads — plus honest advice on growing your business online." },
];

const steps = [
  { step: "01", title: "Free Consultation", desc: "We talk through your business, what you need, and what would actually help. No jargon, no pressure." },
  { step: "02", title: "Clear Proposal",    desc: "You get a straightforward breakdown of what I'll build, how long it'll take, and what it'll cost." },
  { step: "03", title: "Design & Build",    desc: "I design and develop your project, sharing progress so there are no surprises." },
  { step: "04", title: "Review & Launch",   desc: "You review everything, we make tweaks, then go live when you're happy." },
  { step: "05", title: "Support After Launch", desc: "I don't disappear. Available for updates, fixes, and questions after your site goes live." },
];

const stats = [
  { value: 5,   suffix: "",  label: "Projects Built" },
  { value: 100, suffix: "%", label: "Satisfaction" },
  { value: 2,   suffix: "+", label: "Years Building" },
  { value: 5,   suffix: "★", label: "Avg Rating" },
];

export default function Home({ openModal }) {
  const location = useLocation();

  // Handle scroll-to after navigating back from another page
  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => {
        document.getElementById(location.state.scrollTo)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section id="hero" style={{ minHeight: "100vh", background: T.dark, display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 32px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(0,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,255,0.03) 1px,transparent 1px)`, backgroundSize: "56px 56px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 100, right: "7%",  width: 160, height: 160, border: "2px solid rgba(0,255,255,0.1)", animation: "float 7s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "22%", width: 60, height: 60, background: T.yellow, opacity: 0.9 }} />
        <div style={{ position: "absolute", top: "38%", right: "29%",  width: 28, height: 28, background: T.red }} />

        <div style={{ ...inner, position: "relative", zIndex: 1 }}>
          <Reveal>
            <div style={{ fontFamily: M, fontSize: 11, fontWeight: 700, letterSpacing: 4, color: T.cyan, textTransform: "uppercase", marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 8, height: 8, background: T.cyan, display: "inline-block", animation: "blink 1s step-end infinite" }} />
              Full-Stack Web Development · Available Worldwide · www.syntrixit.com
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 style={{ fontFamily: D, fontSize: "clamp(58px,9vw,144px)", fontWeight: 900, lineHeight: 0.88, letterSpacing: -1, textTransform: "uppercase", color: "#f0f0ec", marginBottom: 28 }}>
              YOUR<br />
              <span style={{ WebkitTextStroke: `2px ${T.cyan}`, WebkitTextFillColor: "transparent" }}>WEBSITE</span><br />
              BUILT RIGHT.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p style={{ fontFamily: B, fontSize: 17, fontWeight: 300, color: "#888", maxWidth: 480, lineHeight: 1.8, marginBottom: 44 }}>
              I build full-stack websites and apps, and manage digital presence for restaurants, shops, and small businesses. Clean code, honest pricing, no templates.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 68 }}>
              <button onClick={openModal}
                style={{ fontFamily: D, fontWeight: 900, fontSize: 16, letterSpacing: 3, textTransform: "uppercase", padding: "17px 44px", background: T.cyan, color: "#000", border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
                onMouseLeave={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}>
                Book Free Consultation →
              </button>
              <button onClick={() => scrollTo("work")}
                style={{ fontFamily: D, fontWeight: 700, fontSize: 16, letterSpacing: 3, textTransform: "uppercase", padding: "17px 44px", background: "transparent", color: T.cyan, border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}>
                See My Work ↓
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, maxWidth: 680, background: "#1a1a1a" }}>
              {stats.map((s, i) => (
                <div key={i} style={{ background: T.dark, padding: "20px 16px" }}>
                  <div style={{ fontFamily: D, fontSize: 38, fontWeight: 900, color: T.cyan, lineHeight: 1 }}><Counter target={s.value} suffix={s.suffix} /></div>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#444", textTransform: "uppercase", letterSpacing: 2, marginTop: 6 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <MarqueeBar />

      {/* ── PROBLEMS ─────────────────────────────────────────────────────── */}
      <section id="problems" style={sec(T.darker)}>
        <div style={inner}>
          <Reveal>
            <span style={tag}>// Sound Familiar?</span>
            <h2 style={{ ...h2base, fontSize: "clamp(42px,6vw,88px)" }}>WHAT'S<br /><span style={{ color: T.red }}>HOLDING</span><br />YOU BACK.</h2>
            <div style={divider(T.red)} />
          </Reveal>
          <div className="pain-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>
            {painPoints.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="pain-card" style={{ background: "#111", border: "1px solid #1e1e1e", borderLeft: `3px solid ${T.red}`, padding: "30px 24px", transition: "transform 0.25s, border-color 0.25s", height: "100%" }}>
                  <div style={{ fontSize: 30, marginBottom: 14 }}>{p.icon}</div>
                  <h3 style={{ fontFamily: D, fontSize: 22, fontWeight: 800, textTransform: "uppercase", marginBottom: 10, color: "#f0f0ec" }}>{p.title}</h3>
                  <p style={{ fontFamily: B, fontSize: 14, color: "#666", lineHeight: 1.75 }}>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ────────────────────────────────────────────────────── */}
      <section id="solutions" style={sec()}>
        <div style={inner}>
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "start" }}>
            <Reveal>
              <div style={{ position: "sticky", top: 100 }}>
                <span style={tag}>// Services</span>
                <h2 style={{ ...h2base, fontSize: "clamp(32px,4vw,58px)" }}>WHAT<br />I BUILD<br /><span style={{ color: T.cyan }}>FOR YOU.</span></h2>
                <div style={divider()} />
                <p style={{ fontFamily: B, fontSize: 15, color: "#666", lineHeight: 1.8, marginBottom: 28 }}>
                  Every project is built from scratch — no page builders, no bloated templates. Clean, custom code that fits your business.
                </p>
                <button onClick={openModal}
                  style={{ fontFamily: D, fontWeight: 800, fontSize: 13, letterSpacing: 3, textTransform: "uppercase", padding: "13px 26px", background: T.cyan, color: "#000", border: `2px solid ${T.cyan}`, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
                  onMouseLeave={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}>
                  Get a Quote →
                </button>
              </div>
            </Reveal>
            <div>
              {solutions.map((s, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="sol-card" style={{ display: "grid", gridTemplateColumns: "52px 1fr", gap: 18, padding: "26px 22px", border: "1px solid #1a1a1a", borderLeft: `4px solid ${T.cyan}`, background: "#0d0d0d", marginBottom: 2, transition: "background 0.2s, border-left-color 0.2s" }}>
                    <div style={{ fontFamily: D, fontSize: 48, fontWeight: 900, color: "#1c1c1c", lineHeight: 1 }}>{s.num}</div>
                    <div>
                      <h3 style={{ fontFamily: D, fontSize: 24, fontWeight: 800, textTransform: "uppercase", color: "#f0f0ec", marginBottom: 7 }}>{s.title}</h3>
                      <p style={{ fontFamily: B, fontSize: 14, color: "#666", lineHeight: 1.7 }}>{s.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WORK PREVIEW ─────────────────────────────────────────────────── */}
      <section id="work" style={sec(T.darker)}>
        <div style={inner}>
          <Reveal>
            <span style={tag}>// My Work</span>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap", marginBottom: 42 }}>
              <div>
                <h2 style={{ ...h2base, fontSize: "clamp(42px,6vw,90px)", marginBottom: 16 }}>
                  PROJECTS<br /><span style={{ color: T.cyan }}>I'VE</span><br />BUILT.
                </h2>
                <div style={{ ...divider(), marginBottom: 0 }} />
              </div>
              <p style={{ fontFamily: B, fontSize: 15, color: "#777", maxWidth: 420, lineHeight: 1.8 }}>
                Live production systems and ongoing builds across hospitality, e-commerce, digital subscriptions, and events — each custom-engineered with its own admin workflows.
              </p>
            </div>
          </Reveal>
          <WorkGrid openModal={openModal} preview />
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────────── */}
      <section id="process" style={sec()}>
        <div style={inner}>
          <Reveal>
            <span style={tag}>// How It Works</span>
            <h2 style={{ ...h2base, fontSize: "clamp(40px,5.5vw,86px)" }}>SIMPLE.<br /><span style={{ color: T.yellow }}>CLEAR.</span><br />NO SURPRISES.</h2>
            <div style={divider(T.yellow)} />
          </Reveal>
          <div style={{ maxWidth: 740 }}>
            {steps.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ display: "flex", gap: 28, padding: "30px 0", borderBottom: "1px solid #131313", alignItems: "flex-start" }}>
                  <div style={{ fontFamily: M, fontSize: 10, fontWeight: 700, color: T.cyan, letterSpacing: 3, minWidth: 52, paddingTop: 3 }}>STEP {s.step}</div>
                  <div>
                    <h3 style={{ fontFamily: D, fontSize: 26, fontWeight: 800, textTransform: "uppercase", color: "#f0f0ec", marginBottom: 8 }}>{s.title}</h3>
                    <p style={{ fontFamily: B, fontSize: 14, color: "#666", lineHeight: 1.75 }}>{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" style={sec(T.darker)}>
        <div style={inner}>
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <Reveal>
              <span style={tag}>// About</span>
              <h2 style={{ ...h2base, fontSize: "clamp(32px,4.5vw,64px)" }}>
                PASSIONATE<br /><span style={{ color: T.cyan }}>DEVELOPER.</span><br />REAL WORK.
              </h2>
              <div style={divider()} />
              <p style={{ fontFamily: B, fontSize: 16, color: "#888", lineHeight: 1.9, marginBottom: 18 }}>
                I'm a self-taught full-stack developer who builds websites, mobile apps, and web apps — and handles digital presence for small businesses. Started Syntrix IT to give restaurants, resorts, and startups quality tech without the typical agency overhead.
              </p>
              <p style={{ fontFamily: B, fontSize: 16, color: "#888", lineHeight: 1.9, marginBottom: 18 }}>
                I've worked with Hotel Sukhtara, Link My Ride, Hamid Foods, Connecting Dots, and agency event platforms — delivering full-stack booking engines, e-commerce command centers, and digital storefronts built with care.
              </p>
              <p style={{ fontFamily: B, fontSize: 15, color: "#555", lineHeight: 1.8, fontStyle: "italic" }}>
                Building my portfolio one project at a time — and taking each one seriously.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div style={{ position: "relative", height: 400 }}>
                <div style={{ position: "absolute", top: 0, right: 0, width: "62%", height: "50%", background: "#0d0d0d", border: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontFamily: D, fontSize: 56, fontWeight: 900, color: T.cyan, lineHeight: 1 }}>5</div>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#555", letterSpacing: 3, textTransform: "uppercase" }}>Projects Built</div>
                </div>
                <div style={{ position: "absolute", bottom: 0, left: 0, width: "54%", height: "43%", background: T.yellow, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontFamily: D, fontSize: 44, fontWeight: 900, color: "#000", lineHeight: 1 }}>100%</div>
                  <div style={{ fontFamily: M, fontSize: 9, color: "#000", opacity: 0.5, letterSpacing: 3, textTransform: "uppercase" }}>Satisfied</div>
                </div>
                <div style={{ position: "absolute", bottom: "8%", right: "5%",  width: 52, height: 52, border: `3px solid ${T.cyan}` }} />
                <div style={{ position: "absolute", top: "52%", left: "55%",    width: 3, height: 72, background: T.cyan }} />
                <div style={{ position: "absolute", top: "46%", left: "2%",     width: 24, height: 24, background: T.red }} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section id="contact" style={{ background: T.cyan, padding: "110px 32px", textAlign: "center" }}>
        <Reveal>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ fontFamily: M, fontSize: 10, fontWeight: 700, letterSpacing: 4, color: "#000", opacity: 0.4, textTransform: "uppercase", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <span style={{ width: 7, height: 7, background: "#000", display: "inline-block", animation: "blink 1s step-end infinite" }} />
              Free · No Obligation · Reply within 24 hrs
            </div>
            <h2 style={{ fontFamily: D, fontSize: "clamp(42px,7vw,100px)", fontWeight: 900, textTransform: "uppercase", color: "#000", lineHeight: 0.88, marginBottom: 26 }}>
              READY TO<br />BUILD YOUR<br />WEBSITE?
            </h2>
            <p style={{ fontFamily: B, fontSize: 17, color: "#0a0a0a", opacity: 0.55, maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.7 }}>
              Tell me about your project. I'll come back with honest ideas, a clear timeline, and a fair price.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={openModal}
                style={{ fontFamily: D, fontWeight: 900, fontSize: 17, letterSpacing: 3, textTransform: "uppercase", padding: "18px 52px", background: "#000", color: T.cyan, border: "3px solid #000", cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                onMouseLeave={e => e.currentTarget.style.color = T.cyan}>
                Book Free Consultation →
              </button>
              <a href="https://wa.me/8801305784441" target="_blank" rel="noreferrer"
                style={{ fontFamily: D, fontWeight: 700, fontSize: 15, letterSpacing: 3, textTransform: "uppercase", padding: "18px 34px", background: "#25d366", color: "#000", border: "3px solid #25d366", cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = "#25d366"; e.currentTarget.style.borderColor = "#25d366"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#25d366"; e.currentTarget.style.color = "#000"; e.currentTarget.style.borderColor = "#25d366"; }}>
                💬 WhatsApp
              </a>
              <a href="mailto:contact@syntrixit.com"
                style={{ fontFamily: D, fontWeight: 700, fontSize: 15, letterSpacing: 3, textTransform: "uppercase", padding: "18px 34px", background: "transparent", color: "#000", border: "3px solid #000", cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#000"; e.currentTarget.style.color = T.cyan; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#000"; }}>
                contact@syntrixit.com
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
