import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Brain,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  GitCompareArrows,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import { PageHeading } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Psych Trainer — Entrenamiento clínico",
      "Práctica progresiva en psicopatología, diagnóstico diferencial y formulación psicológica.",
    ),
  component: Dashboard,
});

const modules = [
  {
    to: "/entrenamiento",
    icon: CalendarDays,
    title: "Entrenamiento diario",
    desc: "Dos casos breves por día.",
    meta: "Práctica diaria",
  },
  {
    to: "/comparador",
    icon: GitCompareArrows,
    title: "Comparador DSM / CIE",
    desc: "Explorá diferencias entre clasificaciones.",
    meta: "Consulta académica",
  },
  {
    to: "/casos",
    icon: ClipboardList,
    title: "Casos extensos",
    desc: "Análisis clínico en profundidad.",
    meta: "Semanal o quincenal",
  },
  {
    to: "/formulacion",
    icon: Stethoscope,
    title: "Formulación clínica",
    desc: "De la hipótesis a los objetivos.",
    meta: "Módulo práctico",
  },
] as const;

function Dashboard() {
  return (
    <>
      <PageHeading
        eyebrow="TU ESPACIO DE APRENDIZAJE"
        title="Entrená tu razonamiento clínico."
        subtitle="Práctica progresiva en psicopatología, diagnóstico diferencial y formulación psicológica."
        action={
          <span className="date-chip">
            <CalendarDays size={15} /> Tu práctica diaria
          </span>
        }
      />
      <div className="welcome-card">
        <div className="welcome-copy">
          <span className="soft-tag">
            <Sparkles size={13} /> DOS DESAFÍOS DIARIOS
          </span>
          <h2>
            Un espacio para pensar
            <br />
            cada caso con profundidad.
          </h2>
          <p>Reconocé patrones, contrastá hipótesis y fortalecé tu criterio clínico a tu ritmo.</p>
          <Link className="primary-btn" to="/entrenamiento">
            Comenzar entrenamiento <ChevronRight size={16} />
          </Link>
        </div>
        <div className="welcome-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="brain-tile">
            <Brain size={76} strokeWidth={1.15} />
          </div>
          <span className="float-chip chip-a">Psicopatología</span>
          <span className="float-chip chip-b">Razonamiento</span>
        </div>
      </div>
      <div className="section-row">
        <div>
          <h3>Tu recorrido</h3>
          <p>Los módulos de tu entrenamiento</p>
        </div>
        <span className="muted">Versión inicial</span>
      </div>
      <div className="module-grid">
        {modules.map(({ to, icon: Icon, title, desc, meta }) => (
          <Link className="module-card" key={to} to={to}>
            <div className="module-icon">
              <Icon size={20} />
            </div>
            <div className="module-text">
              <b>{title}</b>
              <p>{desc}</p>
              <small>{meta}</small>
            </div>
            <ChevronRight className="module-arrow" size={17} />
          </Link>
        ))}
      </div>
      <div className="notice">
        <ShieldCheck size={18} />
        <div>
          <b>Contenido educativo y casos ficticios</b>
          <p>
            La plataforma está diseñada para estudiar y entrenar razonamiento clínico. No sustituye
            una evaluación profesional ni constituye una herramienta de diagnóstico de personas
            reales.
          </p>
        </div>
      </div>
    </>
  );
}
