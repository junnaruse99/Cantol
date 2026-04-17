import { useState } from "react";
import { ROLES, SCENARIOS, ISSUE_TYPES } from "../data/constants";

export default function RegisterModal({ onClose, onRegister }) {
  const [form, setForm] = useState({
    scenario: SCENARIOS[0].id,
    clientName: "",
    clientEmail: "",
    product: "",
    orderRef: "",
    internalDept: "",
    reporterName: "",
    internalRef: "",
    issueType: ISSUE_TYPES[0],
    severity: "Media",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (form.scenario === "queja_cliente") {
      if (!form.clientName.trim()) e.clientName = "Campo obligatorio";
      if (!form.product.trim()) e.product = "Campo obligatorio";
      if (!form.description.trim()) e.description = "Campo obligatorio";
    } else if (form.scenario === "queja_empresa") {
      if (!form.internalDept.trim()) e.internalDept = "Departamento obligatorio";
      if (!form.reporterName.trim()) e.reporterName = "Nombre obligatorio";
      if (!form.description.trim()) e.description = "Campo obligatorio";
    } else if (form.scenario === "sugerencia") {
      if (!form.reporterName.trim()) e.reporterName = "Nombre obligatorio";
      if (!form.description.trim()) e.description = "Describe la sugerencia";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const scenarioCfg = SCENARIOS.find(s => s.id === form.scenario) || SCENARIOS[0];
    const base = {
      id: "REC-" + String(Math.floor(Math.random() * 9000) + 1000),
      scenario: form.scenario,
      issueType: form.issueType,
      severity: form.severity,
      description: form.description,
      createdAt: new Date().toISOString(),
      currentStep: scenarioCfg.startStep || "comercial",
      completedSteps: [],
      notes: { [scenarioCfg.startStep || "comercial"]: `Reclamo registrado: ${scenarioCfg.label}` },
      externalCreditUrl: "",
      actionPlan: [],
    };

    const payload = form.scenario === "queja_cliente"
      ? { ...base, clientName: form.clientName, clientEmail: form.clientEmail, product: form.product, orderRef: form.orderRef }
      : form.scenario === "queja_empresa"
        ? { ...base, internalDept: form.internalDept, reporterName: form.reporterName, internalRef: form.internalRef }
        : { ...base, reporterName: form.reporterName };

    onRegister(payload);
    onClose();
  };

  const inp = (field) => ({
    width: "100%", background: errors[field] ? "#FFF5F5" : "#F9FAFB",
    border: `1.5px solid ${errors[field] ? "#FECACA" : "#E5E7EB"}`,
    borderRadius: 8, color: "#111827", padding: "10px 14px",
    fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13,
    outline: "none", boxSizing: "border-box",
  });

  const lbl = (field) => ({
    display: "block", fontSize: 10, fontWeight: 700, color: errors[field] ? "#B91C1C" : "#6B7280",
    letterSpacing: 0.8, marginBottom: 6,
  });

  return (
    <div style={{ position: "fixed", inset: 0, background: "#00000066", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 600, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 80px #0000002a" }}>
        <div style={{ padding: "22px 28px 18px", borderBottom: "1px solid #F3F4F6" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: ROLES.comercial.color, letterSpacing: 1, marginBottom: 4 }}>
                {ROLES[SCENARIOS.find(s => s.id === form.scenario)?.startStep || "comercial"]?.label?.toUpperCase() || "EQUIPO"}
              </div>
              <h2 style={{ margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, color: "#111827", fontWeight: 800 }}>
                Nueva · {SCENARIOS.find(s => s.id === form.scenario)?.label}
              </h2>
            </div>
            <button onClick={onClose} style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "#6B7280", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          <div style={{ marginBottom: 16 }}>
            <label style={lbl("scenario")}>CANAL</label>
            <select value={form.scenario} onChange={e => set("scenario", e.target.value)} style={{ ...inp("scenario"), cursor: "pointer" }}>
              {SCENARIOS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            {form.scenario === "queja_cliente" && [
              ["clientName", "NOMBRE DEL CLIENTE *", "Empresa S.A.", "text"],
              ["clientEmail", "CORREO ELECTRÓNICO", "contacto@empresa.com", "email"],
              ["product", "PRODUCTO *", "Nombre del producto / SKU", "text"],
              ["orderRef", "REFERENCIA DE ORDEN", "ORD-XXXX", "text"],
            ].map(([key, label, ph, type]) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={lbl(key)}>{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={ph} style={inp(key)} onFocus={e => e.target.style.borderColor = ROLES.comercial.color} onBlur={e => e.target.style.borderColor = errors[key] ? "#FECACA" : "#E5E7EB"} />
                {errors[key] && <div style={{ fontSize: 11, color: "#B91C1C", marginTop: 4 }}>{errors[key]}</div>}
              </div>
            ))}

            {form.scenario === "queja_empresa" && [
              ["internalDept", "DEPARTAMENTO INTERNO *", "Almacén / Producción", "text"],
              ["reporterName", "REMITENTE *", "Nombre del empleado", "text"],
              ["internalRef", "REFERENCIA INTERNA", "REF-INT-1234", "text"],
            ].map(([key, label, ph, type]) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={lbl(key)}>{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={ph} style={inp(key)} onFocus={e => e.target.style.borderColor = ROLES.comercial.color} onBlur={e => e.target.style.borderColor = errors[key] ? "#FECACA" : "#E5E7EB"} />
                {errors[key] && <div style={{ fontSize: 11, color: "#B91C1C", marginTop: 4 }}>{errors[key]}</div>}
              </div>
            ))}

            {form.scenario === "sugerencia" && [
              ["reporterName", "REMITENTE *", "Nombre", "text"],
            ].map(([key, label, ph, type]) => (
              <div key={key} style={{ marginBottom: 16 }}>
                <label style={lbl(key)}>{label}</label>
                <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} placeholder={ph} style={inp(key)} onFocus={e => e.target.style.borderColor = ROLES.comercial.color} onBlur={e => e.target.style.borderColor = errors[key] ? "#FECACA" : "#E5E7EB"} />
                {errors[key] && <div style={{ fontSize: 11, color: "#B91C1C", marginTop: 4 }}>{errors[key]}</div>}
              </div>
            ))}

            <div style={{ marginBottom: 16 }}>
              <label style={lbl("issueType")}>TIPO DE PROBLEMA</label>
              <select value={form.issueType} onChange={e => set("issueType", e.target.value)} style={{ ...inp("issueType"), cursor: "pointer" }}>
                {ISSUE_TYPES.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={lbl("severity")}>SEVERIDAD</label>
              <select value={form.severity} onChange={e => set("severity", e.target.value)} style={{ ...inp("severity"), cursor: "pointer" }}>
                {["Baja", "Media", "Alta"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={lbl("description")}>DESCRIPCIÓN *</label>
            <textarea value={form.description} onChange={e => set("description", e.target.value)} rows={4} placeholder="Describe detalladamente el problema o sugerencia..." style={{ ...inp("description"), resize: "vertical" }} onFocus={e => e.target.style.borderColor = ROLES.comercial.color} onBlur={e => e.target.style.borderColor = errors.description ? "#FECACA" : "#E5E7EB"} />
            {errors.description && <div style={{ fontSize: 11, color: "#B91C1C", marginTop: 4 }}>{errors.description}</div>}
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 4, borderTop: "1px solid #F3F4F6" }}>
            <button onClick={onClose} style={{ padding: "10px 22px", background: "#fff", border: "1.5px solid #E5E7EB", borderRadius: 8, color: "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancelar</button>
            <button onClick={handleSubmit} style={{ padding: "10px 24px", background: ROLES.comercial.color, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 14px ${ROLES.comercial.color}44` }} onMouseEnter={e => e.currentTarget.style.opacity = "0.88"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
              Registrar · {SCENARIOS.find(s => s.id === form.scenario)?.label}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
