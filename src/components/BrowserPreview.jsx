import { useState, useEffect } from "react";
import { T } from "../utils";

const D = T.D, M = T.M, B = T.B;

export default function BrowserPreview({ project, height = 230, showOverlay = true }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.screenshot]);

  const isLive = project.status === "Live";
  const statusColor = isLive ? "#4ade80" : "#f5e642";
  const showImage = Boolean(project.screenshot) && !imgFailed;

  return (
    <div style={{ background: "#080809", borderBottom: "1px solid #1a1a1a", overflow: "hidden" }}>
      {/* Realistic browser top chrome */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          padding: "9px 14px",
          background: "#101012",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff5f56", opacity: 0.8 }} />
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ffbd2e", opacity: 0.8 }} />
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#27c93f", opacity: 0.8 }} />
        </div>

        {/* Address bar */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "#070708",
            border: "1px solid #1c1c20",
            padding: "4px 10px",
            borderRadius: 3,
          }}
        >
          <span style={{ fontSize: 9, color: "#4ade80", flexShrink: 0 }} aria-hidden>🔒</span>
          <span
            style={{
              fontFamily: M,
              fontSize: 10,
              color: "#6b7280",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {project.domain || project.url?.replace(/^https?:\/\//, "")}
          </span>
        </div>

        {/* Status badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "3px 8px",
            borderRadius: 2,
            background: isLive ? "rgba(74, 222, 128, 0.08)" : "rgba(245, 230, 66, 0.08)",
            border: `1px solid ${statusColor}44`,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: statusColor,
              boxShadow: `0 0 8px ${statusColor}`,
              animation: isLive ? "blink 1.8s ease-in-out infinite" : undefined,
            }}
          />
          <span style={{ fontFamily: M, fontSize: 8, fontWeight: 700, letterSpacing: 1.5, color: statusColor, textTransform: "uppercase" }}>
            {project.status}
          </span>
        </div>
      </div>

      {/* Viewport */}
      <div style={{ width: "100%", height, overflow: "hidden", background: "#0b0b0d", position: "relative" }}>
        {showImage ? (
          <img
            className="card-img"
            src={project.screenshot}
            alt={project.imgAlt}
            onError={() => setImgFailed(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top",
              filter: "brightness(0.88) contrast(1.03)",
              transition: "filter 0.35s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              display: "block",
            }}
          />
        ) : (
          /* Realistic architectural UI preview when screenshot isn't added yet */
          <div
            className="card-img"
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: `radial-gradient(circle at 88% 18%, ${project.color}18 0%, transparent 55%), linear-gradient(160deg, #0f1014 0%, #070709 100%)`,
              backgroundSize: "cover",
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* Subtle UI grid backdrop */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `linear-gradient(${project.color}0a 1px, transparent 1px), linear-gradient(90deg, ${project.color}0a 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
                pointerEvents: "none",
              }}
            />

            {/* Mock website header */}
            <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 10, height: 10, background: project.color, display: "inline-block" }} />
                <span style={{ fontFamily: D, fontSize: 13, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", color: "#d4d4d8" }}>
                  {project.title}
                </span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={{ width: 26, height: 5, background: "#232329", borderRadius: 2 }} />
                <span style={{ width: 26, height: 5, background: "#232329", borderRadius: 2 }} />
                <span style={{ width: 34, height: 5, background: `${project.color}88`, borderRadius: 2 }} />
              </div>
            </div>

            {/* Mock center hero / feature cards */}
            <div style={{ position: "relative", zIndex: 1, margin: "auto 0" }}>
              <div style={{ fontFamily: M, fontSize: 8, color: project.color, letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 6 }}>
                {project.industry}
              </div>
              <div style={{ fontFamily: D, fontSize: 22, fontWeight: 900, textTransform: "uppercase", color: "#f4f4f5", lineHeight: 1.05, marginBottom: 12 }}>
                {project.title}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {(project.highlights || []).slice(0, 4).map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderLeft: `2px solid ${project.color}`,
                      padding: "6px 8px",
                      fontFamily: B,
                      fontSize: 10,
                      color: "#a1a1aa",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom preview indicator */}
            <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: M, fontSize: 8, color: "#52525b", letterSpacing: 1.5, textTransform: "uppercase" }}>
                Interactive Preview Ready
              </span>
              <span style={{ fontFamily: M, fontSize: 8, color: project.color, letterSpacing: 1.5, textTransform: "uppercase" }}>
                {project.delivery}
              </span>
            </div>
          </div>
        )}

        {/* Subtle bottom vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(13,13,13,0.75) 0%, transparent 45%)",
            pointerEvents: "none",
          }}
        />

        {/* Hover overlay */}
        {showOverlay && (
          <div
            className="card-overlay"
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(5, 5, 7, 0.58)",
              backdropFilter: "blur(2px)",
              opacity: 0,
              transition: "opacity 0.28s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: D,
                fontSize: 16,
                fontWeight: 800,
                color: "#000",
                letterSpacing: 3,
                textTransform: "uppercase",
                background: project.color,
                padding: "10px 22px",
                boxShadow: `0 8px 30px ${project.color}44`,
              }}
            >
              Explore Case Study →
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
