import { useEffect, useMemo, useState } from "react";

type Role = "Superadmin" | "Admin" | "Operativo";
type ModalType =
  | "none"
  | "goal"
  | "pause"
  | "cancel"
  | "contact"
  | "delegation"
  | "forgive"
  | "approve"
  | "manual-payment"
  | "close-incident"
  | "new-exception"
  | "user";

interface ClientItem {
  id: string;
  name: string;
  nif: string;
  address: string;
  country: string;
  currency: string;
  manager: string;
  status: string;
  tag: string;
  billed: string;
  due: string;
}

interface UserItem {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  status: "Activo" | "Bloqueado" | "Desactivado" | "Pendiente";
  assignedClients: string;
  lastAccess: string;
}

type TemplateCategory =
  | "Recordatorio preventivo"
  | "Factura vencida"
  | "Rebote"
  | "Confirmación de pago";

interface TemplateVersion {
  id: string;
  category: TemplateCategory;
  version: string;
  lang: "ES" | "EN";
  modifiedBy: string;
  date: string;
  status: "Actual" | "Archivada";
  subject: string;
  body: string;
}

const C = {
  ink: "#1E212B",
  orange: "#7C39EA",
  bg: "#F7F5FA",
};

const icons: Record<string, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  invoice: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </>
  ),
  quote: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M17 3h4v4M10 14 21 3" />
    </>
  ),
  repeat: (
    <>
      <path d="m17 1 4 4-4 4" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </>
  ),
  reconcile: (
    <>
      <path d="M20 7h-9M14 17H5M17 4l3 3-3 3M8 14l-3 3 3 3" />
    </>
  ),
  approve: (
    <>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  report: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 16 4-5 4 3 5-7" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.09A1.7 1.7 0 0 0 8.94 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.57 15 1.7 1.7 0 0 0 3 14H3v-4h.09A1.7 1.7 0 0 0 4.6 8.94a1.7 1.7 0 0 0-.34-1.88L4.2 7l2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.57 1.7 1.7 0 0 0 10 3V3h4v.09a1.7 1.7 0 0 0 1.06 1.51 1.7 1.7 0 0 0 1.88-.34L17 4.2 19.8 7l-.06.06A1.7 1.7 0 0 0 19.4 9 1.7 1.7 0 0 0 21 10h.09v4H21a1.7 1.7 0 0 0-1.6 1z" />
    </>
  ),
  audit: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </>
  ),
  star: (
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  close: (
    <>
      <path d="m18 6-12 12M6 6l12 12" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  check: <path d="m20 6-11 11-5-5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  filter: (
    <>
      <path d="M3 4h18l-7 8v6l-4 2v-8z" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4zM22 2 11 13" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {icons[name] || icons.invoice}
    </svg>
  );
}

function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "success" | "warning" | "danger" | "info" | "neutral" | "orange";
}) {
  const styles = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-700 border-amber-200",
    danger: "bg-red-50 text-red-700 border-red-200",
    info: "bg-blue-50 text-blue-700 border-blue-200",
    neutral: "bg-slate-100 text-slate-600 border-slate-200",
    orange: "bg-violet-50 text-violet-700 border-violet-200",
  };
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  disabled = false,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}) {
  const styles = {
    primary: "bg-[#7C39EA] text-white border-[#7C39EA] hover:bg-[#622486]",
    secondary: "bg-white text-[#252936] border-slate-300 hover:bg-slate-50",
    ghost: "bg-transparent text-slate-600 border-transparent hover:bg-slate-100",
    danger: "bg-red-600 text-white border-red-600 hover:bg-red-700",
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg border px-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${styles[variant]} ${className}`}
    >
      {icon && <Icon name={icon} size={16} />} {children}
    </button>
  );
}

const navMain = [
  ["dashboard", "Dashboard", "/dashboard"],
  ["users", "Clientes", "/clientes"],
  ["invoice", "Facturas", "/facturas"],
  ["quote", "Presupuestos", "/presupuestos"],
  ["repeat", "Facturación Recurrente", "/facturacion-recurrente"],
  ["reconcile", "Conciliación de Pagos", "/conciliacion"],
  ["approve", "Aprobaciones", "/aprobaciones", "6"],
  ["alert", "Incidencias", "/incidencias", "4"],
  ["report", "Informes y Gestoría", "/informes"],
  ["bell", "Notificaciones y Envíos", "/notificaciones"],
];
const navAdmin = [
  ["users", "Usuarios y Roles", "/admin/usuarios"],
  ["reconcile", "Asignaciones", "/admin/asignaciones"],
  ["invoice", "Plantillas", "/admin/plantillas"],
  ["settings", "Periodos Fiscales y Salud", "/admin/periodos-y-salud"],
];
const navGov = [
  ["settings", "Configuración Global", "/admin/configuracion"],
  ["audit", "Auditoría", "/admin/auditoria"],
];

const initialClientRows: ClientItem[] = [
  {
    id: "CL-1048",
    name: "Nébula Analytics, S.L.",
    nif: "B-88349172",
    address: "C/ Velázquez 86, 28006 Madrid",
    country: "España",
    currency: "EUR",
    manager: "Laura Méndez",
    status: "Activo",
    tag: "Estratégico",
    billed: "24.780,00 €",
    due: "4.235,00 €",
  },
  {
    id: "CL-1039",
    name: "Arrecife Studio, S.L.",
    nif: "B-76289341",
    address: "Passeig de Gràcia 42, 08007 Barcelona",
    country: "España",
    currency: "EUR",
    manager: "Carlos Ruiz",
    status: "Activo",
    tag: "Partner",
    billed: "18.400,00 €",
    due: "0,00 €",
  },
  {
    id: "CL-1022",
    name: "Logística Norte 360, S.A.",
    nif: "A-48192374",
    address: "Gran Vía 19, 48001 Bilbao",
    country: "España",
    currency: "EUR",
    manager: "Laura Méndez",
    status: "Pausado",
    tag: "Riesgo",
    billed: "31.240,00 €",
    due: "8.960,00 €",
  },
  {
    id: "CL-1017",
    name: "Verde Circular Coop.",
    nif: "F-09561238",
    address: "Av. de la Constitución 12, 41004 Sevilla",
    country: "España",
    currency: "EUR",
    manager: "Marta Soler",
    status: "Pendiente",
    tag: "Beta",
    billed: "6.720,00 €",
    due: "1.120,00 €",
  },
  {
    id: "CL-1008",
    name: "Atelier Costa Brava",
    nif: "B-67120938",
    address: "C/ Nou 15, 17001 Girona",
    country: "España",
    currency: "EUR",
    manager: "Carlos Ruiz",
    status: "Activo",
    tag: "—",
    billed: "12.340,00 €",
    due: "2.090,00 €",
  },
];

const initialUsers: UserItem[] = [
  {
    id: "USR-01",
    firstName: "Lucía",
    lastName: "Martín",
    email: "lucia@turbineh.com",
    role: "Superadmin",
    status: "Activo",
    assignedClients: "Todos",
    lastAccess: "Hoy, 10:42",
  },
  {
    id: "USR-02",
    firstName: "Carlos",
    lastName: "Ruiz",
    email: "carlos@turbineh.com",
    role: "Admin",
    status: "Activo",
    assignedClients: "34",
    lastAccess: "Hoy, 09:18",
  },
  {
    id: "USR-03",
    firstName: "Marta",
    lastName: "Soler",
    email: "marta@turbineh.com",
    role: "Operativo",
    status: "Activo",
    assignedClients: "18",
    lastAccess: "Ayer, 18:05",
  },
  {
    id: "USR-04",
    firstName: "Álvaro",
    lastName: "Gil",
    email: "alvaro@turbineh.com",
    role: "Operativo",
    status: "Bloqueado",
    assignedClients: "12",
    lastAccess: "10 dic 2026",
  },
];

const ALLOWED_TEMPLATE_VARS = [
  "empresa",
  "numero_factura",
  "importe",
  "vencimiento",
  "responsable",
  "enlace_soporte",
] as const;

const initialTemplates: TemplateVersion[] = [
  // Recordatorio preventivo
  {
    id: "TPL-101",
    category: "Recordatorio preventivo",
    version: "v8",
    lang: "ES",
    modifiedBy: "Lucía Martín",
    date: "14 dic 2026",
    status: "Actual",
    subject: "Recordatorio: próxima factura {numero_factura} de {empresa}",
    body: "Hola,\n\nTe recordamos que la factura {numero_factura} por importe de {importe} vence el próximo {vencimiento}.\n\nSi tienes cualquier consulta, contacta con {responsable} o visita {enlace_soporte}.\n\nUn saludo,\nEquipo TurbineH",
  },
  {
    id: "TPL-102",
    category: "Recordatorio preventivo",
    version: "v7",
    lang: "ES",
    modifiedBy: "Carlos Ruiz",
    date: "02 nov 2026",
    status: "Archivada",
    subject: "Aviso preventivo de vencimiento · {numero_factura}",
    body: "Estimado cliente de {empresa},\n\nSu factura {numero_factura} ({importe}) vencerá el {vencimiento}.\n\nAtentamente,\n{responsable}",
  },
  {
    id: "TPL-103",
    category: "Recordatorio preventivo",
    version: "v4",
    lang: "EN",
    modifiedBy: "Marta Soler",
    date: "18 oct 2026",
    status: "Actual",
    subject: "Upcoming invoice reminder: {numero_factura} ({empresa})",
    body: "Hello,\n\nThis is a friendly reminder that invoice {numero_factura} for {importe} is due on {vencimiento}.\n\nNeed help? Contact {responsable} or visit {enlace_soporte}.\n\nBest regards,\nTurbineH Team",
  },
  {
    id: "TPL-104",
    category: "Recordatorio preventivo",
    version: "v3",
    lang: "EN",
    modifiedBy: "Lucía Martín",
    date: "12 sep 2026",
    status: "Archivada",
    subject: "Invoice {numero_factura} due soon",
    body: "Hello {empresa},\n\nInvoice {numero_factura} ({importe}) is due on {vencimiento}.\n\nSupport: {enlace_soporte}",
  },

  // Factura vencida
  {
    id: "TPL-201",
    category: "Factura vencida",
    version: "v6",
    lang: "ES",
    modifiedBy: "Lucía Martín",
    date: "11 dic 2026",
    status: "Actual",
    subject: "Factura vencida {numero_factura} · Acción requerida ({empresa})",
    body: "Hola,\n\nConsta pendiente de abono la factura {numero_factura} por {importe}, vencida desde el {vencimiento}.\n\nPor favor, regulariza el pago o contacta con {responsable} a través de {enlace_soporte}.",
  },
  {
    id: "TPL-202",
    category: "Factura vencida",
    version: "v5",
    lang: "ES",
    modifiedBy: "Carlos Ruiz",
    date: "19 oct 2026",
    status: "Archivada",
    subject: "Reclamación de factura vencida {numero_factura}",
    body: "Estimados,\n\nLa factura {numero_factura} de {empresa} por {importe} superó su fecha de vencimiento ({vencimiento}).",
  },
  {
    id: "TPL-203",
    category: "Factura vencida",
    version: "v3",
    lang: "EN",
    modifiedBy: "Marta Soler",
    date: "05 nov 2026",
    status: "Actual",
    subject: "Overdue invoice {numero_factura} · {empresa}",
    body: "Hello,\n\nInvoice {numero_factura} for {importe} was due on {vencimiento} and remains unpaid.\n\nPlease contact {responsable} or visit {enlace_soporte}.",
  },

  // Rebote
  {
    id: "TPL-301",
    category: "Rebote",
    version: "v4",
    lang: "ES",
    modifiedBy: "Carlos Ruiz",
    date: "09 dic 2026",
    status: "Actual",
    subject: "Incidencia en la entrega de {numero_factura} · {empresa}",
    body: "Hola,\n\nNo hemos podido entregar la factura {numero_factura} ({importe}) al correo principal de {empresa}.\n\nPor favor, facilita un contacto alternativo a {responsable} o en {enlace_soporte}.",
  },
  {
    id: "TPL-302",
    category: "Rebote",
    version: "v3",
    lang: "ES",
    modifiedBy: "Lucía Martín",
    date: "14 sep 2026",
    status: "Archivada",
    subject: "Error de envío de factura {numero_factura}",
    body: "Se ha detectado un rebote al enviar la factura {numero_factura} de {empresa}.",
  },
  {
    id: "TPL-303",
    category: "Rebote",
    version: "v2",
    lang: "EN",
    modifiedBy: "Marta Soler",
    date: "01 nov 2026",
    status: "Actual",
    subject: "Delivery issue for invoice {numero_factura} · {empresa}",
    body: "Hello,\n\nWe could not deliver invoice {numero_factura} ({importe}) to {empresa}.\n\nPlease reach out to {responsable} via {enlace_soporte}.",
  },

  // Confirmación de pago
  {
    id: "TPL-401",
    category: "Confirmación de pago",
    version: "v5",
    lang: "ES",
    modifiedBy: "Lucía Martín",
    date: "15 dic 2026",
    status: "Actual",
    subject: "Pago recibido · Factura {numero_factura} ({empresa})",
    body: "Hola,\n\nConfirmamos la recepción del pago de {importe} correspondiente a la factura {numero_factura} de {empresa} (vencimiento {vencimiento}).\n\nGracias por confiar en nosotros.\n{responsable} · {enlace_soporte}",
  },
  {
    id: "TPL-402",
    category: "Confirmación de pago",
    version: "v4",
    lang: "ES",
    modifiedBy: "Marta Soler",
    date: "20 oct 2026",
    status: "Archivada",
    subject: "Confirmación de cobro {numero_factura}",
    body: "Hemos recibido el importe de {importe} para la factura {numero_factura} de {empresa}.",
  },
  {
    id: "TPL-403",
    category: "Confirmación de pago",
    version: "v2",
    lang: "EN",
    modifiedBy: "Carlos Ruiz",
    date: "28 nov 2026",
    status: "Actual",
    subject: "Payment confirmation · Invoice {numero_factura} ({empresa})",
    body: "Hello,\n\nWe confirm receipt of {importe} for invoice {numero_factura} ({empresa}).\n\nThank you!\n{responsable} · {enlace_soporte}",
  },
];

const invoiceRows = [
  {
    n: "FT-2026-1048",
    client: "Nébula Analytics, S.L.",
    date: "03 dic 2026",
    due: "02 ene 2027",
    total: "4.235,00 €",
    status: "Vencida",
    type: "Recurrente",
  },
  {
    n: "FT-2026-1047",
    client: "Arrecife Studio, S.L.",
    date: "02 dic 2026",
    due: "01 ene 2027",
    total: "2.890,00 €",
    status: "Pagada",
    type: "Ordinaria",
  },
  {
    n: "FT-2026-1046",
    client: "Logística Norte 360, S.A.",
    date: "01 dic 2026",
    due: "31 dic 2026",
    total: "8.960,00 €",
    status: "Parcial",
    type: "Recurrente",
  },
  {
    n: "FT-2026-1045",
    client: "Verde Circular Coop.",
    date: "29 nov 2026",
    due: "29 dic 2026",
    total: "1.120,00 €",
    status: "Emitida",
    type: "Ordinaria",
  },
  {
    n: "FT-2026-1044",
    client: "Atelier Costa Brava",
    date: "27 nov 2026",
    due: "27 dic 2026",
    total: "2.090,00 €",
    status: "Borrador",
    type: "Rectificativa",
  },
];

function statusTone(s: string): "success" | "warning" | "danger" | "info" | "neutral" {
  if (
    ["Activo", "Activa", "Pagada", "Entregado", "Aprobada", "Total", "Cerrada", "Abierto"].some(
      (x) => s.includes(x),
    )
  )
    return "success";
  if (
    ["Vencida", "Rebote", "Crítica", "Bloqueado", "Rechazada", "Doble", "Desactivado"].some((x) =>
      s.includes(x),
    )
  )
    return "danger";
  if (["Pendiente", "Pausado", "Pausada", "Parcial", "Discrepancia"].some((x) => s.includes(x)))
    return "warning";
  if (["Borrador", "Emitida", "Enviado", "Abierta", "Actual"].some((x) => s.includes(x)))
    return "info";
  return "neutral";
}

function AppLogo({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-white/95 p-1 shadow-[0_5px_16px_rgba(0,0,0,.2)]" : ""}`}
      >
        <img src="/logo-morado.svg" alt="FacTurbineH" className="h-full w-full object-contain" />
      </span>
      <div className={`text-lg font-bold tracking-tight ${dark ? "text-white" : "text-[#1E212B]"}`}>
        Fac<span className="text-[#7C39EA]">Turbine</span>H
      </div>
    </div>
  );
}

function Sidebar({
  route,
  role,
  collapsed,
  mobileOpen,
  onNavigate,
  onClose,
  onToggle,
}: {
  route: string;
  role: Role;
  collapsed: boolean;
  mobileOpen: boolean;
  onNavigate: (r: string) => void;
  onClose: () => void;
  onToggle: () => void;
}) {
  const item = (n: string[]) => {
    const [icon, label, path, count] = n;
    const active = route === path || (path !== "/dashboard" && route.startsWith(path + "/"));
    return (
      <button
        key={path}
        onClick={() => {
          onNavigate(path);
          onClose();
        }}
        title={collapsed ? label : ""}
        className={`group relative flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition ${active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}
      >
        {active && <span className="absolute -left-0.5 h-5 w-1 rounded-r-full bg-[#7C39EA]" />}
        <Icon
          name={icon}
          size={17}
          className={active ? "text-[#7C39EA]" : "text-slate-500 group-hover:text-slate-300"}
        />
        {!collapsed && (
          <>
            <span className="truncate">{label}</span>
            {count && (
              <span
                className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold ${active ? "bg-[#7C39EA] text-white" : "bg-slate-700 text-slate-300"}`}
              >
                {count}
              </span>
            )}
          </>
        )}
      </button>
    );
  };
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#24122E] transition-all duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "lg:w-[76px]" : "lg:w-[248px]"} w-[248px]`}
    >
      <div
        className={`flex h-[68px] items-center border-b border-white/8 ${collapsed ? "justify-center" : "justify-between px-5"}`}
      >
        {!collapsed ? (
          <AppLogo dark />
        ) : (
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 p-1 shadow-lg">
            <img
              src="/logo-morado.svg"
              alt="FacTurbineH"
              className="h-full w-full object-contain"
            />
          </span>
        )}
        <button onClick={onClose} className="text-slate-400 lg:hidden">
          <Icon name="close" />
        </button>
      </div>
      <nav className="scrollbar flex-1 space-y-1 overflow-y-auto px-2.5 py-4">
        {navMain.map(item)}
        {role !== "Operativo" && (
          <>
            <div
              className={`pb-1 pt-5 text-[10px] font-bold uppercase tracking-[.16em] text-slate-600 ${collapsed ? "text-center" : ""}`}
            >
              {collapsed ? "•••" : "Administración"}
            </div>
            {navAdmin.map(item)}
          </>
        )}
        {role === "Superadmin" && (
          <>
            <div
              className={`pb-1 pt-5 text-[10px] font-bold uppercase tracking-[.16em] text-slate-600 ${collapsed ? "text-center" : ""}`}
            >
              {collapsed ? "•••" : "Gobierno"}
            </div>
            {navGov.map(item)}
          </>
        )}
      </nav>
      <div className="border-t border-white/8 p-3">
        <div
          className={`flex items-center gap-3 rounded-xl bg-white/5 p-2.5 ${collapsed ? "justify-center" : ""}`}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-violet-600 text-xs font-bold text-white">
            LM
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">Lucía Martín</p>
              <p className="truncate text-[10px] text-slate-500">TurbineH Finance</p>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className="mt-2 hidden h-8 w-full items-center justify-center gap-2 rounded-lg text-xs text-slate-500 hover:bg-white/5 hover:text-white lg:flex"
        >
          <Icon name="chevron" size={15} className={collapsed ? "" : "rotate-180"} />
          {!collapsed && "Contraer menú"}
        </button>
      </div>
    </aside>
  );
}

