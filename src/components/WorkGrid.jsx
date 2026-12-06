import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import Reveal from "./Reveal";
import BrowserPreview from "./BrowserPreview";
import { T } from "../utils";

const D = T.D, M = T.M, B = T.B;

const CATEGORIES = ["All", "Hospitality", "E-Commerce", "Digital Products", "Events"];

function ProjectCard({ project: w, index, featured = false }) {
  const navigate = useNavigate();
  const isLive = w.status === "Live";

  return (
    <Reveal delay={index * 0.06} style={{ height: "100%" }}>
      <article
        className="project-card"
        onClick={() => navigate(`/work/${w.id}`)}
        style={{
          background: "#0d0d0f",
          border: "1px solid #1b1b20",
          borderTop: `3px solid ${w.color}`,
          cursor: "pointer",
          transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
          position: "relative",
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: 2,
        }}
      >
        <BrowserPreview project={w} height={featured ? 260 : 210} />

        {/* Card body */}
        <div
          style={{
            padding: featured ? "26px 26px 24px" : "22px 22px 20px",
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          {/* Meta row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
            <div style={{ fontFamily: M, fontSize: 9, color: w.color, letterSpacing: 2.5, textTransform: "uppercase" }}>
              {w.tag}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  fontFamily: M,
                  fontSize: 9,
                  color: isLive ? "#a1a1aa" : "#f5e642",
                  background: "#141418",
                  border: "1px solid #222228",
                  padding: "3px 8px",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                {isLive ? `⚡ ${w.delivery}` : "🛠 In Production"}
              </span>
              <span style={{ fontFamily: M, fontSize: 10, color: "#32323a" }}>{w.num}</span>
            </div>
          </div>

          {/* Title & industry */}
          <h3
            style={{
              fontFamily: D,
              fontSize: featured ? 30 : 25,
              fontWeight: 900,
              textTransform: "uppercase",
              color: "#f4f4f5",
              marginBottom: 4,
              letterSpacing: 0.8,
              lineHeight: 1.05,
            }}
          >
            {w.title}
          </h3>
          <div style={{ fontFamily: M, fontSize: 10, color: "#666", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 12 }}>
            {w.industry}
          </div>

          {/* Real concise summary */}
          <p
            style={{
              fontFamily: B,
              fontSize: 14,
              color: "#8e8e98",
              lineHeight: 1.65,
              marginBottom: 18,
              display: "-webkit-box",
              WebkitLineClamp: featured ? 3 : 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {w.summary}
          </p>

          {/* Tech pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 20, marginTop: "auto" }}>
            {w.tech.slice(0, featured ? 5 : 4).map((t, j) => (
              <span
                key={j}
                style={{
                  fontFamily: M,
                  fontSize: 8.5,
                  padding: "3px 8px",
                  border: `1px solid ${w.color}33`,
                  background: `${w.color}0a`,
                  color: w.color,
                  letterSpacing: 0.8,
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              paddingTop: 14,
              borderTop: "1px solid #18181c",
            }}
          >
            <Link
              to={`/work/${w.id}`}
              onClick={e => e.stopPropagation()}
              style={{
                fontFamily: M,
                fontSize: 10,
                fontWeight: 700,
                color: w.color,
                letterSpacing: 2,
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              Case Study →
            </Link>

            {w.url && (
              <a
                href={w.url}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                style={{
                  fontFamily: M,
                  fontSize: 9,
                  fontWeight: 700,
                  color: "#d4d4d8",
                  background: "#151519",
                  border: "1px solid #27272e",
                  padding: "6px 12px",
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "border-color 0.2s, color 0.2s, background 0.2s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = w.color;
                  e.currentTarget.style.color = w.color;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#27272e";
                  e.currentTarget.style.color = "#d4d4d8";
                }}
              >
                ↗ Visit Site
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function WorkGrid({ openModal, preview = false }) {
  const [activeCat, setActiveCat] = useState("All");

  const filtered = activeCat === "All"
    ? projects
    : projects.filter(p => p.category === activeCat);

  const isEditorialAll = activeCat === "All" && filtered.length === 5;
  const featuredList = isEditorialAll ? filtered.slice(0, 2) : [];
  const gridList = isEditorialAll ? filtered.slice(2) : filtered;

  return (
    <>
      {/* Interactive Category Filter + Count */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 28,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map(cat => {
            const count = cat === "All" ? projects.length : projects.filter(p => p.category === cat).length;
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                style={{
                  fontFamily: M,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  padding: "9px 16px",
                  cursor: "pointer",
                  background: active ? T.cyan : "#0d0d0f",
                  color: active ? "#000" : "#888",
                  border: `1px solid ${active ? T.cyan : "#1e1e24"}`,
                  transition: "all 0.2s ease",
                }}
              >
                {cat} <span style={{ opacity: active ? 0.7 : 0.45 }}>({count})</span>
              </button>
            );
          })}
        </div>

        <div style={{ fontFamily: M, fontSize: 10, color: "#52525b", letterSpacing: 2, textTransform: "uppercase" }}>
          {projects.filter(p => p.status === "Live").length} Live · {projects.filter(p => p.status !== "Live").length} In Production
        </div>
      </div>

      {/* Featured 2-column row for flagship projects when viewing All */}
      {isEditorialAll && (
        <div
          className="work-featured-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 16,
            marginBottom: 16,
          }}
        >
          {featuredList.map((w, i) => (
            <ProjectCard key={w.id} project={w} index={i} featured />
          ))}
        </div>
      )}

      {/* Remaining 3-column balanced row (or filtered grid) */}
      <div
        className={isEditorialAll ? "work-three-grid" : "work-filtered-grid"}
        style={{
          display: "grid",
          gridTemplateColumns: isEditorialAll
            ? "repeat(3, minmax(0, 1fr))"
            : "repeat(auto-fill, minmax(310px, 1fr))",
          gap: 16,
          marginBottom: 44,
        }}
      >
        {gridList.map((w, i) => (
          <ProjectCard key={w.id} project={w} index={isEditorialAll ? i + 2 : i} />
        ))}
      </div>

      {/* CTA row */}
      <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
        {preview && (
          <Link
            to="/work"
            style={{
              fontFamily: D,
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: 3,
              textTransform: "uppercase",
              padding: "14px 36px",
              background: T.cyan,
              color: "#000",
              textDecoration: "none",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Full Portfolio View →
          </Link>
        )}
        <button
          onClick={openModal}
          style={{
            fontFamily: D,
            fontWeight: 800,
            fontSize: 14,
            letterSpacing: 3,
            textTransform: "uppercase",
            padding: "14px 36px",
            background: "transparent",
            color: T.cyan,
            border: `2px solid ${T.cyan}`,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#000"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.cyan; }}
        >
          Start a Project →
        </button>
        <span style={{ fontFamily: B, fontSize: 14, color: "#666" }}>
          Want something built with this level of polish? Let's talk.
        </span>
      </div>
    </>
  );
}
