import { useState } from "react";
import { ROLES, WORKFLOW_STEPS, STATUS_LABELS, fmt } from "../data/constants";

export default function ComplaintModal({ complaint, role, onClose, onUpdate }) {
  const roleData = ROLES[role];
  const isAssigned = complaint.currentStep === role;
  const stepIndex = WORKFLOW_STEPS.indexOf(role);
  const [note, setNote] = useState(complaint.notes[role] || "");
  const [creditUrl, setCreditUrl] = useState(complaint.externalCreditUrl || "");
  const [actionPlan, setActionPlan] = useState(complaint.actionPlan || []);
  const [newActionItem, setNewActionItem] = useState("");

  const handleComplete = () => {
    const nextStep = WORKFLOW_STEPS[stepIndex + 1] || "completed";
    onUpdate({
      ...complaint,
      notes: { ...complaint.notes, [role]: note },
      completedSteps: [...complaint.completedSteps, role],
      currentStep: nextStep,
      externalCreditUrl: role === "creditos" ? creditUrl : complaint.externalCreditUrl,
      actionPlan: role === "calidad" ? actionPlan : complaint.actionPlan,
    });
    onClose();
  };

  const addActionItem = () => {
    if (newActionItem.trim()) {
      const newItem = { id: Date.now(), text: newActionItem.trim(), completed: false };
      setActionPlan([...actionPlan, newItem]);
      setNewActionItem("");
    }
  };

  const removeActionItem = (id) => setActionPlan(actionPlan.filter(item => item.id !== id));

  const inputStyle = {
    width: "100%", background: "#F9FAFB", border: "1.5px solid #E5E7EB",
    borderRadius: 8, color: "#111827", padding: "10px 14px",
    fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13,
    outline: "none", boxSizing: "border-box", resize: "vertical",
  };
  const labelStyle = {
    display: "block", fontSize: 10, fontWeight: 700, color: "#6B7280",
    letterSpacing: 0.8, marginBottom: 6, fontFamily: "'Plus Jakarta Sans', sans-serif",
  };
  const actionLabels = {
    comercial: "Registrar incidencia",
    experiencia: "Revisión de Experiencia",
    creditos: "Completar Crédito y Cobranza",
    calidad: "Crear Plan de Acción",
    almacen: "Recibir en Almacén",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "#00000066", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 660, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 80px #0000002a" }}>
        <div style={{ padding: "22px 28px 18px", borderBottom: "1px solid #F3F4F6", position: "sticky", top: 0, background: "#fff", zIndex: 10, borderRadius: "16px 16px 0 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1 }}>{complaint.id}</span>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 20, background: roleData.color + "15", color: roleData.color, border: `1px solid ${roleData.color}33` }}>
                  {STATUS_LABELS[complaint.currentStep] || "Completado"}
                </span>
              </div>
              <h2 style={{ margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, color: "#111827", fontWeight: 800 }}>
                {complaint.clientName}
              </h2>
              <div style={{ fontSize: 13, color: "#6B7280", marginTop: 3, fontWeight: 500 }}>{complaint.product} · {complaint.orderRef}</div>
            </div>
            <button onClick={onClose} style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "#6B7280", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>✕</button>
          </div>
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[
              ["Tipo de Problema", complaint.issueType],
              ["Severidad", complaint.severity],
              ["Correo Cliente", complaint.clientEmail],
              ["Fecha de Registro", fmt(complaint.createdAt)],
              ["Referencia de Orden", complaint.orderRef],
              ["Estado Actual", STATUS_LABELS[complaint.currentStep] || "Completado"],
            ].map(([label, val]) => (
              <div key={label} style={{ background: "#F9FAFB", borderRadius: 8, padding: "10px 14px", border: "1px solid #F3F4F6" }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", letterSpacing: 0.8, marginBottom: 4 }}>{label.toUpperCase()}</div>
                <div style={{ fontSize: 13, color: "#374151", fontWeight: 600 }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "#F9FAFB", borderRadius: 8, padding: "14px 16px", border: "1px solid #F3F4F6", marginBottom: 4 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", letterSpacing: 0.8, marginBottom: 8 }}>DESCRIPCIÓN DE LA RECLAMACIÓN</div>
            <p style={{ margin: 0, color: "#374151", fontSize: 14, lineHeight: 1.7 }}>{complaint.description}</p>
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={labelStyle}>FLUJO DE TRABAJO</div>
            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 4 }}>
              {WORKFLOW_STEPS.map((s, i) => {
                const done = complaint.completedSteps.includes(s);
                const cur = complaint.currentStep === s;
                const r = ROLES[s];
                return (
                  <div key={s} style={{ display: "flex", alignItems: "center", flex: i < WORKFLOW_STEPS.length - 1 ? 1 : "none" }}>
                    <div style={{ textAlign: "center", flexShrink: 0 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", margin: "0 auto 6px", background: done ? r.color : cur ? r.color + "18" : "#F3F4F6", border: `2px solid ${done ? r.color : cur ? r.color : "#E5E7EB"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: done ? "#fff" : cur ? r.color : "#9CA3AF", fontWeight: 700 }}>
                        {done ? "✓" : i + 1}
                      </div>
                      <div style={{ fontSize: 9, color: done ? r.color : cur ? r.color : "#9CA3AF", fontWeight: 700, whiteSpace: "nowrap" }}>{r.short}</div>
                    </div>
                    {i < WORKFLOW_STEPS.length - 1 && <div style={{ flex: 1, height: 2, background: done ? r.color + "44" : "#E5E7EB", margin: "0 4px", marginBottom: 18 }} />}
                  </div>
                );
              })}
            </div>
          </div>

          {Object.entries(complaint.notes).length > 0 && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 14px" }}>
                <div style={{ flex: 1, height: 1, background: "#F3F4F6" }} />
                <span style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 700, letterSpacing: 1 }}>NOTAS DEL EQUIPO</span>
                <div style={{ flex: 1, height: 1, background: "#F3F4F6" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 4 }}>
                {Object.entries(complaint.notes).map(([team, n]) => (
                  <div key={team} style={{ padding: "12px 16px", borderRadius: 8, background: ROLES[team]?.color + "08", border: `1px solid ${ROLES[team]?.color}22`, borderLeft: `3px solid ${ROLES[team]?.color}` }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: ROLES[team]?.color, letterSpacing: 0.8, marginBottom: 5 }}>{ROLES[team]?.label?.toUpperCase()}</div>
                    <div style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{n}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {complaint.externalCreditUrl && role !== "creditos" && (
            <div style={{ marginTop: 16 }}>
              <div style={labelStyle}>URL DE CRÉDITO (CRÉDITOS Y COBRANZAS)</div>
              <a href={complaint.externalCreditUrl} target="_blank" rel="noreferrer" style={{ color: ROLES.creditos.color, fontSize: 13, wordBreak: "break-all" }}>{complaint.externalCreditUrl}</a>
            </div>
          )}

          {complaint.actionPlan && complaint.actionPlan.length > 0 && (
            <div style={{ marginTop: 16, padding: "14px 16px", background: ROLES.calidad.color + "08", borderRadius: 8, border: `1px solid ${ROLES.calidad.color}22` }}>
              <div style={labelStyle}>PLAN DE ACCIÓN (CALIDAD)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginTop: 12 }}>
                {complaint.actionPlan.map((item) => (
                  <div key={item.id} style={{
                    background: "#fff",
                    borderRadius: 12,
                    border: "1px solid #E5E7EB",
                    padding: "16px",
                    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <input type="checkbox" checked={item.completed} onChange={() => onUpdate({ ...complaint, actionPlan: complaint.actionPlan.map(planItem => planItem.id === item.id ? { ...planItem, completed: !planItem.completed } : planItem) })} style={{ width: 18, height: 18, cursor: "pointer" }} />
                      <span style={{
                        fontSize: 14,
                        color: item.completed ? "#6B7280" : "#111827",
                        fontWeight: 700,
                        textDecoration: item.completed ? "line-through" : "none",
                      }}>{item.text}</span>
                    </div>
                    <div style={{ fontSize: 12, color: item.completed ? "#16A34A" : "#6B7280", fontWeight: 600, letterSpacing: 0.3 }}>
                      {item.completed ? "Cumplido" : "Pendiente"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isAssigned && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 14px" }}>
                <div style={{ flex: 1, height: 1, background: "#F3F4F6" }} />
                <span style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 700, letterSpacing: 1 }}>{`ACCIONES — ${roleData.label.toUpperCase()}`}</span>
                <div style={{ flex: 1, height: 1, background: "#F3F4F6" }} />
              </div>
              {role === "creditos" && (
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>URL DE CRÉDITO EXTERNO *</label>
                  <input value={creditUrl} onChange={e => setCreditUrl(e.target.value)} placeholder="https://erp.empresa.com/credito/..." style={{ ...inputStyle, resize: "none" }} onFocus={e => e.target.style.borderColor = roleData.color} onBlur={e => e.target.style.borderColor = "#E5E7EB"} />
                </div>
              )}
              {role === "calidad" && (
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>PLAN DE ACCIÓN *</label>
                  {actionPlan.length > 0 && (
                    <div style={{ marginBottom: 12 }}>
                      {actionPlan.map((item) => (
                        <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, padding: "8px 12px", background: "#F9FAFB", borderRadius: 6, border: "1px solid #E5E7EB" }}>
                          <span style={{ flex: 1, fontSize: 13, color: "#374151" }}>{item.text}</span>
                          <button onClick={() => removeActionItem(item.id)} style={{ background: "none", border: "none", color: "#EF4444", cursor: "pointer", fontSize: 14, padding: "2px" }}>✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input value={newActionItem} onChange={e => setNewActionItem(e.target.value)} placeholder="Agregar acción correctiva..." style={{ ...inputStyle, flex: 1, resize: "none" }} onFocus={e => e.target.style.borderColor = roleData.color} onBlur={e => e.target.style.borderColor = "#E5E7EB"} onKeyPress={e => e.key === 'Enter' && addActionItem()} />
                    <button onClick={addActionItem} disabled={!newActionItem.trim()} style={{
                      padding: "10px 14px",
                      background: newActionItem.trim() ? roleData.color : "#E5E7EB",
                      border: "none",
                      borderRadius: 6,
                      color: "#fff",
                      cursor: newActionItem.trim() ? "pointer" : "not-allowed",
                      fontSize: 12,
                      fontWeight: 600,
                    }}>+</button>
                  </div>
                </div>
              )}
              <div style={{ marginBottom: 24 }}>
                <label style={labelStyle}>NOTAS Y OBSERVACIONES</label>
                <textarea value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder={`Agrega tus observaciones como ${roleData.label}...`} style={inputStyle} onFocus={e => e.target.style.borderColor = roleData.color} onBlur={e => e.target.style.borderColor = "#E5E7EB"} />
              </div>
            </>
          )}

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 16, borderTop: "1px solid #F3F4F6" }}>
            <button onClick={onClose} style={{ padding: "10px 22px", background: "#fff", border: "1.5px solid #E5E7EB", borderRadius: 8, color: "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cerrar</button>
            {isAssigned && (
              <button onClick={handleComplete} style={{ padding: "10px 24px", background: roleData.color, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 14px ${roleData.color}44` }} onMouseEnter={e => e.currentTarget.style.opacity = "0.88"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                ✓ {actionLabels[role]}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