function Topbar({
  role,
  setRole,
  onMenu,
  onNavigate,
  openDrawer,
  setOpenDrawer,
}: {
  role: Role;
  setRole: (r: Role) => void;
  onMenu: () => void;
  onNavigate: (r: string) => void;
  openDrawer: string;
  setOpenDrawer: (s: string) => void;
}) {
  const [profile, setProfile] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-6">
      <button onClick={onMenu} className="mr-1 text-slate-600 lg:hidden">
        <Icon name="menu" />
      </button>
      <div className="relative hidden max-w-xl flex-1 md:block">
        <Icon
          name="search"
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          className="h-10 w-full rounded-lg border border-slate-200 bg-[#F7F8FA] pl-10 pr-4 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
          placeholder="Buscar cliente, NIF, factura o presupuesto..."
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
          ⌘ K
        </span>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={() => setOpenDrawer(openDrawer === "favorites" ? "" : "favorites")}
          className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 sm:flex"
        >
          <Icon name="star" size={15} /> Favoritos y recientes
        </button>
        <button
          onClick={() => setOpenDrawer(openDrawer === "notifications" ? "" : "notifications")}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
        >
          <Icon name="bell" size={17} />
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
            5
          </span>
        </button>
        <label className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1 pl-2.5 xl:flex">
          <span className="text-[11px] font-semibold text-slate-500">Vista de Rol:</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="rounded-md border-0 bg-white py-1.5 pl-2 pr-7 text-xs font-bold text-[#1E212B] shadow-sm outline-none"
          >
            <option>Superadmin</option>
            <option>Admin</option>
            <option>Operativo</option>
          </select>
        </label>
        <div className="relative">
          <button
            onClick={() => setProfile(!profile)}
            className="flex h-9 items-center gap-2 rounded-lg pl-1 pr-2 hover:bg-slate-50"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E212B] text-[11px] font-bold text-white">
              LM
            </div>
            <span className="hidden text-xs font-semibold text-slate-700 2xl:block">
              Lucía Martín
            </span>
          </button>
          {profile && (
            <div className="absolute right-0 top-12 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="text-xs font-bold">Lucía Martín</p>
                <p className="text-[11px] text-slate-500">lucia@turbineh.com</p>
              </div>
              <button
                onClick={() => {
                  onNavigate("/perfil");
                  setProfile(false);
                }}
                className="mt-1 w-full rounded-lg px-3 py-2 text-left text-xs font-medium hover:bg-slate-50"
              >
                Preferencias personales
              </button>
              <button
                onClick={() => onNavigate("/login")}
                className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Drawer({
  type,
  onClose,
  onNavigate,
}: {
  type: string;
  onClose: () => void;
  onNavigate: (s: string) => void;
}) {
  if (!type) return null;
  const favorites = type === "favorites";
  const rows = favorites
    ? [
        ["Nébula Analytics, S.L.", "Favorito · CL-1048"],
        ["Arrecife Studio, S.L.", "Favorito · CL-1039"],
        ["Logística Norte 360", "Visitado hace 12 min"],
        ["Verde Circular Coop.", "Visitado ayer"],
      ]
    : [
        ["@Carlos te mencionó", "Incidencia INC-0268 · hace 8 min"],
        ["Rebote de email", "Factura FT-2026-1048 · hace 24 min"],
        ["ZIP de gestoría listo", "Q4 2026 · hace 1 h"],
        ["Pago sin conciliar", "Revolut · 4.235,00 €"],
        ["Revisión anual pendiente", "Nébula Analytics, S.L."],
      ];
  return (
    <>
      <button
        aria-label="Cerrar"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-slate-950/15 backdrop-blur-[1px]"
      />
      <aside className="fixed bottom-0 right-0 top-[68px] z-50 w-full max-w-[390px] border-l border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h3 className="text-sm font-bold text-[#1E212B]">
              {favorites ? "Favoritos y recientes" : "Notificaciones internas"}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {favorites ? "Tu acceso rápido personal" : "5 novedades sin leer"}
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="p-3">
          {rows.map((r, i) => (
            <button
              key={r[0]}
              onClick={() => {
                onNavigate(
                  favorites
                    ? "/clientes/CL-1048"
                    : i === 1
                      ? "/facturas/FT-2026-1048"
                      : i === 3
                        ? "/conciliacion"
                        : "/notificaciones",
                );
                onClose();
              }}
              className="flex w-full items-start gap-3 rounded-xl p-3 text-left hover:bg-slate-50"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${i === 1 ? "bg-red-50 text-red-600" : "bg-violet-50 text-violet-600"}`}
              >
                <Icon name={favorites ? "star" : i === 2 ? "download" : "bell"} size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">{r[0]}</p>
                <p className="mt-1 text-[11px] text-slate-500">{r[1]}</p>
              </div>
              {!favorites && i < 2 && (
                <span className="ml-auto mt-1 h-2 w-2 rounded-full bg-[#7C39EA]" />
              )}
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}

function PageHeader({
  title,
  eyebrow,
  subtitle,
  actions,
  onNavigate,
}: {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onNavigate?: (s: string) => void;
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        {eyebrow && (
          <button
            onClick={() => onNavigate?.(eyebrow)}
            className="mb-2 flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-violet-600"
          >
            <Icon name="chevron" size={13} className="rotate-180" /> Volver
          </button>
        )}
        <h1 className="text-[25px] font-bold tracking-tight text-[#1E212B]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,.03)] ${className}`}
    >
      {children}
    </div>
  );
}

function Metric({
  label,
  value,
  delta,
  icon,
  tone = "orange",
  onClick,
}: {
  label: string;
  value: string;
  delta?: string;
  icon?: string;
  tone?: string;
  onClick?: () => void;
}) {
  const color =
    tone === "red"
      ? "bg-red-50 text-red-600"
      : tone === "green"
        ? "bg-emerald-50 text-emerald-600"
        : tone === "blue"
          ? "bg-blue-50 text-blue-600"
          : "bg-violet-50 text-violet-600";
  return (
    <button
      onClick={onClick}
      className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        {icon && (
          <span className={`rounded-lg p-2 ${color}`}>
            <Icon name={icon} size={15} />
          </span>
        )}
      </div>
      <p className="mt-2 text-[22px] font-bold tabular-nums tracking-tight text-[#1E212B]">
        {value}
      </p>
      {delta && (
        <p
          className={`mt-1 text-[11px] font-medium ${delta.startsWith("+") ? "text-emerald-600" : "text-slate-500"}`}
        >
          {delta}
        </p>
      )}
    </button>
  );
}

function Tabs({
  items,
  active,
  setActive,
}: {
  items: string[];
  active: string;
  setActive: (s: string) => void;
}) {
  return (
    <div className="scrollbar flex gap-1 overflow-x-auto border-b border-slate-200 px-1">
      {items.map((x) => (
        <button
          key={x}
          onClick={() => setActive(x)}
          className={`relative whitespace-nowrap px-3 py-3 text-xs font-semibold transition ${active === x ? "text-[#1E212B]" : "text-slate-500 hover:text-slate-800"}`}
        >
          {x}
          {active === x && <span className="absolute inset-x-2 bottom-0 h-0.5 bg-[#7C39EA]" />}
        </button>
      ))}
    </div>
  );
}

function Dashboard({
  role,
  nav,
  modal,
}: {
  role: Role;
  nav: (s: string) => void;
  modal: (m: ModalType) => void;
}) {
  const [period, setPeriod] = useState("Mes");
  const daily = [
    ["Facturas por vencer", "12", "En los próximos 5 días", "clock", "/facturas"],
    ["Facturas vencidas", "8", "23.680,40 € pendientes", "invoice", "/facturas"],
    ["Cobros por conciliar", "6", "14.230,00 € recibidos", "reconcile", "/conciliacion"],
    ["Rebotes de entrega", "3", "Requieren contacto alternativo", "bell", "/notificaciones"],
    ["Incidencias abiertas", "4", "1 de prioridad crítica", "alert", "/incidencias"],
    ["Solicitudes pendientes", "6", "2 próximas a vencer", "approve", "/aprobaciones"],
    ["Revisiones anuales", "9", "3 sin datos verificados", "report", "/clientes/revision-anual"],
  ];
  return (
    <div>
      <PageHeader
        title={`Buenos días, Lucía`}
        subtitle="Aquí tienes el estado operativo de TurbineH para hoy, 16 de diciembre de 2026."
        actions={
          <Button variant="secondary" icon="download">
            Exportar resumen
          </Button>
        }
      />
      <div className="mb-6 flex gap-3 overflow-x-auto pb-1">
        <button
          onClick={() => nav("/clientes/CL-1048")}
          className="flex min-w-[220px] items-center gap-3 rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50 to-white p-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E212B] text-xs font-bold text-white">
            NA
          </span>
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-wide text-violet-600">
              Cliente favorito
            </span>
            <span className="text-xs font-semibold">Nébula Analytics</span>
          </span>
          <Icon name="chevron" size={14} className="ml-auto text-violet-500" />
        </button>
        <button
          onClick={() => nav("/clientes/CL-1039")}
          className="flex min-w-[220px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
            AS
          </span>
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-wide text-slate-400">
              Visto recientemente
            </span>
            <span className="text-xs font-semibold">Arrecife Studio</span>
          </span>
          <Icon name="chevron" size={14} className="ml-auto text-slate-400" />
        </button>
      </div>
      <div className="mb-7">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#1E212B]">Trabajo diario</h2>
          <span className="text-xs text-slate-400">Actualizado hace 2 min</span>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-7">
          {daily.map((d, i) => (
            <button
              key={d[0]}
              onClick={() => nav(d[4])}
              className="group rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-violet-200 hover:shadow-md"
            >
              <div
                className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${i === 1 || i === 3 ? "bg-red-50 text-red-600" : i === 2 ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-600"}`}
              >
                <Icon name={d[3]} size={15} />
              </div>
              <p className="text-[11px] font-semibold leading-tight text-slate-500">{d[0]}</p>
              <p className="mt-2 text-xl font-bold tabular-nums text-[#1E212B]">{d[1]}</p>
              <p className="mt-1 text-[10px] leading-tight text-slate-400">{d[2]}</p>
            </button>
          ))}
        </div>
      </div>
      {role === "Operativo" ? (
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Icon name="lock" />
            </span>
            <div>
              <h3 className="text-sm font-bold">Vista operativa activa</h3>
              <p className="mt-1 text-xs text-slate-500">
                Los indicadores financieros globales están ocultos para este rol. Puedes consultar
                tus 18 clientes asignados.
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <>
          <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-sm font-bold text-[#1E212B]">Dashboard financiero</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Consolidado de todas las entidades emisoras
              </p>
            </div>
            <div className="flex gap-2">
              <div className="flex rounded-lg border border-slate-200 bg-white p-1">
                {["Semana", "Mes", "Trimestre", "Año"].map((p) => (
                  <button
                    onClick={() => setPeriod(p)}
                    key={p}
                    className={`rounded-md px-3 py-1.5 text-[11px] font-semibold ${period === p ? "bg-[#1E212B] text-white" : "text-slate-500"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button className="rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold">
                EUR
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
            <Metric
              label="Facturado"
              value="184.520 €"
              delta="+12,4% vs. mes anterior"
              tone="blue"
            />
            <Metric label="Cobrado" value="142.860 €" delta="+8,1% vs. mes anterior" tone="green" />
            <Metric label="Pendiente" value="41.660 €" delta="22,6% de lo facturado" />
            <Metric label="Vencido" value="23.680 €" delta="8 facturas" tone="red" />
            <Metric
              label="Tiempo medio cobro"
              value="18,4 días"
              delta="-2,3 días este mes"
              tone="green"
            />
            <Metric label="Previsión MRR" value="167.200 €" delta="+4,2% proyectado" />
          </div>
          <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-bold">Ingresos vs. cobros</h3>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Evolución de los últimos 8 meses · EUR
                  </p>
                </div>
                <div className="flex gap-3 text-[10px] text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-full bg-[#7C39EA]" />
                    Facturado
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-full bg-[#1E212B]" />
                    Cobrado
                  </span>
                </div>
              </div>
              <Chart />
            </Card>
            <Card className="p-5">
              <div className="flex justify-between">
                <div>
                  <h3 className="text-sm font-bold">Objetivo de facturación</h3>
                  <p className="mt-1 text-[11px] text-slate-500">Diciembre 2026</p>
                </div>
                <button
                  onClick={() => modal("goal")}
                  className="text-[11px] font-bold text-violet-600"
                >
                  Configurar objetivo
                </button>
              </div>
              <div className="mt-6 flex items-end justify-between">
                <p className="text-2xl font-bold tabular-nums">184.520 €</p>
                <p className="text-xs text-slate-500">de 220.000 €</p>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[84%] rounded-full bg-[#7C39EA]" />
              </div>
              <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-500">
                <span>84% completado</span>
                <span>35.480 € restantes</span>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs font-bold">Clientes con mayor deuda</p>
                {[
                  ["Logística Norte 360", "8.960 €", "/clientes/CL-1022"],
                  ["Nébula Analytics", "4.235 €", "/clientes/CL-1048"],
                  ["Atelier Costa Brava", "2.090 €", "/clientes/CL-1008"],
                ].map((r) => (
                  <button
                    onClick={() => nav(r[2])}
                    key={r[0]}
                    className="flex w-full justify-between border-b border-slate-50 py-2.5 text-[11px] last:border-0"
                  >
                    <span className="font-medium text-slate-600">{r[0]}</span>
                    <span className="font-bold tabular-nums">{r[1]}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

function Chart() {
  const vals = [42, 48, 44, 61, 57, 73, 69, 84];
  const vals2 = [34, 42, 40, 51, 55, 64, 67, 76];
  return (
    <div className="relative mt-6 h-[210px]">
      <div className="absolute inset-0 flex flex-col justify-between">
        {[200, 150, 100, 50, 0].map((v) => (
          <div key={v} className="flex items-center gap-2">
            <span className="w-7 text-right text-[9px] tabular-nums text-slate-400">{v}k</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-5 left-10 right-2 top-1 flex items-end justify-around gap-3">
        {vals.map((v, i) => (
          <div key={i} className="group flex h-full flex-1 items-end justify-center gap-1">
            <div
              style={{ height: `${v}%` }}
              className="w-[35%] rounded-t bg-[#7C39EA] transition group-hover:bg-[#622486]"
            />
            <div style={{ height: `${vals2[i]}%` }} className="w-[35%] rounded-t bg-[#1E212B]" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-10 right-2 flex justify-around text-[9px] text-slate-400">
        {["May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"].map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
    </div>
  );
}

function FilterBar({
  search = "Buscar por nombre, NIF o identificador...",
  searchValue,
  onSearchChange,
  children,
}: {
  search?: string;
  searchValue?: string;
  onSearchChange?: (v: string) => void;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-slate-200 bg-white p-4 lg:flex-row">
      <div className="relative min-w-0 flex-1">
        <Icon
          name="search"
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={searchValue}
          onChange={onSearchChange ? (e) => onSearchChange(e.target.value) : undefined}
          className="h-9 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-xs outline-none focus:border-violet-400"
          placeholder={search}
        />
      </div>
      {children}
      <Button variant="secondary" icon="filter">
        Más filtros
      </Button>
    </div>
  );
}

function Clients({
  nav,
  role,
  clients,
}: {
  nav: (s: string) => void;
  role: Role;
  clients: ClientItem[];
}) {
  const [tab, setTab] = useState("Todos");
  const [stars, setStars] = useState<string[]>(["CL-1048", "CL-1039"]);
  const filteredClients = useMemo(() => {
    if (tab === "Favoritos") return clients.filter((c) => stars.includes(c.id));
    if (tab === "Pausados / Baja")
      return clients.filter((c) => c.status === "Pausado" || c.status === "Baja");
    return clients;
  }, [clients, tab, stars]);

  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Gestiona el ciclo de vida, la relación comercial y la situación financiera."
        actions={
          <>
            <Button variant="secondary" onClick={() => nav("/clientes/duplicados")}>
              Detección de duplicados
            </Button>
            <Button variant="secondary" onClick={() => nav("/clientes/revision-anual")}>
              Revisión anual
            </Button>
            <Button icon="plus" onClick={() => nav("/clientes/nuevo")}>
              Alta de cliente
            </Button>
          </>
        }
      />
      <Card className="overflow-hidden">
        <Tabs
          items={["Todos", "Favoritos", "Recientes", "Revisión anual", "Pausados / Baja"]}
          active={tab}
          setActive={setTab}
        />
        <FilterBar>
          <select className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600">
            <option>Estado comercial</option>
          </select>
          <select className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600">
            <option>Responsable</option>
          </select>
          <select className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600">
            <option>Etiquetas</option>
          </select>
        </FilterBar>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-10"></th>
                <th>Cliente</th>
                <th>NIF / CIF</th>
                <th>Estado</th>
                <th>Responsable</th>
                <th>Etiqueta</th>
                <th className="text-right">Facturado YTD</th>
                <th className="text-right">Pendiente</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((r) => (
                <tr key={r.id} onClick={() => nav("/clientes/" + r.id)} className="cursor-pointer">
                  <td onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() =>
                        setStars((s) =>
                          s.includes(r.id) ? s.filter((x) => x !== r.id) : [...s, r.id],
                        )
                      }
                      className={stars.includes(r.id) ? "text-amber-500" : "text-slate-300"}
                    >
                      <Icon
                        name="star"
                        size={16}
                        className={stars.includes(r.id) ? "fill-current" : ""}
                      />
                    </button>
                  </td>
                  <td>
                    <div className="font-semibold text-slate-800">{r.name}</div>
                    <div className="mt-0.5 text-[10px] text-slate-400">
                      {r.id} · {r.country}
                    </div>
                  </td>
                  <td className="tabular-nums">{r.nif}</td>
                  <td>
                    <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                  </td>
                  <td>{r.manager}</td>
                  <td>
                    <Badge>{r.tag}</Badge>
                  </td>
                  <td className="text-right font-medium tabular-nums">{r.billed}</td>
                  <td
                    className={`text-right font-bold tabular-nums ${r.due !== "0,00 €" ? "text-red-600" : "text-slate-600"}`}
                  >
                    {r.due}
                  </td>
                  <td>
                    <Icon name="chevron" size={15} className="text-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination count={`${filteredClients.length} clientes`} />
      </Card>
      {role === "Operativo" && (
        <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <Icon name="lock" size={13} /> Mostrando únicamente tus clientes asignados. La
          auto-asignación está deshabilitada para tu rol.
        </p>
      )}
    </div>
  );
}

function Pagination({ count = "48 resultados" }: { count?: string }) {
  return (
    <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3">
      <p className="text-[11px] text-slate-500">Mostrando 1–5 de {count}</p>
      <div className="flex gap-1">
        <button className="rounded-md border border-slate-200 px-2 py-1 text-[11px] text-slate-400">
          Anterior
        </button>
        <button className="rounded-md bg-[#1E212B] px-2.5 py-1 text-[11px] text-white">1</button>
        <button className="rounded-md border border-slate-200 px-2.5 py-1 text-[11px]">2</button>
        <button className="rounded-md border border-slate-200 px-2 py-1 text-[11px]">
          Siguiente
        </button>
      </div>
    </div>
  );
}

function NewClient({ nav }: { nav: (s: string) => void }) {
  const [step, setStep] = useState(1);
  const [noProration, setNoProration] = useState(false);
  const steps = ["Fiscal y comercial", "Tarifa y prorrateo", "Contacto principal"];
  return (
    <div>
      <PageHeader
        title="Alta de cliente"
        eyebrow="/clientes"
        onNavigate={nav}
        subtitle="Completa los datos esenciales. Podrás guardar la ficha pendiente de activación."
      />
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex items-center rounded-xl border border-slate-200 bg-white p-4">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center last:flex-none">
              <button onClick={() => setStep(i + 1)} className="flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${step >= i + 1 ? "bg-[#7C39EA] text-white" : "bg-slate-100 text-slate-400"}`}
                >
                  {step > i + 1 ? <Icon name="check" size={13} /> : i + 1}
                </span>
                <span
                  className={`hidden text-xs font-semibold md:block ${step === i + 1 ? "text-slate-800" : "text-slate-400"}`}
                >
                  {s}
                </span>
              </button>
              {i < 2 && <span className="mx-3 h-px flex-1 bg-slate-200" />}
            </div>
          ))}
        </div>
        <Card>
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div>
              <h2 className="text-sm font-bold">{steps[step - 1]}</h2>
              <p className="mt-1 text-xs text-slate-500">
                {step === 1
                  ? "Identificación legal y condiciones comerciales"
                  : step === 2
                    ? "Configura el plan y el inicio de facturación"
                    : "Persona responsable y canales autorizados"}
              </p>
            </div>
            <Badge tone="success">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Borrador guardado
            </Badge>
          </div>
          <div className="p-6">
            {step === 1 && (
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Razón social" required placeholder="Ej. Nébula Analytics, S.L." />
                <Field label="Nombre comercial" optional placeholder="Ej. Nébula" />
                <div>
                  <Field label="NIF / CIF" required defaultValue="B-88349172" />
                  <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                    <b>Posible duplicado detectado.</b> Coincide el NIF con una ficha existente.{" "}
                    <button
                      onClick={() => nav("/clientes/duplicados")}
                      className="font-bold underline"
                    >
                      Ver coincidencia
                    </button>
                  </div>
                </div>
                <Field label="Domicilio fiscal" required placeholder="Calle, número, ciudad y CP" />
                <Field
                  label="País"
                  required
                  type="select"
                  options={["España", "Portugal", "Francia"]}
                />
                <Field
                  label="Moneda"
                  required
                  type="select"
                  options={["EUR — Euro", "USD — Dólar estadounidense", "GBP — Libra"]}
                />
                <Field
                  label="Vencimiento por defecto"
                  required
                  type="select"
                  options={["30 días", "15 días", "60 días"]}
                />
                <Field label="Etiquetas" optional placeholder="Estratégico, Partner..." />
              </div>
            )}
            {step === 2 && (
              <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
                <div className="space-y-5">
                  <Field
                    label="Plan / Tarifa"
                    required
                    type="select"
                    options={[
                      "Growth — 2.400 €/mes",
                      "Scale — 4.200 €/mes",
                      "Essential — 1.200 €/mes",
                    ]}
                  />
                  <Field label="Fecha de inicio del servicio" required defaultValue="16/12/2026" />
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4">
                    <input
                      type="checkbox"
                      checked={noProration}
                      onChange={(e) => setNoProration(e.target.checked)}
                      className="mt-0.5 accent-violet-500"
                    />
                    <span>
                      <span className="block text-xs font-bold">No cobrar prorrateo</span>
                      <span className="mt-1 block text-[11px] text-slate-500">
                        La primera factura se emitirá el 1 de enero de 2027.
                      </span>
                    </span>
                  </label>
                </div>
                <div className="rounded-xl bg-[#1E212B] p-5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Vista previa del prorrateo
                  </p>
                  <p className="mt-4 text-3xl font-bold tabular-nums">
                    {noProration ? "0,00 €" : "1.238,71 €"}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {noProration ? "Inicio de cobro: 01/01/2027" : "16 días restantes de 31"}
                  </p>
                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Tarifa mensual</span>
                      <span className="tabular-nums">2.400,00 €</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Base prorrateada</span>
                      <span className="tabular-nums">{noProration ? "0,00 €" : "1.238,71 €"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">IVA (21%)</span>
                      <span className="tabular-nums">{noProration ? "0,00 €" : "260,13 €"}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Nombre y apellidos" required placeholder="Nombre completo" />
                <Field label="Cargo" optional placeholder="Ej. Directora financiera" />
                <Field label="Email corporativo" required placeholder="nombre@empresa.com" />
                <Field label="Teléfono" optional placeholder="+34 600 000 000" />
                <div className="md:col-span-2">
                  <p className="mb-2 text-xs font-bold text-slate-700">Canales autorizados</p>
                  <div className="flex gap-3">
                    <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs">
                      <input type="checkbox" defaultChecked className="accent-violet-500" /> Email
                    </label>
                    <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs">
                      <input type="checkbox" className="accent-violet-500" /> WhatsApp
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-between border-t border-slate-200 px-6 py-4">
            <Button
              variant="secondary"
              onClick={() => (step === 1 ? nav("/clientes") : setStep(step - 1))}
            >
              {step === 1 ? "Cancelar" : "Anterior"}
            </Button>
            <div className="flex gap-2">
              {step === 3 && (
                <Button variant="secondary" onClick={() => nav("/clientes")}>
                  Guardar pendiente
                </Button>
              )}
              <Button onClick={() => (step < 3 ? setStep(step + 1) : nav("/clientes/CL-1048"))}>
                {step < 3 ? "Continuar" : "Crear y activar cliente"} <Icon name="arrow" size={15} />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  optional,
  placeholder,
  defaultValue,
  value,
  onChange,
  disabled = false,
  type = "text",
  options = [],
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (val: string) => void;
  disabled?: boolean;
  type?: string;
  options?: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
        {label}
        {required && (
          <span className="rounded bg-violet-50 px-1.5 py-0.5 text-[9px] uppercase text-violet-600">
            Obligatorio
          </span>
        )}
        {optional && (
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] uppercase text-slate-400">
            Opcional
          </span>
        )}
      </span>
      {type === "select" ? (
        <select
          disabled={disabled}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-violet-400 disabled:bg-slate-50 disabled:text-slate-500"
        >
          {options.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      ) : (
        <input
          disabled={disabled}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          placeholder={placeholder}
          type={type}
          className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none placeholder:text-slate-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-50 disabled:bg-slate-50 disabled:text-slate-500"
        />
      )}
    </label>
  );
}

function ClientDetail({
  clientId,
  clients,
  onUpdateClient,
  role,
  nav,
  modal,
  showToast,
}: {
  clientId: string;
  clients: ClientItem[];
  onUpdateClient: (id: string, patch: Partial<ClientItem>) => void;
  role: Role;
  nav: (s: string) => void;
  modal: (m: ModalType) => void;
  showToast: (text: string) => void;
}) {
  const client = clients.find((c) => c.id === clientId) || clients[0];
  const [tab, setTab] = useState("Resumen y línea temporal");
  const [openContactMenu, setOpenContactMenu] = useState<number | null>(null);
  const [star, setStar] = useState(true);
  const [isEditingFiscal, setIsEditingFiscal] = useState(false);

  const [fiscalName, setFiscalName] = useState(client.name);
  const [fiscalNif, setFiscalNif] = useState(client.nif);
  const [fiscalAddress, setFiscalAddress] = useState(client.address);
  const [fiscalCountry, setFiscalCountry] = useState(client.country);
  const [fiscalCurrency, setFiscalCurrency] = useState(client.currency);

  useEffect(() => {
    setFiscalName(client.name);
    setFiscalNif(client.nif);
    setFiscalAddress(client.address);
    setFiscalCountry(client.country);
    setFiscalCurrency(client.currency);
    setIsEditingFiscal(false);
  }, [client.id, client.name, client.nif, client.address, client.country, client.currency]);

  const handleSaveFiscal = () => {
    onUpdateClient(client.id, {
      name: fiscalName,
      nif: fiscalNif,
      address: fiscalAddress,
      country: fiscalCountry,
      currency: fiscalCurrency,
    });
    setIsEditingFiscal(false);
    showToast("Cambios del cliente guardados correctamente");
  };

  const handleReactivateSubscription = () => {
    onUpdateClient(client.id, { status: "Activo" });
    showToast("Suscripción reactivada correctamente");
  };

  const tabs = [
    "Resumen y línea temporal",
    "Contactos y fiscalidad",
    "Facturas y presupuestos",
    "Asignación y delegación",
    "Incidencias y excepciones",
  ];
  return (
    <div>
      <PageHeader
        title={client.name}
        eyebrow="/clientes"
        onNavigate={nav}
        subtitle={`Cliente ${client.id} · ${client.nif} · ${client.country}`}
        actions={
          <>
            <button
              onClick={() => setStar(!star)}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white ${star ? "text-amber-500" : "text-slate-400"}`}
            >
              <Icon name="star" size={17} className={star ? "fill-current" : ""} />
            </button>
            <Button variant="secondary" onClick={() => nav("/incidencias/INC-0268")}>
              Abrir incidencia
            </Button>
            <Button variant="secondary" onClick={() => modal("new-exception")}>
              Solicitar excepción
            </Button>
            <Button icon="plus" onClick={() => nav("/facturas/nueva")}>
              Nueva factura
            </Button>
          </>
        }
      />
      <Card className="mb-4 overflow-hidden">
        <div className="grid gap-4 p-5 md:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={statusTone(client.status)}>{client.status}</Badge>
            <Badge>{client.tag}</Badge>
            <span className="text-xs text-slate-500">
              Responsable: <b className="text-slate-700">{client.manager}</b>
            </span>
            <Badge tone="info">Delegación activa hasta 31 dic</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {client.status === "Pausado" && (
              <Button icon="repeat" onClick={handleReactivateSubscription}>
                Reactivar suscripción
              </Button>
            )}
            <Button variant="secondary" icon="quote" onClick={() => nav("/presupuestos/nuevo")}>
              Presupuesto
            </Button>
            <div className="group relative">
              <Button variant="secondary">
                Cambiar estado <span className="text-slate-400">⌄</span>
              </Button>
              <div className="invisible absolute right-0 top-10 z-20 w-52 rounded-xl border border-slate-200 bg-white p-1.5 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                {client.status === "Pausado" ? (
                  <button
                    onClick={handleReactivateSubscription}
                    className="w-full rounded-lg px-3 py-2 text-left text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
                  >
                    Reactivar suscripción
                  </button>
                ) : (
                  <button
                    onClick={() => modal("pause")}
                    className="w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-slate-50"
                  >
                    Pausar temporalmente
                  </button>
                )}
                <button className="w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-slate-50">
                  Bloquear administrativamente
                </button>
                <button
                  onClick={() => modal("cancel")}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs text-red-600 hover:bg-red-50"
                >
                  Tramitar baja
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-slate-200 md:grid-cols-4">
          {[
            ["Facturado", client.billed],
            ["Cobrado", "20.545,00 €"],
            ["Pendiente", client.due],
            ["Vencido", client.due],
          ].map((x, i) => (
            <div key={x[0]} className="border-r border-slate-100 p-4 last:border-0">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                {x[0]}
              </p>
              <p
                className={`mt-1.5 text-lg font-bold tabular-nums ${i === 3 && x[1] !== "0,00 €" ? "text-red-600" : "text-[#1E212B]"}`}
              >
                {x[1]}
              </p>
            </div>
          ))}
        </div>
        <Tabs items={tabs} active={tab} setActive={setTab} />
      </Card>
      {tab === "Resumen y línea temporal" && (
        <div className="grid gap-4 lg:grid-cols-[1fr_310px]">
          <Card className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-bold">Línea temporal</h3>
              <select className="rounded-lg border border-slate-200 px-3 py-2 text-[11px]">
                <option>Todos los eventos</option>
                <option>Facturación</option>
                <option>Cobros</option>
              </select>
            </div>
            <Timeline />
          </Card>
          <div className="space-y-4">
            <Card className="p-5">
              <p className="text-xs font-bold">Condiciones comerciales</p>
              <dl className="mt-4 space-y-3 text-xs">
                {[
                  ["Plan actual", "Growth"],
                  ["Tarifa mensual", "2.400,00 €"],
                  ["Vencimiento", "30 días"],
                  ["Moneda", client.currency],
                  ["Próxima revisión", "15 mar 2027"],
                ].map((x) => (
                  <div className="flex justify-between" key={x[0]}>
                    <dt className="text-slate-500">{x[0]}</dt>
                    <dd className="font-semibold tabular-nums">{x[1]}</dd>
                  </div>
                ))}
              </dl>
            </Card>
            <Card className="border-amber-200 bg-amber-50 p-4">
              <div className="flex gap-3">
                <Icon name="alert" size={17} className="shrink-0 text-amber-600" />
                <div>
                  <p className="text-xs font-bold text-amber-900">Revisión anual pendiente</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-amber-700">
                    La facturación anual aún no ha sido verificada.
                  </p>
                  <button
                    onClick={() => nav("/clientes/revision-anual")}
                    className="mt-2 text-[11px] font-bold text-amber-800 underline"
                  >
                    Revisar ahora
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
      {tab === "Contactos y fiscalidad" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <div className="mb-4 flex justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold">Datos fiscales</h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  Toda modificación quedará registrada en auditoría.
                </p>
              </div>
              <Button variant="secondary" onClick={() => setIsEditingFiscal((v) => !v)}>
                {isEditingFiscal ? "Cancelar" : "Editar"}
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Razón social"
                value={fiscalName}
                onChange={(v) => {
                  setIsEditingFiscal(true);
                  setFiscalName(v);
                }}
              />
              <Field
                label="NIF / CIF"
                value={fiscalNif}
                onChange={(v) => {
                  setIsEditingFiscal(true);
                  setFiscalNif(v);
                }}
              />
              <div className="sm:col-span-2">
                <Field
                  label="Domicilio fiscal"
                  value={fiscalAddress}
                  onChange={(v) => {
                    setIsEditingFiscal(true);
                    setFiscalAddress(v);
                  }}
                />
              </div>
              <Field
                label="País"
                value={fiscalCountry}
                onChange={(v) => {
                  setIsEditingFiscal(true);
                  setFiscalCountry(v);
                }}
              />
              <Field
                label="Moneda"
                value={fiscalCurrency}
                onChange={(v) => {
                  setIsEditingFiscal(true);
                  setFiscalCurrency(v);
                }}
              />
            </div>
            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
              {isEditingFiscal && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setFiscalName(client.name);
                    setFiscalNif(client.nif);
                    setFiscalAddress(client.address);
                    setFiscalCountry(client.country);
                    setFiscalCurrency(client.currency);
                    setIsEditingFiscal(false);
                  }}
                >
                  Descartar
                </Button>
              )}
              <Button icon="check" onClick={handleSaveFiscal}>
                Guardar cambios
              </Button>
            </div>
          </Card>
          <Card className="p-5">
            <div className="mb-4 flex justify-between">
              <h3 className="text-sm font-bold">Contactos</h3>
              <Button icon="plus" onClick={() => modal("contact")}>
                Añadir contacto
              </Button>
            </div>
            {[
              ["Ana Aguirre", "Directora financiera", "ana@nebula.es", "Principal de facturación"],
              ["Javier Rico", "CEO", "javier@nebula.es", "Contacto comercial"],
            ].map((x, i) => (
              <div key={x[0]} className="flex items-center gap-3 border-b border-slate-100 py-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold">
                  {x[0]
                    .split(" ")
                    .map((y) => y[0])
                    .join("")}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold">
                    {x[0]} {i === 0 && <Badge tone="orange">{x[3]}</Badge>}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-slate-500">
                    {x[1]} · {x[2]}
                  </p>
                </div>
                <div className="relative ml-auto">
                  <button
                    onClick={() => setOpenContactMenu(openContactMenu === i ? null : i)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  >
                    <Icon name="more" size={17} />
                  </button>
                  {openContactMenu === i && (
                    <div className="absolute right-0 top-8 z-20 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                      <button
                        onClick={() => setOpenContactMenu(null)}
                        className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        Eliminar Contacto
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}
      {tab === "Facturas y presupuestos" && <Invoices nav={nav} embedded />}
      {tab === "Asignación y delegación" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5">
            <h3 className="text-sm font-bold">Titular principal</h3>
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E212B] text-xs font-bold text-white">
                LM
              </span>
              <div>
                <p className="text-xs font-bold">{client.manager}</p>
                <p className="text-[11px] text-slate-500">Admin · 34 clientes asignados</p>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex justify-between">
              <div>
                <h3 className="text-sm font-bold">Delegación temporal</h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  {role === "Operativo"
                    ? "Solo lectura para el rol Operativo"
                    : "Concede acceso durante un rango definido."}
                </p>
              </div>
              {role === "Operativo" && <Icon name="lock" className="text-slate-400" />}
            </div>
            <div
              className={`mt-4 grid gap-4 sm:grid-cols-2 ${role === "Operativo" ? "pointer-events-none opacity-50" : ""}`}
            >
              <div className="sm:col-span-2">
                <Field
                  label="Usuario delegado"
                  type="select"
                  options={["Carlos Ruiz", "Marta Soler"]}
                />
              </div>
              <Field label="Fecha inicio" defaultValue="16/12/2026" />
              <Field label="Fecha fin" defaultValue="31/12/2026" />
              <Button className="sm:col-span-2" onClick={() => modal("delegation")}>
                Guardar delegación
              </Button>
            </div>
          </Card>
        </div>
      )}
      {tab === "Incidencias y excepciones" && (
        <Card className="overflow-hidden">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Referencia</th>
                <th>Fecha</th>
                <th>Responsable</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Incidencia de cobro", "INC-0268", "14 dic 2026", "Carlos Ruiz", "Abierta"],
                ["Excepción comercial", "APR-0192", "10 dic 2026", "Lucía Martín", "Pendiente"],
                ["Condonación parcial", "APR-0178", "02 nov 2026", "Ana Torres", "Aprobada"],
              ].map((x) => (
                <tr
                  key={x[1]}
                  onClick={() => nav("/incidencias/" + x[1])}
                  className="cursor-pointer"
                >
                  <td className="font-semibold">{x[0]}</td>
                  <td className="tabular-nums">{x[1]}</td>
                  <td className="tabular-nums">{x[2]}</td>
                  <td>{x[3]}</td>
                  <td>
                    <Badge tone={statusTone(x[4])}>{x[4]}</Badge>
                  </td>
                  <td>
                    <Icon name="chevron" size={14} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function Timeline() {
  const items = [
    [
      "Hoy, 10:42",
      "Email de recobro rebotado",
      "Factura FT-2026-1048 · Contacto principal",
      "bell",
      "danger",
    ],
    [
      "14 dic, 16:20",
      "Incidencia de cobro abierta",
      "INC-0268 · por Carlos Ruiz",
      "alert",
      "warning",
    ],
    ["03 dic, 09:12", "Factura emitida", "FT-2026-1048 · 4.235,00 €", "invoice", "info"],
    [
      "18 nov, 12:05",
      "Cambio de tarifa aprobado",
      "Scale → Growth · por Ana Torres",
      "approve",
      "success",
    ],
    [
      "15 mar 2025",
      "Cliente dado de alta",
      "Importación inicial · por Lucía Martín",
      "users",
      "neutral",
    ],
  ];
  return (
    <div>
      {items.map((x, i) => (
        <div key={x[0]} className="relative flex gap-4 pb-6 last:pb-0">
          {i < items.length - 1 && (
            <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-slate-200" />
          )}
          <span
            className={`z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border bg-white ${x[4] === "danger" ? "border-red-200 text-red-500" : x[4] === "warning" ? "border-amber-200 text-amber-500" : x[4] === "success" ? "border-emerald-200 text-emerald-500" : "border-slate-200 text-slate-500"}`}
          >
            <Icon name={x[3]} size={14} />
          </span>
          <div className="flex-1 pt-0.5">
            <div className="flex justify-between gap-3">
              <p className="text-xs font-bold">{x[1]}</p>
              <time className="whitespace-nowrap text-[10px] tabular-nums text-slate-400">
                {x[0]}
              </time>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{x[2]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Invoices({ nav, embedded = false }: { nav: (s: string) => void; embedded?: boolean }) {
  const [selected, setSelected] = useState<number[]>([]);
  return (
    <div>
      {!embedded && (
        <PageHeader
          title="Facturas"
          subtitle="Emisión, seguimiento de cobros y cumplimiento fiscal."
          actions={
            <Button icon="plus" onClick={() => nav("/facturas/nueva")}>
              Nueva factura puntual
            </Button>
          }
        />
      )}
      <Card className="overflow-hidden">
        {!embedded && (
          <FilterBar search="Buscar por número, cliente o NIF...">
            <select className="h-9 rounded-lg border border-slate-200 px-3 text-xs">
              <option>Todos los estados</option>
              <option>Vencida</option>
              <option>Pagada</option>
            </select>
            <select className="h-9 rounded-lg border border-slate-200 px-3 text-xs">
              <option>01 nov — 16 dic 2026</option>
            </select>
          </FilterBar>
        )}
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                {!embedded && (
                  <th className="w-10">
                    <input type="checkbox" />
                  </th>
                )}
                <th>Factura</th>
                <th>Cliente</th>
                <th>Emisión</th>
                <th>Vencimiento</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th className="text-right">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {invoiceRows.map((r, i) => (
                <tr key={r.n} onClick={() => nav("/facturas/" + r.n)} className="cursor-pointer">
                  {!embedded && (
                    <td onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selected.includes(i)}
                        onChange={() =>
                          setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))
                        }
                        className="accent-violet-500"
                      />
                    </td>
                  )}
                  <td className="font-bold tabular-nums text-slate-800">{r.n}</td>
                  <td>{r.client}</td>
                  <td className="tabular-nums">{r.date}</td>
                  <td className="tabular-nums">{r.due}</td>
                  <td>{r.type}</td>
                  <td>
                    <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                  </td>
                  <td className="text-right font-bold tabular-nums">{r.total}</td>
                  <td>
                    <Icon name="chevron" size={14} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination count="124 facturas" />
      </Card>
      {selected.length > 0 && (
        <div className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-xl bg-[#1E212B] px-4 py-3 text-white shadow-2xl">
          <span className="text-xs font-semibold">{selected.length} seleccionadas</span>
          <span className="h-5 w-px bg-white/20" />
          <Button variant="secondary" icon="download">
            Exportar CSV
          </Button>
          <Button icon="download">Paquete gestoría ZIP</Button>
        </div>
      )}
    </div>
  );
}

function InvoiceDetail({
  nav,
  modal,
}: {
  nav: (s: string) => void;
  modal: (m: ModalType) => void;
}) {
  const [tab, setTab] = useState("Detalle y previsualización PDF");
  return (
    <div>
      <PageHeader
        title="Factura FT-2026-1048"
        eyebrow="/facturas"
        onNavigate={nav}
        subtitle="Emitida el 3 de diciembre de 2026 · Vence el 2 de enero de 2027"
        actions={
          <>
            <Button variant="secondary" icon="download">
              Descargar PDF
            </Button>
            <Button variant="secondary" onClick={() => nav("/facturas/FT-2026-1048/rectificar")}>
              Crear rectificativa
            </Button>
            <Button variant="secondary" onClick={() => nav("/incidencias/INC-0268")}>
              Abrir incidencia
            </Button>
            <Button onClick={() => modal("manual-payment")}>Registrar pago</Button>
          </>
        }
      />
      <Card className="mb-4 overflow-hidden">
        <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="danger">Vencida</Badge>
            <Badge tone="warning">Q4 2026 · Abierto</Badge>
            <span className="text-xs text-slate-500">
              Entidad emisora: <b className="text-slate-800">TurbineH Digital, S.L.</b>
            </span>
          </div>
          <div className="ml-auto flex items-end gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase text-slate-400">Pendiente</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-red-600">4.235,00 €</p>
            </div>
            <Button variant="secondary" onClick={() => modal("forgive")}>
              Solicitar condonación
            </Button>
          </div>
        </div>
        <Tabs
          items={[
            "Detalle y previsualización PDF",
            "Cobros y conciliación",
            "Notificaciones",
            "Documentos anexos",
          ]}
          active={tab}
          setActive={setTab}
        />
      </Card>
      {tab === "Detalle y previsualización PDF" && (
        <div className="grid gap-4 xl:grid-cols-[1fr_410px]">
          <Card className="overflow-hidden">
            <div className="border-b border-slate-200 p-5">
              <h3 className="text-sm font-bold">Líneas de factura</h3>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Cant.</th>
                  <th>Precio</th>
                  <th>Dto.</th>
                  <th>Impuesto</th>
                  <th className="text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Servicio Growth · Diciembre 2026</td>
                  <td>1</td>
                  <td className="tabular-nums">3.500,00 €</td>
                  <td>0%</td>
                  <td>IVA 21%</td>
                  <td className="text-right font-bold tabular-nums">3.500,00 €</td>
                </tr>
              </tbody>
            </table>
            <div className="ml-auto w-full max-w-xs space-y-2 p-5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Base imponible</span>
                <span className="tabular-nums">3.500,00 €</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>IVA (21%)</span>
                <span className="tabular-nums">735,00 €</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold">
                <span>Total</span>
                <span className="tabular-nums">4.235,00 €</span>
              </div>
            </div>
          </Card>
          <PdfMock />
        </div>
      )}
      {tab === "Cobros y conciliación" && (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <Card className="overflow-hidden">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Movimiento</th>
                  <th>Origen</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th className="text-right">Importe</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-bold">MOV-82941</td>
                  <td>Revolut Business</td>
                  <td>15 dic 2026</td>
                  <td>
                    <Badge tone="warning">Discrepancia</Badge>
                  </td>
                  <td className="text-right font-bold tabular-nums">2.000,00 €</td>
                </tr>
              </tbody>
            </table>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-bold">Progreso de cobro</p>
            <p className="mt-4 text-2xl font-bold tabular-nums">
              2.000,00 € <span className="text-xs font-normal text-slate-400">/ 4.235,00 €</span>
            </p>
            <div className="mt-3 h-2 rounded-full bg-slate-100">
              <div className="h-2 w-[47%] rounded-full bg-amber-500" />
            </div>
            <p className="mt-2 text-[11px] text-slate-500">47,2% conciliado · resta 2.235,00 €</p>
          </Card>
        </div>
      )}
      {tab === "Notificaciones" && (
        <Card className="overflow-hidden">
          <div className="flex justify-between border-b border-slate-200 p-4">
            <h3 className="text-sm font-bold">Registro de comunicaciones</h3>
            <Button variant="secondary" onClick={() => modal("pause")}>
              Pausar recordatorios de cobro
            </Button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Canal</th>
                <th>Destinatario</th>
                <th>Tipo</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "16 dic 2026, 09:00",
                  "Email",
                  "ana@nebula.es",
                  "Recordatorio vencimiento",
                  "Rebote",
                ],
                [
                  "10 dic 2026, 09:00",
                  "WhatsApp",
                  "+34 612 883 224",
                  "Aviso preventivo",
                  "Entregado",
                ],
                ["03 dic 2026, 09:15", "Email", "ana@nebula.es", "Envío de factura", "Entregado"],
              ].map((x) => (
                <tr key={x[0]}>
                  {x.map((y, i) => (
                    <td key={y} className={i === 0 ? "tabular-nums" : ""}>
                      {i === 4 ? <Badge tone={statusTone(y)}>{y}</Badge> : y}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      {tab === "Documentos anexos" && (
        <Card className="p-5">
          <div className="rounded-xl border-2 border-dashed border-slate-200 p-10 text-center">
            <Icon name="download" className="mx-auto text-slate-400" />
            <p className="mt-3 text-sm font-bold">Arrastra documentos aquí</p>
            <p className="mt-1 text-xs text-slate-500">
              Pedidos, contratos o justificantes · PDF, JPG, PNG hasta 10 MB
            </p>
            <Button variant="secondary" className="mt-4">
              Seleccionar archivo
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}

function PdfMock() {
  return (
    <Card className="bg-slate-200 p-4">
      <div className="mx-auto min-h-[500px] max-w-[360px] bg-white p-7 shadow-md">
        <div className="flex items-start justify-between">
          <AppLogo />
          <div className="text-right">
            <p className="text-lg font-black">FACTURA</p>
            <p className="mt-1 text-[9px] tabular-nums text-slate-500">FT-2026-1048</p>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-6 text-[9px]">
          <div>
            <p className="font-bold text-violet-600">EMISOR</p>
            <p className="mt-2 font-bold">TurbineH Digital, S.L.</p>
            <p className="leading-relaxed text-slate-500">
              B-88273645
              <br />
              C/ Serrano 55
              <br />
              28006 Madrid
            </p>
          </div>
          <div>
            <p className="font-bold text-violet-600">CLIENTE</p>
            <p className="mt-2 font-bold">Nébula Analytics, S.L.</p>
            <p className="leading-relaxed text-slate-500">
              B-88349172
              <br />
              C/ Velázquez 86
              <br />
              28006 Madrid
            </p>
          </div>
        </div>
        <div className="mt-8 border-y border-slate-200 py-3 text-[8px]">
          <div className="flex justify-between font-bold">
            <span>Servicio Growth · Diciembre 2026</span>
            <span>3.500,00 €</span>
          </div>
        </div>
        <div className="ml-auto mt-5 w-1/2 space-y-2 text-[9px]">
          <div className="flex justify-between">
            <span>Base</span>
            <span>3.500,00 €</span>
          </div>
          <div className="flex justify-between">
            <span>IVA 21%</span>
            <span>735,00 €</span>
          </div>
          <div className="flex justify-between border-t border-slate-900 pt-2 text-xs font-bold">
            <span>TOTAL</span>
            <span>4.235,00 €</span>
          </div>
        </div>
        <div className="mt-20 border-t border-slate-100 pt-4 text-[7px] leading-relaxed text-slate-400">
          Pago por transferencia bancaria. IBAN ES12 2100 0418 4502 0005 1332. Documento generado
          por FacTurbineH.
        </div>
      </div>
    </Card>
  );
}

function NewInvoice({ nav }: { nav: (s: string) => void }) {
  const [issued, setIssued] = useState(false);
  return (
    <div>
      <PageHeader
        title="Nueva factura puntual"
        eyebrow="/facturas"
        onNavigate={nav}
        subtitle="Crea una factura ordinaria. La numeración definitiva se asignará al emitir."
      />
      <div className="grid gap-4 xl:grid-cols-[1fr_330px]">
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="mb-5 text-sm font-bold">Cabecera de factura</h3>
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Entidad emisora"
                required
                type="select"
                options={["TurbineH Digital, S.L. — Serie FT", "TurbineH Labs, S.L. — Serie FL"]}
              />
              <Field
                label="Cliente"
                required
                type="select"
                options={["Nébula Analytics, S.L.", "Arrecife Studio, S.L."]}
              />
              <Field
                label="Moneda"
                required
                type="select"
                options={["EUR — Euro", "USD — Dólar"]}
              />
              <Field
                label="Proyecto / Centro de coste"
                optional
                type="select"
                options={["Consultoría / MAD-01", "Producto / BCN-02"]}
              />
            </div>
            <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-[11px] text-blue-700">
              La próxima numeración disponible es <b className="tabular-nums">FT-2026-1049</b>.
              Quedará reservada únicamente al emitir.
            </div>
          </Card>
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h3 className="text-sm font-bold">Líneas de factura</h3>
              <Button variant="secondary" icon="plus">
                Añadir línea
              </Button>
            </div>
            <div className="grid grid-cols-[1fr_80px_130px_100px_110px_32px] gap-2 bg-slate-50 px-5 py-2 text-[10px] font-bold uppercase text-slate-400">
              <span>Concepto</span>
              <span>Cant.</span>
              <span>Precio</span>
              <span>Dto.</span>
              <span>Impuesto</span>
              <span />
            </div>
            <div className="grid grid-cols-[1fr_80px_130px_100px_110px_32px] gap-2 p-5">
              <input defaultValue="Servicio de consultoría estratégica" className="input-sm" />
              <input defaultValue="1" className="input-sm" />
              <input defaultValue="1.200,00 €" className="input-sm tabular-nums" />
              <input defaultValue="0%" className="input-sm" />
              <select className="input-sm">
                <option>IVA 21%</option>
              </select>
              <button className="text-slate-400">
                <Icon name="close" size={15} />
              </button>
            </div>
            <div className="mx-5 mb-5 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-800">
              <Icon name="alert" size={15} />
              <span>
                <b>Price Checker:</b> este precio es un 35% inferior a la media del catálogo
                (1.850,00 €).
              </span>
            </div>
          </Card>
        </div>
        <Card className="h-fit p-5 xl:sticky xl:top-24">
          <h3 className="text-sm font-bold">Resumen</h3>
          <div className="mt-5 space-y-3 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Base imponible</span>
              <span className="tabular-nums">1.200,00 €</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Descuento</span>
              <span className="tabular-nums">0,00 €</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>IVA 21%</span>
              <span className="tabular-nums">252,00 €</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-4 text-lg font-bold">
              <span>Total</span>
              <span className="tabular-nums">1.452,00 €</span>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <Button
              className="w-full"
              onClick={() => {
                setIssued(true);
                setTimeout(() => nav("/facturas/FT-2026-1048"), 800);
              }}
            >
              Emitir factura
            </Button>
            <Button variant="secondary" className="w-full">
              Guardar borrador
            </Button>
          </div>
          <p className="mt-4 text-[10px] leading-relaxed text-slate-400">
            Al emitir, la factura será inmutable y se enviará al contacto principal del cliente.
          </p>
          {issued && (
            <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
              Factura emitida correctamente. Abriendo detalle…
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

function Rectify({ nav }: { nav: (s: string) => void }) {
  return (
    <div>
      <PageHeader
        title="Crear factura rectificativa"
        eyebrow="/facturas/FT-2026-1048"
        onNavigate={nav}
        subtitle="Corrige importes de una factura emitida mediante un documento fiscal vinculado."
      />
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-blue-800">
          <Icon name="lock" size={17} />
          <div>
            <b>Factura original inmutable: FT-2026-1048</b>
            <p className="mt-1 text-blue-700">
              Se generará automáticamente la serie rectificativa FR-2026-0084.
            </p>
          </div>
        </div>
        <Card className="p-5">
          <h3 className="mb-4 text-sm font-bold">Importes a corregir</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Base original" defaultValue="3.500,00 €" />
            <Field label="Base corregida" defaultValue="2.900,00 €" />
            <Field label="IVA corregido" defaultValue="609,00 €" />
          </div>
          <div className="mt-5">
            <Field
              label="Justificación de la rectificación"
              required
              placeholder="Describe el motivo fiscal o comercial..."
            />
          </div>
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
            <b>Requiere aprobación.</b> La corrección supera el umbral configurado de 500,00 €.
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => nav("/facturas/FT-2026-1048")}>
              Cancelar
            </Button>
            <Button onClick={() => nav("/aprobaciones")}>Enviar a aprobación</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Approvals({ modal }: { modal: (m: ModalType) => void }) {
  const [tab, setTab] = useState("Pendientes de aprobación");
  const rows = [
    [
      "APR-0201",
      "Condonación parcial",
      "Nébula Analytics",
      "Carlos Ruiz",
      "2.235,00 €",
      "Pendiente",
    ],
    [
      "APR-0199",
      "Cambio de rango anual",
      "Logística Norte 360",
      "Marta Soler",
      "+ 620 €/mes",
      "Pendiente",
    ],
    [
      "APR-0198",
      "Excepción comercial",
      "Arrecife Studio",
      "Lucía Martín",
      "15% descuento",
      "Pendiente",
    ],
    [
      "APR-0195",
      "Factura rectificativa",
      "Atelier Costa Brava",
      "Carlos Ruiz",
      "- 600,00 €",
      "Pendiente",
    ],
  ];
  return (
    <div>
      <PageHeader
        title="Aprobaciones y solicitudes"
        subtitle="Control de excepciones con separación de funciones."
        actions={
          <Button icon="plus" onClick={() => modal("new-exception")}>
            Nueva solicitud
          </Button>
        }
      />
      <Card className="overflow-hidden">
        <Tabs
          items={["Pendientes de aprobación", "Mis solicitudes"]}
          active={tab}
          setActive={setTab}
        />
        <FilterBar search="Buscar solicitud, cliente o solicitante..." />
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Referencia</th>
                <th>Tipo</th>
                <th>Cliente</th>
                <th>Solicitante</th>
                <th>Impacto</th>
                <th>Estado</th>
                <th className="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, i) => (
                <tr key={x[0]}>
                  <td className="font-bold tabular-nums">{x[0]}</td>
                  <td>{x[1]}</td>
                  <td className="font-semibold">{x[2]}</td>
                  <td>
                    {x[3]}
                    {i === 2 && <span className="ml-1 text-[9px] text-slate-400">(tú)</span>}
                  </td>
                  <td className="font-bold tabular-nums">{x[4]}</td>
                  <td>
                    <Badge tone={statusTone(x[5])}>{x[5]}</Badge>
                  </td>
                  <td>
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" onClick={() => modal("approve")}>
                        Rechazar
                      </Button>
                      <span
                        title={
                          i === 2
                            ? "Separación de funciones: no puedes aprobar tu propia solicitud"
                            : ""
                        }
                      >
                        <Button onClick={() => modal("approve")} disabled={i === 2}>
                          Aprobar
                        </Button>
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Reconciliation({ modal }: { modal: (m: ModalType) => void }) {
  const [tab, setTab] = useState("Movimientos por conciliar / Discrepancias");
  return (
    <div>
      <PageHeader
        title="Conciliación de pagos"
        subtitle="Empareja movimientos bancarios con facturas y resuelve discrepancias."
        actions={
          <Button icon="plus" onClick={() => modal("manual-payment")}>
            Registrar pago manual
          </Button>
        }
      />
      <Card className="overflow-hidden">
        <Tabs
          items={[
            "Movimientos por conciliar / Discrepancias",
            "Alertas de doble pago",
            "Historial Stripe / Revolut / Banca",
          ]}
          active={tab}
          setActive={setTab}
        />
        <div className="grid min-h-[510px] lg:grid-cols-[370px_1fr]">
          <div className="border-r border-slate-200 bg-slate-50/50 p-3">
            <div className="relative mb-3">
              <Icon name="search" size={14} className="absolute left-3 top-3 text-slate-400" />
              <input
                className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 text-xs"
                placeholder="Buscar movimiento..."
              />
            </div>
            {[
              ["16 dic · Revolut", "4.235,00 €", "NEBULA DIC 26", "Alta coincidencia"],
              ["15 dic · CaixaBank", "8.960,00 €", "TRANSF. LOG NORTE", "Sin referencia"],
              ["14 dic · Stripe", "2.890,00 €", "pi_3Qv81n", "Alta coincidencia"],
            ].map((x, i) => (
              <button
                key={x[1]}
                className={`mb-2 w-full rounded-xl border p-3 text-left ${i === 0 ? "border-violet-300 bg-white shadow-sm" : "border-slate-200 bg-white/60"}`}
              >
                <div className="flex justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">{x[0]}</span>
                  <span className="text-sm font-bold tabular-nums">{x[1]}</span>
                </div>
                <p className="mt-2 text-xs font-semibold">{x[2]}</p>
                <Badge tone={i === 1 ? "warning" : "success"}>{x[3]}</Badge>
              </button>
            ))}
          </div>
          <div className="p-5">
            <div className="flex justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Movimiento seleccionado
                </p>
                <h3 className="mt-1 text-lg font-bold">Transferencia Revolut · 4.235,00 €</h3>
                <p className="mt-1 text-xs text-slate-500">
                  16 dic 2026, 08:42 · ES•• 1332 · Ref. NEBULA DIC 26
                </p>
              </div>
              <Badge tone="success">94% coincidencia</Badge>
            </div>
            <div className="my-5 h-px bg-slate-200" />
            <p className="mb-3 text-xs font-bold">Facturas candidatas</p>
            {invoiceRows.slice(0, 2).map((r, i) => (
              <label
                key={r.n}
                className={`mb-2 flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${i === 0 ? "border-violet-300 bg-violet-50/30" : "border-slate-200"}`}
              >
                <input type="checkbox" defaultChecked={i === 0} className="accent-violet-500" />
                <div>
                  <p className="text-xs font-bold">
                    {r.n} · {r.client}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Vencimiento {r.due} ·{" "}
                    <span className="font-semibold text-red-600">{r.status}</span>
                  </p>
                </div>
                <span className="ml-auto text-sm font-bold tabular-nums">{r.total}</span>
              </label>
            ))}
            <div className="mt-6 flex justify-end">
              <Button icon="reconcile">Confirmar conciliación</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Duplicates({ nav }: { nav: (s: string) => void }) {
  return (
    <div>
      <PageHeader
        title="Detección de duplicados"
        eyebrow="/clientes"
        onNavigate={nav}
        subtitle="Revisa coincidencias potenciales antes de fusionar fichas."
      />
      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <Card className="p-3">
          <p className="px-2 pb-3 text-xs font-bold">4 parejas sospechosas</p>
          {[
            ["Nébula Analytics", "NIF exacto · 98%"],
            ["Costa Brava Atelier", "Razón social · 82%"],
            ["Grupo Seronda", "Email · 76%"],
          ].map((x, i) => (
            <button
              key={x[0]}
              className={`mb-1 w-full rounded-lg p-3 text-left ${i === 0 ? "bg-violet-50 text-violet-900" : "hover:bg-slate-50"}`}
            >
              <p className="text-xs font-bold">{x[0]}</p>
              <p className="mt-1 text-[10px] text-slate-500">{x[1]}</p>
            </button>
          ))}
        </Card>
        <Card className="p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <CompareCard title="Ficha principal a conservar" primary />
            <CompareCard title="Ficha secundaria a absorber" />
          </div>
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs font-bold text-amber-900">Resumen de impacto</p>
            <p className="mt-1 text-[11px] text-amber-700">
              Se transferirán <b>6 facturas, 3 contactos, 1 incidencia y 12 eventos</b>. La ficha
              secundaria quedará con estado Fusionado.
            </p>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="secondary">Descartar (duplicado falso)</Button>
            <Button>Confirmar fusión</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
function CompareCard({ title, primary = false }: { title: string; primary?: boolean }) {
  return (
    <div
      className={`rounded-xl border p-4 ${primary ? "border-violet-300 ring-2 ring-violet-50" : "border-slate-200"}`}
    >
      <div className="flex justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{title}</p>
        <input type="radio" defaultChecked={primary} name="main" className="accent-violet-500" />
      </div>
      <p className="mt-3 text-sm font-bold">Nébula Analytics, S.L.</p>
      <dl className="mt-4 space-y-2 text-[11px]">
        {[
          ["ID", primary ? "CL-1048" : "CL-0874"],
          ["NIF", "B-88349172"],
          ["Email", primary ? "ana@nebula.es" : "admin@nebula.io"],
          ["Alta", primary ? "15 mar 2025" : "08 ene 2024"],
          ["Facturas", primary ? "4" : "6"],
        ].map((x) => (
          <div key={x[0]} className="flex justify-between">
            <dt className="text-slate-500">{x[0]}</dt>
            <dd className="font-semibold">{x[1]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function AnnualReview() {
  return (
    <div>
      <PageHeader
        title="Revisión anual de tarifas"
        eyebrow="/clientes"
        subtitle="Verifica la facturación declarada y propone cambios de rango."
      />
      <Card className="overflow-hidden">
        <FilterBar search="Buscar cliente...">
          <select className="h-9 rounded-lg border border-slate-200 px-3 text-xs">
            <option>Estado: Todos</option>
          </select>
        </FilterBar>
        <table className="data-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th className="text-right">Facturación anual</th>
              <th>Tarifa actual</th>
              <th>Tarifa sugerida</th>
              <th>Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "Nébula Analytics",
                "742.000,00 €",
                "Growth · 2.400 €",
                "Scale · 3.020 €",
                "Pendiente",
              ],
              ["Logística Norte 360", "—", "Scale · 4.200 €", "Sin datos", "Sin datos anuales"],
              [
                "Arrecife Studio",
                "318.400,00 €",
                "Growth · 2.400 €",
                "Growth · 2.400 €",
                "Propuesta enviada",
              ],
            ].map((x) => (
              <tr key={x[0]}>
                <td className="font-semibold">{x[0]}</td>
                <td className="text-right font-bold tabular-nums">{x[1]}</td>
                <td>{x[2]}</td>
                <td className="font-semibold">{x[3]}</td>
                <td>
                  <Badge tone={statusTone(x[4])}>{x[4]}</Badge>
                </td>
                <td>
                  <Button variant="secondary">Revisar</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ==================== 6.1.1, 6.1.2, 6.1.3 USUARIOS Y ROLES ==================== */

function UsersAdmin({
  users,
  role,
  nav,
}: {
  users: UserItem[];
  role: Role;
  nav: (s: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Todos");
  const [statusFilter, setStatusFilter] = useState("Todos");

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();
      const matchesSearch =
        !search.trim() ||
        fullName.includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "Todos" || u.role === roleFilter;
      const matchesStatus = statusFilter === "Todos" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  return (
    <div>
      <PageHeader
        title="Usuarios y roles"
        subtitle="Acceso corporativo, permisos y clientes asignados."
        actions={
          role !== "Operativo" && (
            <Button icon="plus" onClick={() => nav("/admin/usuarios/nuevo")}>
              Crear usuario
            </Button>
          )
        }
      />
      <Card className="overflow-hidden">
        <FilterBar
          search="Buscar empleado por nombre o correo (@turbineh.com)..."
          searchValue={search}
          onSearchChange={setSearch}
        >
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600"
          >
            <option value="Todos">Todos los roles</option>
            <option value="Superadmin">Superadmin</option>
            <option value="Admin">Admin</option>
            <option value="Operativo">Operativo</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600"
          >
            <option value="Todos">Todos los estados</option>
            <option value="Activo">Activo</option>
            <option value="Bloqueado">Bloqueado</option>
            <option value="Desactivado">Desactivado</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </FilterBar>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Clientes asignados</th>
                <th>Último acceso</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr
                  key={u.id}
                  onClick={() => nav("/admin/usuarios/" + u.id)}
                  className="cursor-pointer"
                >
                  <td className="font-bold text-slate-800">
                    {u.firstName} {u.lastName}
                  </td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <Badge tone={statusTone(u.status)}>{u.status}</Badge>
                  </td>
                  <td>{u.assignedClients}</td>
                  <td className="tabular-nums text-slate-500">{u.lastAccess}</td>
                  <td className="text-right">
                    <Icon name="chevron" size={15} className="inline text-slate-400" />
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-xs text-slate-500">
                    No se encontraron usuarios con los criterios seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination count={`${filteredUsers.length} usuarios`} />
      </Card>
    </div>
  );
}

function CreateUserPage({
  users,
  onAddUser,
  nav,
  showToast,
}: {
  users: UserItem[];
  onAddUser: (u: UserItem) => void;
  nav: (s: string) => void;
  showToast: (text: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role>("Operativo");
  const [error, setError] = useState("");
  const [inviteSentTo, setInviteSentTo] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !firstName.trim() || !lastName.trim()) {
      setError("Completa todos los campos obligatorios antes de guardar.");
      return;
    }
    if (!normalizedEmail.endsWith("@turbineh.com")) {
      setError("El correo electrónico debe pertenecer al dominio corporativo @turbineh.com.");
      return;
    }
    const alreadyExists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (alreadyExists) {
      setError(
        `Ya existe un usuario registrado con el correo ${normalizedEmail}. No se permiten duplicados.`,
      );
      return;
    }

    const newUser: UserItem = {
      id: `USR-0${users.length + 1}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      role: selectedRole,
      status: "Pendiente",
      assignedClients: selectedRole === "Superadmin" ? "Todos" : "0",
      lastAccess: "Invitación enviada",
    };

    onAddUser(newUser);
    setInviteSentTo(normalizedEmail);
    showToast(`Usuario creado. Enlace temporal enviado a ${normalizedEmail}`);
  };

  return (
    <div>
      <PageHeader
        title="Crear usuario"
        eyebrow="/admin/usuarios"
        onNavigate={nav}
        subtitle="Da de alta un empleado con correo corporativo @turbineh.com y asigna su rol."
      />
      <div className="mx-auto max-w-3xl">
        <Card className="p-6">
          {inviteSentTo ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800">
                <p className="text-sm font-bold">Usuario creado y enlace temporal enviado</p>
                <p className="mt-1 leading-relaxed">
                  Se ha validado que el correo no existía previamente y se ha enviado un{" "}
                  <b>enlace temporal de un solo uso</b> a <b>{inviteSentTo}</b> para que el usuario
                  establezca su contraseña.
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setInviteSentTo("");
                    setEmail("");
                    setFirstName("");
                    setLastName("");
                    setSelectedRole("Operativo");
                  }}
                >
                  Crear otro usuario
                </Button>
                <Button onClick={() => nav("/admin/usuarios")}>Volver al listado</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <Field
                    label="Correo corporativo (@turbineh.com)"
                    required
                    type="email"
                    placeholder="nombre.apellido@turbineh.com"
                    value={email}
                    onChange={setEmail}
                  />
                </div>
                <Field
                  label="Nombre"
                  required
                  placeholder="Ej. Elena"
                  value={firstName}
                  onChange={setFirstName}
                />
                <Field
                  label="Apellidos"
                  required
                  placeholder="Ej. Navarro Gómez"
                  value={lastName}
                  onChange={setLastName}
                />
                <div className="md:col-span-2">
                  <Field
                    label="Rol"
                    required
                    type="select"
                    options={["Superadmin", "Admin", "Operativo"]}
                    value={selectedRole}
                    onChange={(v) => setSelectedRole(v as Role)}
                  />
                </div>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs text-blue-800">
                Al guardar, el sistema comprobará que el correo no exista previamente y enviará un
                enlace temporal de un solo uso para que el empleado configure su contraseña.
              </div>
              <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
                <Button variant="secondary" onClick={() => nav("/admin/usuarios")}>
                  Cancelar
                </Button>
                <Button type="submit" icon="check">
                  Guardar usuario y enviar invitación
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}

function UserDetailPage({
  userId,
  users,
  currentRole,
  onUpdateUser,
  nav,
  showToast,
}: {
  userId: string;
  users: UserItem[];
  currentRole: Role;
  onUpdateUser: (id: string, patch: Partial<UserItem>) => void;
  nav: (s: string) => void;
  showToast: (text: string) => void;
}) {
  const user = users.find((u) => u.id === userId) || users[0];
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [userRole, setUserRole] = useState<Role>(user.role);

  useEffect(() => {
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setUserRole(user.role);
  }, [user.id, user.firstName, user.lastName, user.role]);

  // Control de permisos según el rol actual
  const canEdit =
    currentRole === "Superadmin" || (currentRole === "Admin" && user.role !== "Superadmin");

  const handleSave = () => {
    if (!canEdit) return;
    onUpdateUser(user.id, {
      firstName: firstName.trim() || user.firstName,
      lastName: lastName.trim() || user.lastName,
      role: userRole,
    });
    showToast("Perfil y rol del empleado actualizados");
  };

  const handleToggleDeactivate = () => {
    if (!canEdit) return;
    if (user.status === "Desactivado") {
      onUpdateUser(user.id, { status: "Activo" });
      showToast(`Acceso reactivado para ${user.firstName} ${user.lastName}`);
    } else {
      onUpdateUser(user.id, { status: "Desactivado" });
      showToast(`Acceso revocado (usuario desactivado)`);
    }
  };

  const handleUnlock = () => {
    if (!canEdit) return;
    onUpdateUser(user.id, { status: "Activo" });
    showToast(`Usuario ${user.firstName} ${user.lastName} desbloqueado`);
  };

  return (
    <div>
      <PageHeader
        title={`${user.firstName} ${user.lastName}`}
        eyebrow="/admin/usuarios"
        onNavigate={nav}
        subtitle={`${user.email} · ID ${user.id}`}
        actions={
          canEdit && (
            <>
              {user.status === "Bloqueado" && (
                <Button icon="lock" onClick={handleUnlock}>
                  Desbloquear usuario
                </Button>
              )}
              <Button
                variant={user.status === "Desactivado" ? "secondary" : "danger"}
                onClick={handleToggleDeactivate}
              >
                {user.status === "Desactivado" ? "Reactivar acceso" : "Desactivar"}
              </Button>
            </>
          )
        }
      />
      <div className="mx-auto max-w-3xl space-y-4">
        {!canEdit && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            <Icon name="lock" size={16} />
            <span>
              Tu rol actual ({currentRole}) no tiene permisos para modificar el perfil o revocar el
              acceso de un usuario <b>{user.role}</b>.
            </span>
          </div>
        )}
        {user.status === "Bloqueado" && (
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 sm:flex-row sm:items-center">
            <div>
              <b>Cuenta bloqueada por intentos fallidos de inicio de sesión.</b>
              <p className="mt-1 text-red-700">
                Puedes restablecer su acceso inmediatamente pulsando «Desbloquear usuario».
              </p>
            </div>
            {canEdit && (
              <Button variant="secondary" onClick={handleUnlock}>
                Desbloquear usuario
              </Button>
            )}
          </div>
        )}
        <Card className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Perfil y permisos del empleado</h3>
              <p className="mt-1 text-xs text-slate-500">
                Modifica los datos básicos o el nivel de acceso en la plataforma.
              </p>
            </div>
            <Badge tone={statusTone(user.status)}>{user.status}</Badge>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Nombre" value={firstName} onChange={setFirstName} disabled={!canEdit} />
            <Field label="Apellidos" value={lastName} onChange={setLastName} disabled={!canEdit} />
            <Field label="Correo corporativo" value={user.email} disabled />
            <Field
              label="Rol asignado"
              type="select"
              options={
                currentRole === "Superadmin"
                  ? ["Superadmin", "Admin", "Operativo"]
                  : ["Admin", "Operativo"]
              }
              value={userRole}
              onChange={(v) => setUserRole(v as Role)}
              disabled={!canEdit}
            />
          </div>
          <div className="mt-6 flex justify-end gap-2 border-t border-slate-200 pt-4">
            <Button variant="secondary" onClick={() => nav("/admin/usuarios")}>
              Volver
            </Button>
            {canEdit && (
              <Button icon="check" onClick={handleSave}>
                Guardar cambios
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ==================== 6.2.2, 6.2.3, 6.2.4 PLANTILLAS DE NOTIFICACIÓN ==================== */

function validateTemplateSyntax(subject: string, body: string): {
  valid: boolean;
  errors: string[];
  usedVars: string[];
} {
  const combined = `${subject}\n${body}`;
  const errors: string[] = [];
  const usedVars = new Set<string>();

  // Verificar llaves desbalanceadas o anidadas
  let depth = 0;
  for (let i = 0; i < combined.length; i++) {
    const ch = combined[i];
    if (ch === "{") {
      if (depth > 0) {
        errors.push("No se permiten llaves anidadas '{{...}}'.");
        break;
      }
      depth++;
    } else if (ch === "}") {
      if (depth === 0) {
        errors.push("Se encontró una llave de cierre '}' sin apertura '{'.");
        break;
      }
      depth--;
    }
  }
  if (depth > 0) {
    errors.push("Hay una variable con llave de apertura '{' sin cerrar '}'.");
  }

  // Verificar nombres de variables dentro de {...}
  const regex = /\{([^{}]*)\}/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(combined)) !== null) {
    const varName = match[1].trim();
    if (!varName) {
      errors.push("Se encontró una variable vacía '{}'.");
    } else if (!ALLOWED_TEMPLATE_VARS.includes(varName as (typeof ALLOWED_TEMPLATE_VARS)[number])) {
      errors.push(
        `Variable desconocida '{${varName}}'. Permitidas: ${ALLOWED_TEMPLATE_VARS.map((v) => `{${v}}`).join(", ")}.`,
      );
    } else {
      usedVars.add(varName);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    usedVars: Array.from(usedVars),
  };
}

function renderTemplateSample(text: string): string {
  const sampleData: Record<string, string> = {
    empresa: "Nébula Analytics, S.L.",
    numero_factura: "FT-2026-1048",
    importe: "4.235,00 €",
    vencimiento: "02/01/2027",
    responsable: "Laura Méndez",
    enlace_soporte: "https://soporte.turbineh.com/casos/FT-2026-1048",
  };
  return text.replace(/\{([^{}]+)\}/g, (_, key: string) => sampleData[key.trim()] ?? `{${key}}`);
}

function TemplatesAdmin({
  templates,
  onSaveNewVersion,
  onRestoreVersion,
  showToast,
}: {
  templates: TemplateVersion[];
  onSaveNewVersion: (tpl: TemplateVersion, subject: string, body: string) => void;
  onRestoreVersion: (tpl: TemplateVersion) => void;
  showToast: (text: string) => void;
}) {
  const categories: TemplateCategory[] = [
    "Recordatorio preventivo",
    "Factura vencida",
    "Rebote",
    "Confirmación de pago",
  ];
  const [activeTab, setActiveTab] = useState<TemplateCategory>("Recordatorio preventivo");
  const [langFilter, setLangFilter] = useState<"Todos" | "ES" | "EN">("Todos");
  const [statusFilter, setStatusFilter] = useState<"Todos" | "Actual" | "Archivada">("Todos");
  const [search, setSearch] = useState("");

  // Editor & Vista previa state
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [draftSubject, setDraftSubject] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState<{
    title: string;
    lang: "ES" | "EN";
    subject: string;
    body: string;
  } | null>(null);

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      if (t.category !== activeTab) return false;
      if (langFilter !== "Todos" && t.lang !== langFilter) return false;
      if (statusFilter !== "Todos" && t.status !== statusFilter) return false;
      if (
        search.trim() &&
        !t.version.toLowerCase().includes(search.toLowerCase()) &&
        !t.subject.toLowerCase().includes(search.toLowerCase()) &&
        !t.modifiedBy.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [templates, activeTab, langFilter, statusFilter, search]);

  const editingTemplate = useMemo(
    () => templates.find((t) => t.id === editingTemplateId) || null,
    [templates, editingTemplateId],
  );

  const openEditor = (tpl: TemplateVersion) => {
    setEditingTemplateId(tpl.id);
    setDraftSubject(tpl.subject);
    setDraftBody(tpl.body);
  };

  const insertVariable = (variable: string) => {
    const token = `{${variable}}`;
    setDraftBody((prev) => (prev.endsWith(" ") || prev.endsWith("\n") || !prev ? `${prev}${token}` : `${prev} ${token}`));
  };

  const syntaxCheck = useMemo(
    () => validateTemplateSyntax(draftSubject, draftBody),
    [draftSubject, draftBody],
  );

  if (editingTemplate) {
    return (
      <div>
        <PageHeader
          title={`Editor de plantilla · ${editingTemplate.category} (${editingTemplate.version} · ${editingTemplate.lang})`}
          eyebrow="/admin/plantillas"
          onNavigate={() => setEditingTemplateId(null)}
          subtitle="Modifica el asunto y el cuerpo incorporando variables dinámicas y valida la sintaxis."
          actions={
            <>
              <Button
                variant="secondary"
                icon="eye"
                onClick={() =>
                  setPreviewTemplate({
                    title: `${editingTemplate.category} (${editingTemplate.version})`,
                    lang: editingTemplate.lang,
                    subject: draftSubject,
                    body: draftBody,
                  })
                }
              >
                Vista previa
              </Button>
              <Button
                variant="secondary"
                icon="send"
                disabled={!syntaxCheck.valid}
                onClick={() =>
                  showToast("Correo de prueba enviado a lucia@turbineh.com")
                }
              >
                Enviar prueba
              </Button>
              <Button
                icon="check"
                disabled={!syntaxCheck.valid || !draftSubject.trim() || !draftBody.trim()}
                onClick={() => {
                  onSaveNewVersion(editingTemplate, draftSubject, draftBody);
                  setEditingTemplateId(null);
                  showToast("Nueva versión guardada en el historial como Actual");
                }}
              >
                Guardar nueva versión
              </Button>
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <Card className="space-y-5 p-6">
            <div>
              <p className="mb-2 text-xs font-bold text-slate-700">
                Variables dinámicas disponibles (haz clic para insertar en el cuerpo)
              </p>
              <div className="flex flex-wrap gap-2">
                {ALLOWED_TEMPLATE_VARS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => insertVariable(v)}
                    className="rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
                  >
                    {`{${v}}`}
                  </button>
                ))}
              </div>
            </div>

            <Field
              label="Asunto del mensaje"
              required
              value={draftSubject}
              onChange={setDraftSubject}
            />

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700">
                Cuerpo del mensaje
                <span className="rounded bg-violet-50 px-1.5 py-0.5 text-[9px] uppercase text-violet-600">
                  Obligatorio
                </span>
              </span>
              <textarea
                rows={9}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-3 font-mono text-xs leading-relaxed outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-50"
              />
            </label>

            {/* Validación automática de sintaxis */}
            {syntaxCheck.valid ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800">
                <Icon name="check" size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-bold">Validación automática de sintaxis correcta</p>
                  <p className="mt-0.5 text-[11px] text-emerald-700">
                    {syntaxCheck.usedVars.length > 0
                      ? `Variables reconocidas: ${syntaxCheck.usedVars.map((v) => `{${v}}`).join(", ")}`
                      : "Sin variables dinámicas en el mensaje."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-1 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
                <p className="font-bold">Error de sintaxis en variables dinámicas:</p>
                <ul className="list-disc pl-4 text-[11px]">
                  {syntaxCheck.errors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </Card>

          <Card className="h-fit space-y-4 p-5">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-400">
              Previsualización en vivo
            </h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
              <p className="text-[10px] font-bold uppercase text-slate-400">Asunto renderizado</p>
              <p className="mt-1 font-bold text-slate-800">
                {renderTemplateSample(draftSubject || "—")}
              </p>
              <div className="my-3 h-px bg-slate-200" />
              <p className="text-[10px] font-bold uppercase text-slate-400">Cuerpo renderizado</p>
              <pre className="mt-1.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600">
                {renderTemplateSample(draftBody || "—")}
              </pre>
            </div>
          </Card>
        </div>

        {previewTemplate && (
          <TemplatePreviewModal
            preview={previewTemplate}
            onClose={() => setPreviewTemplate(null)}
            onSendTest={() => {
              showToast("Correo de prueba enviado a lucia@turbineh.com");
              setPreviewTemplate(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Plantillas de notificación"
        subtitle="Mensajes multidioma, variables y versiones."
      />
      <Card className="overflow-hidden">
        <Tabs
          items={categories}
          active={activeTab}
          setActive={(v) => setActiveTab(v as TemplateCategory)}
        />
        <FilterBar
          search="Buscar versión, asunto o autor..."
          searchValue={search}
          onSearchChange={setSearch}
        >
          <select
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value as "Todos" | "ES" | "EN")}
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600"
          >
            <option value="Todos">Idioma: Todos (ES / EN)</option>
            <option value="ES">Idioma: ES</option>
            <option value="EN">Idioma: EN</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "Todos" | "Actual" | "Archivada")}
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600"
          >
            <option value="Todos">Estado: Todos</option>
            <option value="Actual">Actual</option>
            <option value="Archivada">Archivada</option>
          </select>
        </FilterBar>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Versión</th>
                <th>Idioma</th>
                <th>Asunto</th>
                <th>Modificado por</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acción</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredTemplates.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => openEditor(t)}
                  className="cursor-pointer"
                >
                  <td className="font-bold tabular-nums">{t.version}</td>
                  <td>
                    <Badge>{t.lang}</Badge>
                  </td>
                  <td className="max-w-xs truncate text-xs text-slate-600">{t.subject}</td>
                  <td>{t.modifiedBy}</td>
                  <td className="tabular-nums">{t.date}</td>
                  <td>
                    <Badge tone={statusTone(t.status)}>{t.status}</Badge>
                  </td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="secondary"
                        icon="eye"
                        onClick={() =>
                          setPreviewTemplate({
                            title: `${t.category} (${t.version})`,
                            lang: t.lang,
                            subject: t.subject,
                            body: t.body,
                          })
                        }
                      >
                        Vista previa
                      </Button>
                      {t.status === "Archivada" && (
                        <Button
                          variant="ghost"
                          onClick={() => {
                            onRestoreVersion(t);
                            showToast(`Versión ${t.version} (${t.lang}) restaurada como Actual`);
                          }}
                        >
                          Restaurar
                        </Button>
                      )}
                    </div>
                  </td>
                  <td className="text-right" title="Abrir editor de plantilla">
                    <Icon name="chevron" size={15} className="inline text-slate-400" />
                  </td>
                </tr>
              ))}
              {filteredTemplates.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-xs text-slate-500">
                    No hay versiones de «{activeTab}» para los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination count={`${filteredTemplates.length} versiones`} />
      </Card>

      {previewTemplate && (
        <TemplatePreviewModal
          preview={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
          onSendTest={() => {
            showToast("Correo de prueba enviado a lucia@turbineh.com");
            setPreviewTemplate(null);
          }}
        />
      )}
    </div>
  );
}

function TemplatePreviewModal({
  preview,
  onClose,
  onSendTest,
}: {
  preview: { title: string; lang: "ES" | "EN"; subject: string; body: string };
  onClose: () => void;
  onSendTest: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-xl shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold">Vista previa · {preview.title}</h3>
              <Badge>{preview.lang}</Badge>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Simulación con variables sustituidas para Nébula Analytics, S.L. (FT-2026-1048).
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="space-y-4 p-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Asunto</p>
            <p className="mt-1 text-sm font-bold text-slate-800">
              {renderTemplateSample(preview.subject)}
            </p>
            <div className="my-3 h-px bg-slate-200" />
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Mensaje</p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
              {renderTemplateSample(preview.body)}
            </pre>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 p-4">
          <Button variant="secondary" icon="send" onClick={onSendTest}>
            Enviar prueba a mi correo
          </Button>
          <Button onClick={onClose}>Cerrar</Button>
        </div>
      </Card>
    </div>
  );
}

const genericConfigs: Record<
  string,
  {
    title: string;
    subtitle: string;
    tabs?: string[];
    headers: string[];
    rows: string[][];
    action?: string;
  }
> = {
  "/presupuestos": {
    title: "Presupuestos",
    subtitle: "Propuestas comerciales, validez y conversión a factura.",
    action: "Nuevo presupuesto",
    headers: ["Presupuesto", "Cliente", "Fecha", "Validez", "Estado", "Total"],
    rows: [
      ["PRE-2026-088", "Nébula Analytics", "12 dic 2026", "15 ene 2027", "Enviado", "6.420,00 €"],
      ["PRE-2026-087", "Arrecife Studio", "09 dic 2026", "09 ene 2027", "Aceptado", "2.890,00 €"],
      [
        "PRE-2026-086",
        "Atelier Costa Brava",
        "02 dic 2026",
        "02 ene 2027",
        "Borrador",
        "4.120,00 €",
      ],
    ],
  },
  "/facturacion-recurrente": {
    title: "Facturación recurrente",
    subtitle: "Suscripciones activas y ejecuciones automáticas de lotes.",
    tabs: ["Próximas a facturar", "Historial de ejecuciones"],
    headers: ["Suscripción", "Cliente", "Próxima emisión", "Plan", "Estado", "Importe", "Acción"],
    rows: [
      ["SUB-0284", "Nébula Analytics", "01 ene 2027", "Growth", "Activa", "2.400,00 €", "Pausar"],
      ["SUB-0271", "Logística Norte 360", "01 ene 2027", "Scale", "Activa", "4.200,00 €", "Pausar"],
      [
        "SUB-0268",
        "Arrecife Studio",
        "01 ene 2027",
        "Growth",
        "Pausada",
        "2.400,00 €",
        "Reactivar suscripción",
      ],
    ],
  },
  "/incidencias": {
    title: "Incidencias",
    subtitle: "Gestiona bloqueos de cobro y conversaciones internas.",
    action: "Nueva incidencia",
    headers: ["Referencia", "Asunto", "Cliente", "Prioridad", "Responsable", "Estado"],
    rows: [
      [
        "INC-0268",
        "Rebote y cobro pendiente",
        "Nébula Analytics",
        "Crítica",
        "Carlos Ruiz",
        "Abierta",
      ],
      ["INC-0266", "Doble pago", "Logística Norte 360", "Alta", "Marta Soler", "Abierta"],
      [
        "INC-0259",
        "Datos fiscales incorrectos",
        "Atelier Costa Brava",
        "Media",
        "Laura Méndez",
        "Cerrada",
      ],
    ],
  },
  "/notificaciones": {
    title: "Notificaciones y envíos",
    subtitle: "Trazabilidad de email, WhatsApp y reintentos.",
    headers: ["Fecha", "Canal", "Destinatario", "Documento", "Estado", "Programación"],
    rows: [
      ["16 dic, 09:00", "Email", "ana@nebula.es", "FT-2026-1048", "Rebote", "Reintento pendiente"],
      ["15 dic, 10:12", "WhatsApp", "+34 612 883 224", "PRE-2026-088", "Entregado", "—"],
      [
        "14 dic, 09:00",
        "Email",
        "finance@arrecife.es",
        "FT-2026-1047",
        "Entregado",
        "Movido a día hábil",
      ],
    ],
  },
  "/admin/asignaciones": {
    title: "Matriz de asignación",
    subtitle: "Titulares de cartera y delegaciones temporales.",
    headers: ["Cliente", "Titular", "Delegado temporal", "Desde", "Hasta", "Estado"],
    rows: [
      ["Nébula Analytics", "Laura Méndez", "Carlos Ruiz", "16 dic 2026", "31 dic 2026", "Activa"],
      ["Logística Norte 360", "Marta Soler", "—", "—", "—", "Sin delegación"],
      [
        "Arrecife Studio",
        "Carlos Ruiz",
        "Lucía Martín",
        "20 dic 2026",
        "06 ene 2027",
        "Programada",
      ],
    ],
  },
};

function GenericPage({
  config,
  nav,
  route,
  showToast,
}: {
  config: (typeof genericConfigs)[string];
  nav: (s: string) => void;
  route: string;
  showToast: (text: string) => void;
}) {
  const [tab, setTab] = useState(config.tabs?.[0] || "");
  const [rows, setRows] = useState(config.rows);

  useEffect(() => {
    setRows(config.rows);
    setTab(config.tabs?.[0] || "");
  }, [route, config]);

  const toggleSubscription = (rowIndex: number) => {
    setRows((prev) =>
      prev.map((r, idx) => {
        if (idx !== rowIndex) return r;
        const isPaused = r[4] === "Pausada";
        const nextStatus = isPaused ? "Activa" : "Pausada";
        const nextAction = isPaused ? "Pausar" : "Reactivar suscripción";
        showToast(
          isPaused
            ? `Suscripción ${r[0]} reactivada correctamente`
            : `Suscripción ${r[0]} pausada`,
        );
        const copy = [...r];
        copy[4] = nextStatus;
        copy[6] = nextAction;
        return copy;
      }),
    );
  };

  return (
    <div>
      <PageHeader
        title={config.title}
        subtitle={config.subtitle}
        actions={config.action && <Button icon="plus">{config.action}</Button>}
      />
      {route === "/facturacion-recurrente" && (
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
          <Metric label="Suscripciones activas" value="142" delta="+6 este mes" />
          <Metric label="Próximo lote · 1 ene" value="162.340 €" delta="138 facturas" />
          <Metric
            label="Errores del último lote"
            value="3"
            delta="Requieren datos fiscales"
            tone="red"
          />
        </div>
      )}
      <Card className="overflow-hidden">
        {config.tabs && <Tabs items={config.tabs} active={tab} setActive={setTab} />}
        <FilterBar />
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                {config.headers.map((h) => (
                  <th key={h} className={h === "Total" || h === "Importe" ? "text-right" : ""}>
                    {h}
                  </th>
                ))}
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr
                  key={ri}
                  onClick={() =>
                    route === "/presupuestos"
                      ? nav("/presupuestos/PRE-2026-088")
                      : route === "/incidencias"
                        ? nav("/incidencias/INC-0268")
                        : undefined
                  }
                  className={
                    route === "/presupuestos" || route === "/incidencias" ? "cursor-pointer" : ""
                  }
                >
                  {r.map((x, i) => (
                    <td
                      key={i}
                      onClick={
                        route === "/facturacion-recurrente" && i === 6
                          ? (e) => {
                              e.stopPropagation();
                            }
                          : undefined
                      }
                      className={`${i === 0 ? "font-bold tabular-nums" : ""} ${/[€]/.test(x) ? "text-right font-bold tabular-nums" : ""}`}
                    >
                      {route === "/facturacion-recurrente" && i === 6 ? (
                        <Button
                          variant={x === "Reactivar suscripción" ? "primary" : "secondary"}
                          onClick={() => toggleSubscription(ri)}
                        >
                          {x}
                        </Button>
                      ) : [
                          "Activo",
                          "Activa",
                          "Abierta",
                          "Cerrada",
                          "Bloqueado",
                          "Entregado",
                          "Rebote",
                          "Enviado",
                          "Aceptado",
                          "Borrador",
                          "Pausada",
                          "Programada",
                          "Actual",
                        ].includes(x) ? (
                        <Badge tone={statusTone(x)}>{x}</Badge>
                      ) : (
                        x
                      )}
                    </td>
                  ))}
                  <td>
                    <Icon name="chevron" size={14} className="text-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination />
      </Card>
    </div>
  );
}

function QuoteDetail({ nav }: { nav: (s: string) => void }) {
  return (
    <div>
      <PageHeader
        title="Presupuesto PRE-2026-088"
        eyebrow="/presupuestos"
        onNavigate={nav}
        subtitle="Nébula Analytics, S.L. · Válido hasta el 15 de enero de 2027"
        actions={
          <>
            <Button variant="secondary" icon="download">
              Descargar PDF
            </Button>
            <Button onClick={() => nav("/facturas/nueva")}>Convertir en factura</Button>
          </>
        }
      />
      <Card className="p-5">
        <div className="flex justify-between">
          <Badge tone="info">Enviado</Badge>
          <p className="text-2xl font-bold tabular-nums">6.420,00 €</p>
        </div>
        <table className="data-table mt-5">
          <thead>
            <tr>
              <th>Concepto</th>
              <th>Cantidad</th>
              <th>Precio</th>
              <th>Impuesto</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">Implantación y onboarding avanzado</td>
              <td>1</td>
              <td>4.500,00 €</td>
              <td>IVA 21%</td>
              <td className="text-right font-bold">5.445,00 €</td>
            </tr>
            <tr>
              <td className="font-semibold">Formación de equipo</td>
              <td>3</td>
              <td>325,00 €</td>
              <td>IVA 21%</td>
              <td className="text-right font-bold">975,00 €</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function IncidentDetail({
  nav,
  modal,
}: {
  nav: (s: string) => void;
  modal: (m: ModalType) => void;
}) {
  const [paused, setPaused] = useState(true);
  return (
    <div>
      <PageHeader
        title="INC-0268 · Rebote y cobro pendiente"
        eyebrow="/incidencias"
        onNavigate={nav}
        subtitle="Nébula Analytics · Factura FT-2026-1048"
        actions={<Button onClick={() => modal("close-incident")}>Cerrar incidencia</Button>}
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_310px]">
        <Card className="p-5">
          <div className="mb-5 flex items-center gap-2">
            <Badge tone="danger">Crítica</Badge>
            <Badge tone="info">Abierta</Badge>
            <Badge tone="warning">Recordatorios pausados</Badge>
          </div>
          <div className="space-y-5">
            <Comment
              initials="CR"
              name="Carlos Ruiz"
              time="14 dic, 16:20"
              text="El email principal está rebotando. He contactado con recepción para validar un contacto alternativo."
            />
            <Comment
              initials="LM"
              name="Lucía Martín"
              time="15 dic, 09:05"
              text="@Carlos mantenemos los recordatorios pausados hasta confirmar el nuevo email. El pago parcial ya aparece en Revolut."
            />
            <Comment
              initials="CR"
              name="Carlos Ruiz"
              time="Hoy, 10:12"
              text="Contacto alternativo confirmado. Pendiente de autorización para reanudar el flujo automático."
            />
          </div>
          <div className="mt-6 rounded-xl border border-slate-200 p-3">
            <textarea
              className="min-h-20 w-full resize-none text-xs outline-none"
              placeholder="Escribe un comentario interno. Usa @ para mencionar..."
            />
            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <label className="flex items-center gap-2 text-[11px] text-slate-600">
                <input type="checkbox" className="accent-violet-500" /> Nota externa para cliente
              </label>
              <Button icon="send">Enviar comentario</Button>
            </div>
          </div>
        </Card>
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-xs font-bold">Automatizaciones</h3>
            <label className="mt-4 flex items-center justify-between gap-3">
              <span className="text-[11px] leading-relaxed text-slate-600">
                Pausar notificaciones automáticas de cobro
              </span>
              <button
                onClick={() => setPaused(!paused)}
                className={`relative h-6 w-11 rounded-full transition ${paused ? "bg-[#7C39EA]" : "bg-slate-300"}`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${paused ? "left-6" : "left-1"}`}
                />
              </button>
            </label>
          </Card>
          <Card className="p-5">
            <h3 className="text-xs font-bold">Información</h3>
            <dl className="mt-4 space-y-3 text-[11px]">
              {[
                ["Responsable", "Carlos Ruiz"],
                ["Creada", "14 dic 2026"],
                ["Cliente", "Nébula Analytics"],
                ["Factura", "FT-2026-1048"],
                ["Adjuntos", "2 archivos"],
              ].map((x) => (
                <div className="flex justify-between" key={x[0]}>
                  <dt className="text-slate-500">{x[0]}</dt>
                  <dd className="font-semibold">{x[1]}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}
function Comment({
  initials,
  name,
  time,
  text,
}: {
  initials: string;
  name: string;
  time: string;
  text: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold">
        {initials}
      </span>
      <div>
        <div className="flex items-center gap-2">
          <b className="text-xs">{name}</b>
          <time className="text-[10px] text-slate-400">{time}</time>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
      </div>
    </div>
  );
}

function Reports() {
  const [report, setReport] = useState("Pagos e impagos · 1 mes");
  return (
    <div>
      <PageHeader
        title="Informes y gestoría"
        subtitle="Analítica financiera, paquetes fiscales y automatizaciones."
      />
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold">Analíticas</h3>
              <p className="mt-1 text-[11px] text-slate-500">Explora y exporta indicadores.</p>
            </div>
            <Button variant="secondary" icon="download">
              Exportar CSV
            </Button>
          </div>
          <select
            value={report}
            onChange={(e) => setReport(e.target.value)}
            className="mt-5 h-10 w-full rounded-lg border border-slate-200 px-3 text-xs font-semibold"
          >
            <option>Pagos e impagos · 1 mes</option>
            <option>Prorrateos</option>
            <option>Ventas por país</option>
            <option>Ventas por centro de coste</option>
          </select>
          <Chart />
        </Card>
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-sm font-bold">Paquete gestoría</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Trimestre" type="select" options={["Q4", "Q3", "Q2"]} />
              <Field label="Año" type="select" options={["2026", "2025"]} />
            </div>
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-800">
              <b>Periodo no cerrado:</b> los documentos incluirán marca de agua BORRADOR.
            </div>
            <Button icon="download" className="mt-4 w-full">
              Generar paquete ZIP
            </Button>
          </Card>
          <Card className="p-5">
            <div className="flex justify-between">
              <h3 className="text-sm font-bold">Envíos programados</h3>
              <button className="text-[11px] font-bold text-violet-600">Configurar</button>
            </div>
            {[
              ["Resumen semanal", "Cada lunes · 08:00"],
              ["Cierre mensual", "Día 2 · 09:00"],
            ].map((x) => (
              <div
                className="mt-3 flex justify-between rounded-lg bg-slate-50 p-3 text-[11px]"
                key={x[0]}
              >
                <span className="font-semibold">{x[0]}</span>
                <span className="text-slate-500">{x[1]}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

function PeriodsHealth({ role }: { role: Role }) {
  return (
    <div>
      <PageHeader
        title="Periodos fiscales y salud"
        subtitle="Cierres contables, integridad de datos y continuidad operativa."
      />
      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-5">
            <h3 className="text-sm font-bold">Periodos fiscales</h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Periodo</th>
                <th>Estado</th>
                <th>Validación</th>
                <th>Cierre</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Q4 2026", "Abierto", "0 borradores · 0 aprobaciones", "—"],
                ["Q3 2026", "Cerrado", "Validado", "04 oct 2026"],
                ["Q2 2026", "Cerrado", "Validado", "03 jul 2026"],
              ].map((x, i) => (
                <tr key={x[0]}>
                  <td className="font-bold">{x[0]}</td>
                  <td>
                    <Badge tone={statusTone(x[1])}>{x[1]}</Badge>
                  </td>
                  <td>{x[2]}</td>
                  <td className="tabular-nums">{x[3]}</td>
                  <td>{i === 0 && <Button variant="secondary">Cerrar periodo</Button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        {role === "Superadmin" ? (
          <Card className="p-5">
            <div className="flex justify-between">
              <div>
                <h3 className="text-sm font-bold">Salud del sistema</h3>
                <p className="mt-1 text-[11px] text-slate-500">Todos los servicios operativos.</p>
              </div>
              <Badge tone="success">Operativo</Badge>
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Base de datos", "Último backup hoy, 03:00", "success"],
                ["Storage PDF / ZIP", "Último backup hoy, 03:15", "success"],
                ["Cola de correo", "3 pendientes · 0 errores", "success"],
                ["Webhooks BrainOS", "1 reintento en curso", "warning"],
              ].map((x) => (
                <div
                  className="flex items-center gap-3 rounded-lg border border-slate-100 p-3"
                  key={x[0]}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${x[2] === "success" ? "bg-emerald-500" : "bg-amber-500"}`}
                  />
                  <div>
                    <p className="text-xs font-semibold">{x[0]}</p>
                    <p className="text-[10px] text-slate-500">{x[1]}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <Button variant="secondary">Ejecutar prueba de restauración simulada</Button>
              <Button icon="download">Descargar respaldo cifrado</Button>
            </div>
          </Card>
        ) : (
          <Card className="flex items-center gap-3 p-6">
            <Icon name="lock" className="text-slate-400" />
            <div>
              <p className="text-sm font-bold">Panel de salud restringido</p>
              <p className="mt-1 text-xs text-slate-500">Disponible únicamente para Superadmin.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

function ConfigPage() {
  const [tab, setTab] = useState("Entidades emisoras");
  return (
    <div className="pb-20">
      <PageHeader
        title="Configuración global"
        subtitle="Parámetros corporativos de facturación, seguridad e integraciones."
      />
      <Card>
        <Tabs
          items={[
            "Entidades emisoras",
            "Fiscalidad y proyectos",
            "Aprobaciones y alertas",
            "Seguridad e integraciones",
          ]}
          active={tab}
          setActive={setTab}
        />
        <div className="p-6">
          {tab === "Entidades emisoras" && (
            <div className="grid gap-4 lg:grid-cols-2">
              {["TurbineH Digital, S.L.", "TurbineH Labs, S.L."].map((x, i) => (
                <div className="rounded-xl border border-slate-200 p-5" key={x}>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm font-bold">{x}</p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {i ? "B-90182734 · Barcelona" : "B-88273645 · Madrid"}
                      </p>
                    </div>
                    <Badge tone="success">Activa</Badge>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-slate-50 p-3">
                      <p className="text-[10px] text-slate-400">Serie ordinaria</p>
                      <p className="mt-1 font-bold">{i ? "FL-2026" : "FT-2026"}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-3">
                      <p className="text-[10px] text-slate-400">Serie rectificativa</p>
                      <p className="mt-1 font-bold">{i ? "FLR-2026" : "FR-2026"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab === "Fiscalidad y proyectos" && (
            <div className="grid gap-5 md:grid-cols-2">
              <Field
                label="Impuesto por defecto"
                type="select"
                options={["IVA 21%", "IVA 10%", "Exento"]}
              />
              <Field
                label="Regla de redondeo"
                type="select"
                options={["Por línea a 2 decimales", "Por total"]}
              />
              <Field label="Moneda base" defaultValue="EUR" />
              <Field label="Proveedor de tipos de cambio" defaultValue="Banco Central Europeo" />
            </div>
          )}
          {tab === "Aprobaciones y alertas" && (
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Umbral de condonación" defaultValue="500,00 €" />
              <Field label="Umbral de rectificativa" defaultValue="500,00 €" />
              <Field label="Alerta de vencimiento" defaultValue="3, 7, 15 y 30 días" />
              <Field label="Revisión anual" defaultValue="Cada 12 meses" />
            </div>
          )}
          {tab === "Seguridad e integraciones" && (
            <div className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Dominios permitidos" defaultValue="turbineh.com" />
                <Field label="Tiempo de inactividad" defaultValue="30 minutos" />
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex justify-between">
                  <div>
                    <p className="text-xs font-bold">API Key · BrainOS Producción</p>
                    <p className="mt-1 font-mono text-[11px] text-slate-500">
                      brn_live_••••••••••84F1
                    </p>
                  </div>
                  <Badge tone="success">Activa</Badge>
                </div>
                <p className="mt-3 text-[10px] text-slate-500">
                  Permisos: invoices:read, clients:read · Límite: 1.000 req/h
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
      <div className="fixed bottom-0 right-0 z-20 flex w-full items-center justify-between border-t border-slate-200 bg-white/95 px-6 py-3 shadow-[0_-8px_24px_rgba(15,23,42,.06)] lg:w-[calc(100%-248px)]">
        <p className="hidden text-[11px] text-slate-500 sm:block">
          Los cambios no se aplicarán de forma retroactiva.
        </p>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary">Simular impacto</Button>
          <Button>Guardar configuración</Button>
        </div>
      </div>
    </div>
  );
}

function Audit() {
  return (
    <div>
      <PageHeader
        title="Auditoría del sistema"
        subtitle="Registro inmutable de acciones sensibles y cambios de datos."
        actions={
          <Button variant="secondary" icon="download">
            Exportar log
          </Button>
        }
      />
      <Card className="overflow-hidden">
        <div className="grid gap-3 border-b border-slate-200 p-4 md:grid-cols-[1fr_auto]">
          <div className="relative">
            <Icon name="search" size={15} className="absolute left-3 top-3 text-slate-400" />
            <input
              className="h-9 w-full rounded-lg border border-slate-200 pl-9 text-xs"
              placeholder="Localizar datos personales de contacto (GDPR)..."
            />
          </div>
          <Button variant="secondary" icon="filter">
            Filtros avanzados
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Fecha / Hora</th>
                <th>Usuario</th>
                <th>Acción</th>
                <th>Tabla / Registro</th>
                <th>IP origen</th>
                <th>Diff</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "16 dic 2026 · 10:42:18",
                  "Lucía Martín",
                  "UPDATE",
                  "clients / CL-1048",
                  "185.82.14.••",
                  "Estado: Pendiente → Activo",
                ],
                [
                  "16 dic 2026 · 10:38:02",
                  "Carlos Ruiz",
                  "CREATE",
                  "incidents / INC-0268",
                  "185.82.14.••",
                  "Registro creado",
                ],
                [
                  "16 dic 2026 · 09:15:44",
                  "Sistema Cron",
                  "SEND",
                  "notifications / NT-8291",
                  "10.0.0.••",
                  "Pendiente → Rebote",
                ],
                [
                  "15 dic 2026 · 18:04:11",
                  "Ana Torres",
                  "APPROVE",
                  "approvals / APR-0192",
                  "185.82.14.••",
                  "Pendiente → Aprobada",
                ],
              ].map((x) => (
                <tr key={x[0]}>
                  {x.map((y, i) => (
                    <td
                      key={i}
                      className={
                        i === 0 || i === 4 ? "font-mono text-[10px]" : i === 2 ? "font-bold" : ""
                      }
                    >
                      {i === 5 ? (
                        <button className="rounded bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600">
                          {y}
                        </button>
                      ) : (
                        y
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination count="18.402 eventos" />
      </Card>
      <p className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
        <Icon name="lock" size={13} /> Registro de solo lectura. La retención configurada es de 7
        años.
      </p>
    </div>
  );
}

function Profile() {
  const [daily, setDaily] = useState(true),
    [weekly, setWeekly] = useState(false),
    [app, setApp] = useState(true);
  return (
    <div>
      <PageHeader
        title="Perfil y preferencias"
        subtitle="Gestiona tus datos y notificaciones personales."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-5 text-sm font-bold">Datos personales</h3>
          <div className="grid gap-4">
            <Field label="Nombre completo" defaultValue="Lucía Martín" />
            <Field label="Email corporativo" defaultValue="lucia@turbineh.com" />
            <Field label="Rol" defaultValue="Superadmin" />
          </div>
          <Button className="mt-5">Guardar cambios</Button>
        </Card>
        <Card className="p-5">
          <h3 className="text-sm font-bold">Preferencias de notificación</h3>
          <p className="mt-1 text-[11px] text-slate-500">Afectan solo a tu usuario.</p>
          <div className="mt-4 space-y-2">
            <Toggle label="Resumen diario por email" value={daily} set={setDaily} />
            <Toggle label="Resumen semanal por email" value={weekly} set={setWeekly} />
            <Toggle label="Alertas dentro de la aplicación" value={app} set={setApp} />
          </div>
          <div className="mt-6 border-t border-slate-200 pt-5">
            <h3 className="text-sm font-bold">Seguridad</h3>
            <Button variant="secondary" className="mt-3">
              Cambiar contraseña
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
function Toggle({
  label,
  value,
  set,
}: {
  label: string;
  value: boolean;
  set: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between rounded-lg border border-slate-100 p-3 text-xs font-semibold">
      <span>{label}</span>
      <button
        onClick={() => set(!value)}
        className={`relative h-6 w-11 rounded-full ${value ? "bg-[#7C39EA]" : "bg-slate-300"}`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${value ? "left-6" : "left-1"}`}
        />
      </button>
    </label>
  );
}

function Auth({ route, nav }: { route: string; nav: (s: string) => void }) {
  const [state, setState] = useState("normal");
  if (route === "/403" || route === "/500")
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F5FA] p-6">
        <Card className="max-w-md p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Icon name={route === "/403" ? "lock" : "alert"} size={25} />
          </div>
          <h1 className="mt-5 text-xl font-bold">
            {route === "/403" ? "Acceso denegado (403)" : "No hemos podido completar la operación"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {route === "/403"
              ? "No tienes permisos suficientes para acceder a esta sección. Contacta con un administrador."
              : "Se ha producido un error controlado. Puedes volver a intentarlo o reportarlo a soporte."}
          </p>
          <div className="mt-5 rounded-lg bg-slate-100 p-3 font-mono text-xs">
            Código de incidencia: ERR-2026-84F1A
          </div>
          <Button className="mt-5" onClick={() => nav("/dashboard")}>
            Volver al dashboard
          </Button>
        </Card>
      </div>
    );
  if (route === "/forgot-password")
    return (
      <AuthShell>
        <h1 className="text-2xl font-bold">Recuperar contraseña</h1>
        <p className="mt-2 text-sm text-slate-500">
          Te enviaremos un enlace seguro si el correo existe.
        </p>
        {state === "sent" ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <b>Solicitud recibida.</b>
            <p className="mt-1 text-xs">Revisa tu bandeja de entrada y la carpeta de spam.</p>
          </div>
        ) : (
          <div className="mt-6">
            <Field label="Correo corporativo" placeholder="nombre@turbineh.com" type="email" />
            <Button className="mt-4 w-full" onClick={() => setState("sent")}>
              Enviar enlace
            </Button>
          </div>
        )}
        <button
          onClick={() => nav("/login")}
          className="mt-5 w-full text-center text-xs font-bold text-violet-600"
        >
          Volver al inicio de sesión
        </button>
      </AuthShell>
    );
  if (route === "/reset-password")
    return (
      <AuthShell>
        <h1 className="text-2xl font-bold">Restablecer contraseña</h1>
        {state === "expired" ? (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <b>Enlace caducado o inválido.</b>
            <p className="mt-1 text-xs">Solicita un nuevo enlace de recuperación.</p>
            <Button className="mt-4" onClick={() => nav("/forgot-password")}>
              Solicitar nuevo enlace
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-6 space-y-4">
              <Field label="Nueva contraseña" type="password" />
              <Field label="Confirmar contraseña" type="password" />
            </div>
            <div className="mt-4 rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
              Mínimo 12 caracteres · una mayúscula · un número · un símbolo · no reutilizar las
              últimas 5 contraseñas.
            </div>
            <Button className="mt-4 w-full">Guardar nueva contraseña</Button>
            <button
              onClick={() => setState("expired")}
              className="mt-3 w-full text-[10px] text-slate-400 underline"
            >
              Previsualizar enlace caducado
            </button>
          </>
        )}
      </AuthShell>
    );
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative hidden overflow-hidden bg-[#1E212B] p-12 text-white lg:flex lg:flex-col">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full border-[90px] border-[#7C39EA]/10" />
        <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full border-[100px] border-white/[.03]" />
        <AppLogo dark />
        <div className="relative z-10 my-auto max-w-xl">
          <Badge tone="orange">Plataforma interna TurbineH</Badge>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight">
            Control financiero preciso.
            <br />
            <span className="text-[#7C39EA]">Decisiones con trazabilidad.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
            Clientes, facturación, cobros y aprobaciones en una única plataforma segura, auditable y
            diseñada para tu operativa diaria.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              ["99,9%", "Disponibilidad"],
              ["100%", "Trazabilidad"],
              ["30 min", "Sesión segura"],
            ].map((x) => (
              <div key={x[0]} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-lg font-bold tabular-nums">{x[0]}</p>
                <p className="mt-1 text-[10px] text-slate-500">{x[1]}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative z-10 text-[10px] text-slate-600">
          © 2026 TurbineH · Uso interno autorizado
        </p>
      </div>
      <div className="flex items-center justify-center bg-[#F7F8FA] p-6">
        <div className="w-full max-w-[420px]">
          <div className="mb-8 lg:hidden">
            <AppLogo />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Bienvenido a FacTurbineH</h2>
          <p className="mt-2 text-sm text-slate-500">Accede con tus credenciales corporativas.</p>
          {state === "expired" && (
            <div className="mt-5 flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              <Icon name="clock" size={16} />
              <span>Tu sesión ha expirado por inactividad. Inicia sesión de nuevo.</span>
            </div>
          )}
          {state === "wrong" && (
            <div className="mt-5 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              <Icon name="alert" size={16} />
              <span>Credenciales incorrectas. Comprueba tu correo y contraseña.</span>
            </div>
          )}
          {state === "locked" && (
            <div className="mt-5 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              <Icon name="lock" size={16} />
              <span>Acceso bloqueado durante 15 minutos por varios intentos fallidos.</span>
            </div>
          )}
          <div className="mt-6 space-y-4">
            <Field label="Correo corporativo" placeholder="nombre@turbineh.com" type="email" />
            <Field label="Contraseña" placeholder="••••••••••••" type="password" />
          </div>
          <div className="mt-3 text-right">
            <button
              onClick={() => nav("/forgot-password")}
              className="text-xs font-semibold text-violet-600"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
          <Button className="mt-5 h-11 w-full" onClick={() => nav("/dashboard")}>
            Iniciar sesión <Icon name="arrow" size={16} />
          </Button>
          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="mb-2 text-center text-[10px] uppercase tracking-wide text-slate-400">
              Previsualizar estados
            </p>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setState("wrong")}
                className="text-[10px] text-slate-500 underline"
              >
                Error credenciales
              </button>
              <button
                onClick={() => setState("locked")}
                className="text-[10px] text-slate-500 underline"
              >
                Bloqueo temporal
              </button>
              <button
                onClick={() => setState("expired")}
                className="text-[10px] text-slate-500 underline"
              >
                Sesión expirada
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F5FA] p-6">
      <Card className="w-full max-w-[430px] p-8">
        <AppLogo />
        <div className="mt-8">{children}</div>
      </Card>
    </div>
  );
}

function Modal({
  type,
  close,
  onConfirm,
  nav,
}: {
  type: ModalType;
  close: () => void;
  onConfirm?: (type: ModalType) => void;
  nav: (s: string) => void;
}) {
  if (type === "none") return null;
  const configs: Record<string, [string, string, string]> = {
    goal: [
      "Configurar objetivo",
      "Define el objetivo mensual. El historial de cambios quedará auditado.",
      "Guardar objetivo",
    ],
    pause: [
      "Pausa temporal",
      "Las facturas ya vencidas mantienen activo su flujo de recobro.",
      "Confirmar pausa",
    ],
    cancel: [
      "Tramitar baja y anonimización",
      "Se cancelarán recurrencias futuras. Las facturas impagadas seguirán activas para cobro.",
      "Confirmar baja",
    ],
    contact: [
      "Añadir contacto",
      "Incorpora un nuevo contacto y configura sus canales autorizados.",
      "Añadir contacto",
    ],
    delegation: [
      "Confirmar delegación",
      "Carlos Ruiz tendrá acceso temporal a esta ficha hasta el 31 de diciembre.",
      "Confirmar delegación",
    ],
    forgive: [
      "Perdonar deuda / Condonación",
      "La solicitud se enviará a la bandeja de aprobaciones del Superadmin.",
      "Enviar a aprobación",
    ],
    approve: [
      "Resolver solicitud",
      "El comentario es obligatorio y quedará registrado en auditoría.",
      "Confirmar decisión",
    ],
    "manual-payment": [
      "Registrar pago manual",
      "Vincula un pago externo y adjunta un justificante si procede.",
      "Registrar pago",
    ],
    "close-incident": [
      "Cerrar incidencia",
      "Debes documentar la resolución antes de cerrar el caso.",
      "Cerrar incidencia",
    ],
    "new-exception": [
      "Nueva excepción comercial",
      "Solicita un descuento o un periodo de carencia para un cliente.",
      "Enviar solicitud",
    ],
    user: [
      "Crear / editar usuario",
      "Configura acceso, rol y asignaciones iniciales.",
      "Guardar usuario",
    ],
  };
  const c = configs[type] || configs.goal;
  const dangerous = type === "cancel" || type === "close-incident";
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-lg shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div>
            <h3 className="text-base font-bold">{c[0]}</h3>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">{c[1]}</p>
          </div>
          <button onClick={close} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="space-y-4 p-5">
          {type === "goal" && (
            <>
              <Field label="Objetivo de facturación mensual" defaultValue="220.000,00 €" />
              <div className="rounded-lg bg-slate-50 p-3 text-[11px] text-slate-500">
                <b>Último cambio:</b> 180.000 € → 220.000 € · Ana Torres · 02 dic 2026
              </div>
            </>
          )}
          {type === "pause" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Fecha inicio" defaultValue="16/12/2026" />
                <Field label="Reactivación estimada" defaultValue="15/01/2027" />
              </div>
              <Field label="Motivo" required placeholder="Describe el motivo..." />
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" defaultChecked className="accent-violet-500" /> Pausar
                notificaciones de impago relacionadas
              </label>
            </>
          )}
          {type === "cancel" && (
            <>
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <b>Saldo pendiente: 4.235,00 €.</b>
                <br />
                Borrado lógico y anonimización GDPR tras finalizar las obligaciones legales.
              </div>
              <Field label="Motivo de baja" required placeholder="Motivo comercial..." />
              <label className="flex items-start gap-2 text-xs">
                <input type="checkbox" className="mt-0.5 accent-violet-500" /> Confirmo que he
                revisado el impacto financiero y las recurrencias activas.
              </label>
            </>
          )}
          {type === "contact" && (
            <>
              <Field label="Nombre y apellidos" required placeholder="Nombre completo" />
              <Field label="Email corporativo" required placeholder="nombre@empresa.com" />
              <Field label="Teléfono" type="tel" optional placeholder="+34 600 000 000" />
              <Field label="Cargo" optional placeholder="Ej. Directora financiera" />

              <div>
                <p className="mb-2 text-xs font-bold text-slate-700">Canales autorizados</p>
                <div className="flex gap-3">
                  <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <input type="checkbox" defaultChecked className="accent-violet-500" />
                    Email
                  </label>
                  <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <input type="checkbox" className="accent-violet-500" />
                    WhatsApp
                  </label>
                </div>
              </div>
            </>
          )}
          {type === "forgive" && (
            <>
              <div className="flex gap-2">
                <button className="flex-1 rounded-lg border-2 border-violet-400 bg-violet-50 p-3 text-xs font-bold text-violet-700">
                  Parcial
                </button>
                <button className="flex-1 rounded-lg border border-slate-200 p-3 text-xs font-bold">
                  Total
                </button>
              </div>
              <Field label="Importe a condonar" defaultValue="2.235,00 €" />
              <Field label="Motivo" required placeholder="Justificación obligatoria..." />
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" defaultChecked className="accent-violet-500" /> Generar nota
                de abono PDF
              </label>
            </>
          )}
          {type === "approve" && (
            <Field
              label="Comentario de resolución"
              required
              placeholder="Justifica la decisión..."
            />
          )}
          {type === "manual-payment" && (
            <>
              <Field label="Importe" required defaultValue="4.235,00 €" />
              <Field label="Fecha del pago" required defaultValue="16/12/2026" />
              <Field
                label="Método"
                type="select"
                options={["Transferencia", "Stripe", "Revolut", "Otro"]}
              />
              <Field label="Referencia" optional />
            </>
          )}
          {type === "close-incident" && (
            <Field
              label="Resolución"
              required
              placeholder="Describe las acciones realizadas y el resultado..."
            />
          )}
          {type === "new-exception" && (
            <>
              <Field
                label="Cliente"
                type="select"
                options={["Nébula Analytics, S.L.", "Arrecife Studio, S.L."]}
              />
              <div className="grid grid-cols-2 gap-3">
                <Field label="% descuento" defaultValue="15%" />
                <Field label="Meses de carencia" defaultValue="0" />
              </div>
              <Field label="Justificación" required />
            </>
          )}
          {type === "delegation" && (
            <div className="rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
              El acceso se revocará automáticamente al finalizar el periodo.
            </div>
          )}
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 p-4">
          <Button variant="secondary" onClick={close}>
            Cancelar
          </Button>
          <Button
            variant={dangerous ? "danger" : "primary"}
            onClick={() => {
              onConfirm?.(type);
              close();
              if (type === "forgive") nav("/aprobaciones");
            }}
          >
            {c[2]}
          </Button>
        </div>
      </Card>
    </div>
  );
}

function App() {
  const [route, setRoute] = useState(() =>
    window.location.pathname === "/" ? "/login" : window.location.pathname,
  );
  const [role, setRole] = useState<Role>("Superadmin");
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [drawer, setDrawer] = useState("");
  const [modal, setModal] = useState<ModalType>("none");
  const [toast, setToast] = useState("");

  const [clients, setClients] = useState<ClientItem[]>(initialClientRows);
  const [users, setUsers] = useState<UserItem[]>(initialUsers);
  const [templates, setTemplates] = useState<TemplateVersion[]>(initialTemplates);

  const navigate = (r: string) => {
    window.history.pushState({}, "", r);
    setRoute(r);
    setDrawer("");
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const fn = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", fn);
    return () => window.removeEventListener("popstate", fn);
  }, []);

  useEffect(() => {
    if (
      role === "Operativo" &&
      (route.startsWith("/admin/") ||
        route === "/clientes/duplicados" ||
        route === "/clientes/revision-anual")
    ) {
      navigate("/403");
    }
  }, [role, route]);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(""), 3200);
  };
  const openModal = (m: ModalType) => setModal(m);

  const handleUpdateClient = (id: string, patch: Partial<ClientItem>) => {
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const handleAddUser = (u: UserItem) => {
    setUsers((prev) => [...prev, u]);
  };

  const handleUpdateUser = (id: string, patch: Partial<UserItem>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)));
  };

  const handleSaveNewTemplateVersion = (
    baseTpl: TemplateVersion,
    subject: string,
    body: string,
  ) => {
    setTemplates((prev) => {
      const sameGroup = prev.filter(
        (t) => t.category === baseTpl.category && t.lang === baseTpl.lang,
      );
      const maxVer = sameGroup.reduce((acc, item) => {
        const num = parseInt(item.version.replace(/\D/g, ""), 10) || 0;
        return Math.max(acc, num);
      }, 0);
      const archivedPrev = prev.map((t) =>
        t.category === baseTpl.category && t.lang === baseTpl.lang && t.status === "Actual"
          ? { ...t, status: "Archivada" as const }
          : t,
      );
      const newVersion: TemplateVersion = {
        id: `TPL-${Date.now()}`,
        category: baseTpl.category,
        version: `v${maxVer + 1}`,
        lang: baseTpl.lang,
        modifiedBy: "Lucía Martín",
        date: "16 dic 2026",
        status: "Actual",
        subject,
        body,
      };
      return [newVersion, ...archivedPrev];
    });
  };

  const handleRestoreTemplateVersion = (targetTpl: TemplateVersion) => {
    setTemplates((prev) =>
      prev.map((t) => {
        if (t.category === targetTpl.category && t.lang === targetTpl.lang) {
          if (t.id === targetTpl.id) {
            return {
              ...t,
              status: "Actual",
              modifiedBy: "Lucía Martín",
              date: "16 dic 2026",
            };
          }
          if (t.status === "Actual") {
            return { ...t, status: "Archivada" };
          }
        }
        return t;
      }),
    );
  };

  const content = useMemo(() => {
    if (route === "/dashboard") return <Dashboard role={role} nav={navigate} modal={openModal} />;
    if (route === "/clientes") return <Clients nav={navigate} role={role} clients={clients} />;
    if (route === "/clientes/nuevo") return <NewClient nav={navigate} />;
    if (route === "/clientes/duplicados") return <Duplicates nav={navigate} />;
    if (route === "/clientes/revision-anual") return <AnnualReview />;
    if (route.startsWith("/clientes/")) {
      const id = route.replace("/clientes/", "");
      return (
        <ClientDetail
          clientId={id}
          clients={clients}
          onUpdateClient={handleUpdateClient}
          role={role}
          nav={navigate}
          modal={openModal}
          showToast={showToast}
        />
      );
    }
    if (route === "/facturas") return <Invoices nav={navigate} />;
    if (route === "/facturas/nueva") return <NewInvoice nav={navigate} />;
    if (route.endsWith("/rectificar")) return <Rectify nav={navigate} />;
    if (route.startsWith("/facturas/")) return <InvoiceDetail nav={navigate} modal={openModal} />;
    if (route === "/presupuestos/PRE-2026-088") return <QuoteDetail nav={navigate} />;
    if (route === "/conciliacion") return <Reconciliation modal={openModal} />;
    if (route === "/aprobaciones") return <Approvals modal={openModal} />;
    if (route === "/incidencias/INC-0268")
      return <IncidentDetail nav={navigate} modal={openModal} />;
    if (route === "/informes") return <Reports />;
    if (route === "/admin/usuarios") return <UsersAdmin users={users} role={role} nav={navigate} />;
    if (route === "/admin/usuarios/nuevo")
      return (
        <CreateUserPage
          users={users}
          onAddUser={handleAddUser}
          nav={navigate}
          showToast={showToast}
        />
      );
    if (route.startsWith("/admin/usuarios/")) {
      const userId = route.replace("/admin/usuarios/", "");
      return (
        <UserDetailPage
          userId={userId}
          users={users}
          currentRole={role}
          onUpdateUser={handleUpdateUser}
          nav={navigate}
          showToast={showToast}
        />
      );
    }
    if (route === "/admin/plantillas")
      return (
        <TemplatesAdmin
          templates={templates}
          onSaveNewVersion={handleSaveNewTemplateVersion}
          onRestoreVersion={handleRestoreTemplateVersion}
          showToast={showToast}
        />
      );
    if (route === "/admin/periodos-y-salud") return <PeriodsHealth role={role} />;
    if (route === "/admin/configuracion") return <ConfigPage />;
    if (route === "/admin/auditoria") return <Audit />;
    if (route === "/perfil") return <Profile />;
    if (genericConfigs[route])
      return (
        <GenericPage
          config={genericConfigs[route]}
          nav={navigate}
          route={route}
          showToast={showToast}
        />
      );
    return <Dashboard role={role} nav={navigate} modal={openModal} />;
  }, [route, role, clients, users, templates]);

  if (["/login", "/forgot-password", "/reset-password", "/403", "/500"].includes(route))
    return <Auth route={route} nav={navigate} />;

  return (
    <div className="min-h-screen bg-[#F7F5FA] text-[#1E212B]">
      <Sidebar
        route={route}
        role={role}
        collapsed={collapsed}
        mobileOpen={mobile}
        onNavigate={navigate}
        onClose={() => setMobile(false)}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <div
        className={`transition-all duration-300 ${collapsed ? "lg:ml-[76px]" : "lg:ml-[248px]"}`}
      >
        <Topbar
          role={role}
          setRole={(r) => {
            setRole(r);
            showToast(`Vista de rol cambiada a ${r}`);
          }}
          onMenu={() => setMobile(true)}
          onNavigate={navigate}
          openDrawer={drawer}
          setOpenDrawer={setDrawer}
        />
        <main className="mx-auto max-w-[1600px] p-4 md:p-6 lg:p-7">{content}</main>
      </div>
      <Drawer type={drawer} onClose={() => setDrawer("")} onNavigate={navigate} />
      <Modal
        type={modal}
        onConfirm={(m) => {
          if (m === "pause" && route.startsWith("/clientes/")) {
            const id = route.replace("/clientes/", "");
            handleUpdateClient(id, { status: "Pausado" });
          }
          if (m === "cancel" && route.startsWith("/clientes/")) {
            const id = route.replace("/clientes/", "");
            handleUpdateClient(id, { status: "Baja" });
          }
        }}
        close={() => {
          setModal("none");
          showToast("Acción guardada correctamente");
        }}
        nav={navigate}
      />
      {toast && (
        <div className="fixed bottom-6 right-6 z-[90] flex items-center gap-3 rounded-xl bg-[#1E212B] px-4 py-3 text-xs font-semibold text-white shadow-2xl">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500">
            <Icon name="check" size={13} />
          </span>
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;