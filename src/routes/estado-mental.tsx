import { createFileRoute } from "@tanstack/react-router";
import { Activity } from "lucide-react";

import { ModulePage } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/estado-mental")({
  head: () =>
    pageHead(
      "Examen del estado mental — Psych Trainer",
      "Módulo opcional de observación y descripción psicopatológica.",
    ),
  component: () => (
    <ModulePage
      icon={Activity}
      title="Examen del estado mental"
      subtitle="Módulo opcional de observación y descripción psicopatológica."
      items={[
        "Conciencia y orientación",
        "Atención y memoria",
        "Pensamiento y sensopercepción",
        "Afectividad y psicomotricidad",
        "Juicio e insight",
      ]}
    />
  ),
});
