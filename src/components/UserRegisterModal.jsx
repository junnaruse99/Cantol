import { AREAS, ROLES } from "../data/constants";

export default function UserRegisterModal({ newUser, setNewUser, errors, onClose, onRegister }) {
  const inputStyle = {
    width: "100%", background: "#F9FAFB", border: "1.5px solid #E5E7EB",
    borderRadius: 8, color: "#111827", padding: "10px 14px",
    fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13,
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = {
    display: "block", fontSize: 10, fontWeight: 700, color: "#6B7280",
    letterSpacing: 0.8, marginBottom: 6, fontFamily: "'Plus Jakarta Sans', sans-serif",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "#00000066", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 520, maxHeight: "92vh", overflowY: "auto", boxShadow: "0 24px 80px #0000002a" }}>
        <div style={{ padding: "22px 28px 18px", borderBottom: "1px solid #F3F4F6" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: ROLES.comercial.color, letterSpacing: 1, marginBottom: 4 }}>REGISTRO DE USUARIO</div>
              <h2 style={{ margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, color: "#111827", fontWeight: 800 }}>Nuevo usuario</h2>
            </div>
            <button onClick={onClose} style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 8, width: 32, height: 32, cursor: "pointer", color: "#6B7280", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>NOMBRE *</label>
            <input value={newUser.name} onChange={e => setNewUser(prev => ({ ...prev, name: e.target.value }))} placeholder="Nombre completo" style={inputStyle} onFocus={e => e.target.style.borderColor = ROLES.comercial.color} onBlur={e => e.target.style.borderColor = errors.name ? "#FECACA" : "#E5E7EB"} />
            {errors.name && <div style={{ fontSize: 11, color: "#B91C1C", marginTop: 4 }}>{errors.name}</div>}
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>EMAIL *</label>
            <input value={newUser.email} onChange={e => setNewUser(prev => ({ ...prev, email: e.target.value }))} placeholder="usuario@empresa.com" style={inputStyle} onFocus={e => e.target.style.borderColor = ROLES.comercial.color} onBlur={e => e.target.style.borderColor = errors.email ? "#FECACA" : "#E5E7EB"} />
            {errors.email && <div style={{ fontSize: 11, color: "#B91C1C", marginTop: 4 }}>{errors.email}</div>}
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>ÁREA</label>
            <select value={newUser.area} onChange={e => setNewUser(prev => ({ ...prev, area: e.target.value }))} style={{ ...inputStyle, cursor: "pointer" }}>
              {AREAS.map(area => <option key={area.id} value={area.id}>{area.label}</option>)}
            </select>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 16, borderTop: "1px solid #F3F4F6" }}>
            <button onClick={onClose} style={{ padding: "10px 22px", background: "#fff", border: "1.5px solid #E5E7EB", borderRadius: 8, color: "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancelar</button>
            <button onClick={onRegister} style={{ padding: "10px 24px", background: ROLES.comercial.color, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 14px ${ROLES.comercial.color}44` }} onMouseEnter={e => e.currentTarget.style.opacity = "0.88"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
              Registrar Usuario
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
