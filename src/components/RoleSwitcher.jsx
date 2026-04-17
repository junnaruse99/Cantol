import { WORKFLOW_STEPS, ROLES } from "../data/constants";

export default function RoleSwitcher({ currentRole, onSwitch }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {WORKFLOW_STEPS.map((r) => {
        const role = ROLES[r];
        const active = currentRole === r;
        return (
          <button key={r} onClick={() => onSwitch(r)} style={{
            padding: "6px 14px",
            border: `1.5px solid ${active ? role.color : "#E5E7EB"}`,
            borderRadius: 8,
            background: active ? role.color : "#fff",
            color: active ? "#fff" : "#6B7280",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 12, fontWeight: 600,
            cursor: "pointer", transition: "all 0.18s",
            boxShadow: active ? `0 2px 8px ${role.color}33` : "none",
          }}>{role.short}</button>
        );
      })}
    </div>
  );
}
