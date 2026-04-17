import { useState, useEffect } from "react";
import {
  ROLES,
  ISSUE_TYPES,
  SCENARIOS,
  SEED,
  AREAS,
  USERS_SEED,
  genId,
  fmt,
} from "./data/constants";
import SeverityBadge from "./components/SeverityBadge";
import StepTracker from "./components/StepTracker";
import RoleSwitcher from "./components/RoleSwitcher";
import StatCard from "./components/StatCard";
import ComplaintCard from "./components/ComplaintCard";
import ActionPlanCard from "./components/ActionPlanCard";
import Divider from "./components/Divider";
import ComplaintModal from "./components/ComplaintModal";
import RegisterModal from "./components/RegisterModal";
import UserRegisterModal from "./components/UserRegisterModal";

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
export default function App() {
  const [complaints, setComplaints] = useState(SEED);
  const [users, setUsers] = useState(USERS_SEED);
  const [view, setView] = useState("dashboard");
  const [role, setRole] = useState("comercial");
  const [selected, setSelected] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showUserRegister, setShowUserRegister] = useState(false);
  const [filter, setFilter] = useState("assigned");
  const [newUser, setNewUser] = useState({ name: "", email: "", area: "comercial" });
  const [userErrors, setUserErrors] = useState({});

  const roleData = ROLES[role];
  const assigned = complaints.filter(c => c.currentStep === role);
  const completed = complaints.filter(c => c.completedSteps.includes(role));
  const actionPlanItems = complaints.flatMap(c => c.actionPlan.map(item => ({ ...item, complaint: c })));
  const withActionPlans = actionPlanItems.length;
  const activeUsers = users.filter(u => u.active).length;

  const filtered = complaints.filter(c => {
    if (filter === "assigned") return c.currentStep === role;
    if (filter === "completed") return c.completedSteps.includes(role);
    if (filter === "action-plans") return c.actionPlan && c.actionPlan.length > 0;
    return true;
  });
  const filteredActionPlans = filter === "action-plans" ? actionPlanItems : [];

  const handleUpdate = (updated) => setComplaints(prev => prev.map(c => c.id === updated.id ? updated : c));
  const handleRegister = (nc) => setComplaints(prev => [nc, ...prev]);

  const validateUser = () => {
    const errors = {};
    if (!newUser.name.trim()) errors.name = "Nombre obligatorio";
    if (!newUser.email.trim()) errors.email = "Email obligatorio";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(newUser.email)) errors.email = "Email inválido";
    setUserErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUserRegister = () => {
    if (!validateUser()) return;
    setUsers(prev => [{
      id: `USR-${String(prev.length + 1).padStart(3, "0")}`,
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      area: newUser.area,
      active: true,
    }, ...prev]);
    setNewUser({ name: "", email: "", area: "comercial" });
    setUserErrors({});
    setShowUserRegister(false);
  };

  const handleUserAreaChange = (userId, areaId) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, area: areaId } : u));
  };

  useEffect(() => { document.title = `${roleData.label} · Cantol Reclamaciones`; }, [role, roleData.label]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F8FAFC; color: #111827; font-family: 'Plus Jakarta Sans', sans-serif; }
        ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: #F1F5F9; } ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }
        select option { background: #fff; color: #111827; }
        input::placeholder, textarea::placeholder { color: #9CA3AF; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#F8FAFC", paddingTop: 16 }}>
        {/* Top Nav */}
        <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "10px 32px", minHeight: 62, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 3px #0000000a" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: `linear-gradient(135deg, ${roleData.color}, ${roleData.color}bb)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "#fff", boxShadow: `0 2px 10px ${roleData.color}44`, transition: "all 0.3s" }}>
              {roleData.icon}
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#111827", lineHeight: 1.2 }}>
                Cantol <span style={{ color: roleData.color }}>Reclamaciones</span>
              </div>
              <div style={{ fontSize: 9, color: "#9CA3AF", fontWeight: 700, letterSpacing: 0.8 }}>SISTEMA DE GESTIÓN DE QUEJAS DE CLIENTES</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            {view === "dashboard" && <RoleSwitcher currentRole={role} onSwitch={r => { setRole(r); setFilter("assigned"); }} />}
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <button onClick={() => { setView("dashboard"); setFilter("assigned"); }} style={{ padding: "10px 16px", background: view === "dashboard" ? roleData.color : "#fff", border: `1px solid ${view === "dashboard" ? roleData.color : "#E5E7EB"}`, borderRadius: 8, color: view === "dashboard" ? "#fff" : "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                Reclamaciones
              </button>
              <button onClick={() => setView("users")} style={{ padding: "10px 16px", background: view === "users" ? roleData.color : "#fff", border: `1px solid ${view === "users" ? roleData.color : "#E5E7EB"}`, borderRadius: 8, color: view === "users" ? "#fff" : "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                Usuarios
              </button>
            </div>
            {view === "dashboard" && role === "comercial" && (
              <button onClick={() => setShowRegister(true)} style={{ padding: "10px 16px", background: ROLES.comercial.color, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer", boxShadow: `0 3px 10px ${ROLES.comercial.color}44`, whiteSpace: "nowrap" }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.88"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                + Nueva Reclamación
              </button>
            )}
            {view === "users" && (
              <button onClick={() => setShowUserRegister(true)} style={{ padding: "10px 16px", background: ROLES.comercial.color, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer", boxShadow: `0 3px 10px ${ROLES.comercial.color}44`, whiteSpace: "nowrap" }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.88"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                + Nuevo Usuario
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px" }}>
          <div style={{ marginBottom: 24 }}>
            {view === "dashboard" ? (
              <>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 3 }}>{roleData.icon} {roleData.label}</h1>
                <p style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 500 }}>Gestión de reclamaciones de clientes · Panel de control</p>
              </>
            ) : (
              <>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 3 }}>👥 Usuarios</h1>
                <p style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 500 }}>Gestión de usuarios y asignación de áreas.</p>
              </>
            )}
          </div>

          {view === "dashboard" ? (
            <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
              <StatCard label="Pendientes asignadas" value={assigned.length} color={roleData.color} />
              <StatCard label="Completadas por mi equipo" value={completed.length} color="#059669" />
              <StatCard label="Total en el sistema" value={complaints.length} color="#6B7280" />
            </div>
          ) : (
            <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
              <StatCard label="Usuarios activos" value={activeUsers} color="#059669" />
              <StatCard label="Total de usuarios" value={users.length} color="#7C3AED" />
              <StatCard label="Áreas disponibles" value={AREAS.length} color="#2563EB" />
            </div>
          )}

          {view === "dashboard" ? (
            <>
              {/* Filter tabs */}
              <div style={{ display: "flex", gap: 0, marginBottom: 16, borderBottom: "2px solid #E5E7EB" }}>
                {[
                  { key: "assigned", label: "Pendientes", count: assigned.length },
                  { key: "completed", label: "Completados", count: completed.length },
                  { key: "action-plans", label: "Planes de Acción", count: withActionPlans },
                  { key: "all", label: "Todos", count: complaints.length },
                ].map(({ key, label, count }) => (
                  <button key={key} onClick={() => setFilter(key)} style={{ padding: "10px 18px", background: "none", border: "none", borderBottom: `2px solid ${filter === key ? roleData.color : "transparent"}`, marginBottom: -2, color: filter === key ? roleData.color : "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 8 }}>
                    {label}
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "1px 7px", borderRadius: 20, background: filter === key ? roleData.color + "18" : "#F3F4F6", color: filter === key ? roleData.color : "#9CA3AF" }}>{count}</span>
                  </button>
                ))}
              </div>

              {/* List */}
              {filtered.length === 0 ? (
                <div style={{ textAlign: "center", padding: "64px 0", background: "#fff", borderRadius: 12, border: "1px solid #F3F4F6" }}>
                  <div style={{ fontSize: 32, marginBottom: 12, color: "#E5E7EB" }}>◎</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#9CA3AF", marginBottom: 6 }}>Sin reclamaciones en esta vista</div>
                  <div style={{ fontSize: 13, color: "#D1D5DB" }}>
                    {filter === "assigned" ? "No tienes tareas pendientes asignadas." : 
                     filter === "action-plans" ? "No hay reclamaciones con planes de acción." :
                     "Cambia el filtro para ver otras reclamaciones."}
                  </div>
                </div>
              ) : filter === "action-plans" ? (
                filteredActionPlans.map(item => (
                  <ActionPlanCard key={`${item.complaint.id}-${item.id}`} action={item} role={role} onOpen={setSelected} />
                ))
              ) : (
                filtered.map(c => <ComplaintCard key={c.id} complaint={c} role={role} onOpen={setSelected} />)
              )}
            </>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111827" }}>Usuarios</h2>
                  <p style={{ margin: "6px 0 0", fontSize: 13, color: "#9CA3AF", fontWeight: 500 }}>Registro de usuarios y asignación de áreas.</p>
                </div>
                <button onClick={() => setShowUserRegister(true)} style={{ padding: "10px 18px", background: ROLES.comercial.color, border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, cursor: "pointer", boxShadow: `0 3px 10px ${ROLES.comercial.color}44` }}>
                  + Nuevo Usuario
                </button>
              </div>

              <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 12, overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
                  <thead>
                    <tr style={{ background: "#F9FAFB", textAlign: "left" }}>
                      <th style={{ padding: "14px 18px", fontSize: 12, color: "#6B7280", fontWeight: 700 }}>ID</th>
                      <th style={{ padding: "14px 18px", fontSize: 12, color: "#6B7280", fontWeight: 700 }}>Nombre</th>
                      <th style={{ padding: "14px 18px", fontSize: 12, color: "#6B7280", fontWeight: 700 }}>Email</th>
                      <th style={{ padding: "14px 18px", fontSize: 12, color: "#6B7280", fontWeight: 700 }}>Área</th>
                      <th style={{ padding: "14px 18px", fontSize: 12, color: "#6B7280", fontWeight: 700 }}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id} style={{ borderTop: "1px solid #F3F4F6" }}>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: "#111827" }}>{user.id}</td>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: "#111827" }}>{user.name}</td>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: "#111827" }}>{user.email}</td>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: "#111827" }}>
                          <select value={user.area} onChange={e => handleUserAreaChange(user.id, e.target.value)} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "1px solid #E5E7EB", background: "#F9FAFB", color: "#111827" }}>
                            {AREAS.map(area => <option key={area.id} value={area.id}>{area.label}</option>)}
                          </select>
                        </td>
                        <td style={{ padding: "14px 18px", fontSize: 13, color: user.active ? "#16A34A" : "#F59E0B", fontWeight: 700 }}>{user.active ? "Activo" : "Inactivo"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {selected && <ComplaintModal complaint={selected} role={role} onClose={() => setSelected(null)} onUpdate={handleUpdate} />}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} onRegister={handleRegister} />}
      {showUserRegister && <UserRegisterModal newUser={newUser} setNewUser={setNewUser} errors={userErrors} onClose={() => setShowUserRegister(false)} onRegister={handleUserRegister} />}
    </>
  );
}
