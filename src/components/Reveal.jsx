import { useInView } from "../utils";

export default function Reveal({ children, delay = 0, direction = "up", style = {} }) {
  const [ref, inView] = useInView();
  const from =
    direction === "left"  ? "translateX(-32px)" :
    direction === "right" ? "translateX(32px)"  :
    "translateY(28px)";
  return (
    <div ref={ref} style={{
      opacity:   inView ? 1 : 0,
      transform: inView ? "none" : from,
      transition: `opacity 0.65s ${delay}s ease, transform 0.65s ${delay}s ease`,
      ...style,
    }}>
      {children}
    </div>
  );
}
