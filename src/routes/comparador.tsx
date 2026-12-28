import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GitCompareArrows } from "lucide-react";

import { PageHeading } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/comparador")({
  head: () =>
    pageHead(
      "Comparador DSM / CIE — Psych Trainer",
      "Estudiá cómo cada clasificación organiza y describe los cuadros de salud mental.",
    ),
  component: Comparator,
});

function Comparator() {
  const [topic, setTopic] = useState("trastornos de ansiedad");

  return (
    <>
      <PageHeading
        eyebrow="CONSULTA COMPARATIVA"
        title="Comparador DSM / CIE"
        subtitle="Estudiá cómo cada clasificación organiza y describe los cuadros de salud mental."
      />
      <div className="panel">
        <label htmlFor="topic">Buscar categoría o diagnóstico</label>
        <input
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Ej. trastornos de ansiedad"
        />
        <div className="empty-state">
          <GitCompareArrows size={30} />
          <h3>Comparación académica en preparación</h3>
          <p>
            La ficha mostrará denominaciones, criterios resumidos, códigos, exclusiones y
            diferencias conceptuales verificadas para: <b>{topic || "tu búsqueda"}</b>.
          </p>
          <span className="soft-tag">Pendiente de carga de fuentes y validación</span>
        </div>
      </div>
    </>
  );
}
