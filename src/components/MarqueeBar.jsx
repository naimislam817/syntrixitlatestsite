import { T } from "../utils";

const ITEMS = [
  "Full-Stack Websites", "Mobile Apps", "Web Apps", "Facebook Ad Management",
  "SEO Optimization", "E-Commerce", "Branding Support", "Business Growth",
  "React & Node.js", "React Native", "Meta Ads", "Custom Development",
];

export default function MarqueeBar() {
  return (
    <div style={{ overflow: "hidden", whiteSpace: "nowrap", background: T.cyan, padding: "12px 0" }}>
      <div style={{ display: "inline-block", animation: "marqueeF 30s linear infinite" }}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} style={{
            fontFamily: T.D, fontSize: 13, fontWeight: 700,
            color: "#000", letterSpacing: 3, textTransform: "uppercase", marginRight: 48,
          }}>
            ▪ {item}
          </span>
        ))}
      </div>
    </div>
  );
}
