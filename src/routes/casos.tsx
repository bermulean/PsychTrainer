import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList } from "lucide-react";

import { PageHeading } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/casos")({
  head: () =>
    pageHead(
      "Casos clínicos extensos — Psych Trainer",
      "Ejercicios integradores con historia, evaluación, hipótesis y formulación.",
    ),
  component: CasesPage,
});

function CasesPage() {
  return (
    <>
      <PageHeading
        eyebrow="ANÁLISIS EN PROFUNDIDAD"
        title="Casos clínicos extensos"
        subtitle="Ejercicios integradores con historia, evaluación, hipótesis y formulación."
      />
      <div className="panel empty-state">
        <ClipboardList size={32} />
        <h3>Primera colección en preparación</h3>
        <p>
          Los casos extensos se publicarán semanal o quincenalmente, una vez validados y aprobados.
        </p>
        <span className="soft-tag">Colección inicial planificada: 30 casos</span>
      </div>
    </>
  );
}
