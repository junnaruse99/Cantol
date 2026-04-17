import { ROLES } from "../data/constants";
import SeverityBadge from "./SeverityBadge";
import StepTracker from "./StepTracker";

export default function ComplaintCard({ complaint, role, onOpen }) {
  const roleData = ROLES[role];
  const isAssigned = complaint.currentStep === role;
  const isCompleted = complaint.completedSteps.includes(role);

  return (
    <div onClick={() => onOpen(complaint)} style={{
      background: "#fff",
      border: `1px solid ${isAssigned ? roleData.color + "44" : "#F3F4F6"}`,
      borderRadius: 12, padding: "20px 24px",
      cursor: "pointer", transition: "all 0.18s", marginBottom: 10,
      boxShadow: isAssigned ? `0 4px 16px ${roleData.color}11` : "0 1px 4px #0000000a",
      position: "relative", overflow: "hidden",
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 6px 24px ${roleData.color}1a`; e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = isAssigned ? `0 4px 16px ${roleData.color}11` : "0 1px 4px #0000000a"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {isAssigned && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, ${roleData.color}, ${roleData.color}88)`,
        }} />
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1 }}>
              {complaint.id}
            </span>
            {isAssigned && (
              <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: roleData.color, color: "#fff", letterSpacing: 0.3, whiteSpace: "nowrap" }}>
                ACCIÓN REQUERIDA
              </span>
            )}
            {isCompleted && !isAssigned && (
              <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: "#F0FDF4", color: "#166534", border: "1px solid #BBF7D0", whiteSpace: "nowrap" }}>
                ✓ COMPLETADO
              </span>
            )}
          </div>
          <h3 style={{ margin: 0, fontSize: 15, color: "#111827", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
            {complaint.clientName}
          </h3>
          <div style={{ fontSize: 12, color: "#6B7280", marginTop: 3, fontWeight: 500 }}>
            {complaint.product} · {complaint.orderRef}
          </div>
        </div>
        <SeverityBadge severity={complaint.severity} />
      </div>

      <p style={{ margin: "0 0 14px", fontSize: 13, color: "#6B7280", lineHeight: 1.6, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        {complaint.description.length > 110 ? complaint.description.slice(0, 110) + "…" : complaint.description}
      </p>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <StepTracker complaint={complaint} />
        <span style={{ fontSize: 11, color: "#9CA3AF", whiteSpace: "nowrap", fontWeight: 500 }}>{new Date(complaint.createdAt).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}</span>
      </div>
    </div>
  );
}
