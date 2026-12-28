import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Activity,
  BookOpen,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronRight,
  ClipboardList,
  GitCompareArrows,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  Settings,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";

import { useAppState } from "@/lib/app-state";

const nav = [
  { to: "/", label: "Inicio", icon: LayoutDashboard, group: "PRINCIPAL" },
  { to: "/entrenamiento", label: "Entrenamiento diario", icon: CalendarDays, group: "PRINCIPAL" },
  {
    to: "/comparador",
    label: "Comparador DSM / CIE",
    icon: GitCompareArrows,
    group: "APRENDIZAJE",
  },
  { to: "/casos", label: "Casos extensos", icon: ClipboardList, group: "APRENDIZAJE" },
  { to: "/estado-mental", label: "Estado mental", icon: Activity, group: "APRENDIZAJE" },
  { to: "/formulacion", label: "Formulación clínica", icon: Stethoscope, group: "APRENDIZAJE" },
  { to: "/progreso", label: "Mi progreso", icon: ChartNoAxesCombined, group: "SEGUIMIENTO" },
  { to: "/biblioteca", label: "Biblioteca", icon: BookOpen, group: "SEGUIMIENTO" },
  { to: "/administracion", label: "Administración", icon: ShieldCheck, group: "ADMINISTRACIÓN" },
] as const;

const groups = ["PRINCIPAL", "APRENDIZAJE", "SEGUIMIENTO", "ADMINISTRACIÓN"] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileNav, setMobileNav] = useState(false);
  const { profile, toggleProfile } = useAppState();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = nav.find((n) => n.to === pathname);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Brain size={21} />
          </div>
          <div>
            <b>psych trainer</b>
            <small>ENTRENAMIENTO CLÍNICO</small>
          </div>
          <button
            className="icon-btn mobile-close"
            aria-label="Cerrar menú"
            onClick={() => setMobileNav(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="profile-switch">
          <span className="avatar">PT</span>
          <div>
            <b>Mi espacio</b>
            <small>Perfil de aprendizaje</small>
          </div>
          <span className="online-dot" />
        </div>
        {groups.map((group) => (
          <div className="nav-group" key={group}>
            <p>{group}</p>
            {nav
              .filter((n) => n.group === group)
              .map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-item ${pathname === item.to ? "active" : ""}`}
                  onClick={() => setMobileNav(false)}
                >
                  <item.icon size={17} />
                  <span>{item.label}</span>
                  {item.to === "/administracion" && <LockKeyhole size={13} className="nav-lock" />}
                </Link>
              ))}
          </div>
        ))}
        <div className="sidebar-bottom">
          <div className="privacy">
            <ShieldCheck size={16} />
            <span>Espacio privado</span>
          </div>
          <button className="nav-item">
            <Settings size={17} />
            <span>Configuración</span>
          </button>
          <small>Versión inicial · 0.1.0</small>
        </div>
      </aside>
      {mobileNav && <div className="scrim" onClick={() => setMobileNav(false)} />}
      <main className="main">
        <header className="topbar">
          <button
            className="icon-btn mobile-menu"
            aria-label="Abrir menú"
            onClick={() => setMobileNav(true)}
          >
            <Menu size={20} />
          </button>
          <div className="breadcrumb">
            Psych Trainer <ChevronRight size={14} />
            <b>{current?.label}</b>
          </div>
          <div className="top-actions">
            <span className="date-label">Lunes · Espacio de práctica</span>
            <button className="profile-pill" onClick={toggleProfile}>
              <span className="avatar small">PT</span>
              {profile}
              <ChevronRight size={14} />
            </button>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
