export const ROLES = {
  comercial: { label: "Comercial", short: "Comercial", icon: "◈", color: "#2563EB" },
  experiencia: { label: "Experiencia del Cliente", short: "Experiencia", icon: "⬡", color: "#0891B2" },
  creditos: { label: "Créditos y Cobranzas", short: "Créditos", icon: "◉", color: "#059669" },
  calidad: { label: "Calidad", short: "Calidad", icon: "★", color: "#B45309" },
  almacen: { label: "Almacén", short: "Almacén", icon: "▣", color: "#7C3AED" },
};

export const WORKFLOW_STEPS = ["comercial", "experiencia", "creditos", "calidad", "almacen"];

export const STATUS_LABELS = {
  comercial: "Incidencia Registrada",
  experiencia: "Experiencia del Cliente",
  creditos: "Créditos y Cobranzas",
  calidad: "Revisión de Calidad",
  almacen: "Almacén",
  completed: "Completado",
};

export const ISSUE_TYPES = [
  "Producto defectuoso",
  "Artículo incorrecto enviado",
  "Embalaje dañado",
  "Artículos faltantes",
  "Calidad por debajo del estándar",
  "Otro",
];

export const SCENARIOS = [
  { id: "CANAL FERRETERO - LIMA", label: "CANAL FERRETERO - LIMA", startStep: "comercial" },
  { id: "CANAL FERRETERO - PROVINCIAS", label: "CANAL FERRETERO - PROVINCIAS", startStep: "comercial" },
  { id: "CANAL INSTITUCIONAL", label: "CANAL INSTITUCIONAL", startStep: "comercial" },
  { id: "CANAL RETAIL - CON PROMOTOR", label: "CANAL RETAIL - CON PROMOTOR", startStep: "comercial" },
  { id: "CANAL RETAIL - SIN PROMOTOR", label: "CANAL RETAIL - SIN PROMOTOR", startStep: "comercial" },
  { id: "FLUJO CANAL EXPORTACION ECUADOR", label: "FLUJO CANAL EXPORTACION ECUADOR", startStep: "comercial" },
  { id: "FLUJO INCIDENCIAS POR ERROR DE DESPACHO", label: "FLUJO INCIDENCIAS POR ERROR DE DESPACHO", startStep: "comercial" },
  { id: "FLUJO INCIDENCIAS POR ERROR DE PEDIDO", label: "FLUJO INCIDENCIAS POR ERROR DE PEDIDO", startStep: "comercial" },
];

export const SEED = [
  {
    id: "REC-001",
    clientName: "Constructora Andina S.A.",
    clientEmail: "operaciones@andina.pe",
    product: "Válvula Industrial X-200",
    orderRef: "ORD-9821",
    issueType: "Producto defectuoso",
    severity: "Alta",
    description: "El cliente recibió un lote de 50 válvulas con sellos defectuosos que provocan fugas de presión en la instalación.",
    createdAt: "2026-04-10T09:23:00Z",
    currentStep: "almacen",
    completedSteps: ["comercial", "experiencia"],
    notes: { comercial: "Incidencia registrada por J. Reyes.", experiencia: "Defecto confirmado, lote retirado del mercado." },
    externalCreditUrl: "",
    actionPlan: [
      { id: 1, text: "Inspeccionar lote completo de válvulas X-200", completed: false },
      { id: 2, text: "Implementar control de calidad adicional en línea de producción", completed: false },
      { id: 3, text: "Capacitar personal de control de calidad sobre sellos", completed: false },
    ],
  },
  {
    id: "REC-002",
    clientName: "BetaTech Soluciones",
    clientEmail: "ops@betatech.pe",
    product: "Módulo Sensor SM-88",
    orderRef: "ORD-9934",
    issueType: "Artículo incorrecto enviado",
    severity: "Media",
    description: "Pedido de 10 unidades SM-88 llegó como SM-66. El cliente necesita reemplazo con urgencia para no detener su línea de producción.",
    createdAt: "2026-04-11T14:05:00Z",
    currentStep: "creditos",
    completedSteps: ["comercial", "experiencia", "almacen"],
    notes: { comercial: "Etiquetado incorrecto confirmado.", experiencia: "Revisado manifiesto de envío.", almacen: "Artículos devueltos almacenados." },
    externalCreditUrl: "",
    actionPlan: [
      { id: 1, text: "Revisar proceso de picking y empaquetado", completed: false },
      { id: 2, text: "Implementar verificación doble en órdenes de envío", completed: false },
    ],
  },
  {
    id: "REC-003",
    clientName: "GlobalMed Perú",
    clientEmail: "suministros@globalmed.pe",
    product: "Kit de Esterilización K-40",
    orderRef: "ORD-10012",
    issueType: "Embalaje dañado",
    severity: "Baja",
    description: "15 kits llegaron con sellos exteriores rotos. El contenido no está afectado pero el cliente rechazó la entrega por protocolo sanitario.",
    createdAt: "2026-04-13T08:45:00Z",
    currentStep: "comercial",
    completedSteps: [],
    notes: {},
    externalCreditUrl: "",
    actionPlan: [],
  },
];

export const AREAS = [
  { id: "comercial", label: "Comercial" },
  { id: "experiencia", label: "Experiencia del Cliente" },
  { id: "creditos", label: "Créditos y Cobranzas" },
  { id: "calidad", label: "Calidad" },
  { id: "almacen", label: "Almacén" },
];

export const USERS_SEED = [
  { id: "USR-001", name: "Ana Torres", email: "ana.torres@cantol.com", area: "comercial", active: true },
  { id: "USR-002", name: "Luis Peña", email: "luis.pena@cantol.com", area: "calidad", active: true },
  { id: "USR-003", name: "María Soto", email: "maria.soto@cantol.com", area: "creditos", active: true },
];

export const SEVERITY_CONFIG = {
  Alta: { bg: "#FEF2F2", color: "#B91C1C", border: "#FECACA" },
  Media: { bg: "#FFFBEB", color: "#92400E", border: "#FDE68A" },
  Baja: { bg: "#F0FDF4", color: "#166534", border: "#BBF7D0" },
};

export const genId = () => "REC-" + String(Math.floor(Math.random() * 9000) + 1000);
export const fmt = (iso) => new Date(iso).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
