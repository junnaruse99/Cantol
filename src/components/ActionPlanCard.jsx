import { ROLES } from "../data/constants";

export default function ActionPlanCard({ action, onOpen }) {
  const complaint = action.complaint;
  const statusColor = action.completed ? "#16A34A" : "#F59E0B";
  const stepLabel = ROLES[complaint.currentStep]?.label || complaint.currentStep;

  return (
    <div onClick={() => onOpen(complaint)} style={{
      background: "#fff",
      border: "1px solid #E5E7EB",
      borderRadius: 12,
      padding: "14px 16px",
      cursor: "pointer",
      transition: "all 0.18s",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 12px 24px rgba(15, 23, 42, 0.08)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 13, color: "#111827", fontWeight: 700, lineHeight: 1.4 }}>{action.text}</div>
        <div style={{ marginTop: 4, display: "flex", flexWrap: "wrap", gap: 6, fontSize: 12, color: "#6B7280" }}>
          <span>{complaint.clientName}</span>
          <span>·</span>
          <span>{complaint.product}</span>
          <span>·</span>
          <span>{stepLabel}</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ padding: "6px 12px", borderRadius: 999, background: statusColor + "22", color: statusColor, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
          {action.completed ? "Cumplido" : "Pendiente"}
        </span>
      </div>
    </div>
  );
}
