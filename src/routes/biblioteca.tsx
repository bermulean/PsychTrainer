import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";

import { ModulePage } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/biblioteca")({
  head: () =>
    pageHead(
      "Biblioteca de estudio — Psych Trainer",
      "Referencias y materiales de consulta organizados por módulo.",
    ),
  component: () => (
    <ModulePage
      icon={BookOpen}
      title="Biblioteca de estudio"
      subtitle="Referencias y materiales de consulta organizados por módulo."
      items={[
        "DSM-5-TR · referencias y guías de consulta",
        "CIE-10 OMS y adaptaciones nacionales",
        "CIE-11 OMS",
        "Psicopatología y evaluación psicológica",
        "Bibliografía por diagnóstico",
      ]}
    />
  ),
});
