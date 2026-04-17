import { SEVERITY_CONFIG } from "../data/constants";

export default function SeverityBadge({ severity }) {
  const cfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG["Baja"];
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
      padding: "3px 10px", borderRadius: 20,
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
      fontFamily: "'Plus Jakarta Sans', sans-serif", whiteSpace: "nowrap",
    }}>{severity}</span>
  );
}
