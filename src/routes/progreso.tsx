import { createFileRoute } from "@tanstack/react-router";
import { ChartNoAxesCombined } from "lucide-react";

import { PageHeading } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/progreso")({
  head: () =>
    pageHead(
      "Tu progreso — Psych Trainer",
      "Una lectura de tu recorrido de aprendizaje, sin rankings ni comparaciones.",
    ),
  component: Progress,
});

function Progress() {
  return (
    <>
      <PageHeading
        eyebrow="SEGUIMIENTO PERSONAL"
        title="Tu progreso"
        subtitle="Una lectura de tu recorrido de aprendizaje, sin rankings ni comparaciones con otras personas."
      />
      <div className="stats-grid">
        <div className="stat-card">
          <span>Casos resueltos</span>
          <b>—</b>
          <small>Se activa con el banco de casos</small>
        </div>
        <div className="stat-card">
          <span>Precisión diagnóstica</span>
          <b>—</b>
          <small>Sin datos todavía</small>
        </div>
        <div className="stat-card">
          <span>Racha de práctica</span>
          <b>—</b>
          <small>Se registra por día</small>
        </div>
      </div>
      <div className="panel empty-state">
        <ChartNoAxesCombined size={30} />
        <h3>Tu historial aparecerá aquí</h3>
        <p>
          Las métricas se calcularán a partir de tus respuestas, pistas utilizadas y patrones de
          razonamiento.
        </p>
      </div>
    </>
  );
}
