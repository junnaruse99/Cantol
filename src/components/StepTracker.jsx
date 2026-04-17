import { ROLES, WORKFLOW_STEPS } from "../data/constants";

export default function StepTracker({ complaint }) {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {WORKFLOW_STEPS.map((s, i) => {
        const done = complaint.completedSteps.includes(s);
        const cur = complaint.currentStep === s;
        const r = ROLES[s];
        return (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: i < WORKFLOW_STEPS.length - 1 ? 1 : "none" }}>
            <div title={r.label} style={{
              width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
              background: done ? r.color : cur ? r.color + "22" : "#F3F4F6",
              border: `2px solid ${done ? r.color : cur ? r.color : "#E5E7EB"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 8, color: done ? "#fff" : cur ? r.color : "#9CA3AF", fontWeight: 700,
            }}>{done ? "✓" : i + 1}</div>
            {i < WORKFLOW_STEPS.length - 1 && (
              <div style={{ flex: 1, height: 2, background: done ? r.color + "55" : "#E5E7EB", minWidth: 10 }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
