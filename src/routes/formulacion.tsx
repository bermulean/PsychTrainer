import { createFileRoute } from "@tanstack/react-router";
import { Stethoscope } from "lucide-react";

import { ModulePage } from "@/components/page-parts";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/formulacion")({
  head: () =>
    pageHead(
      "Formulación clínica — Psych Trainer",
      "Organizá hipótesis comprensivas del caso antes de pensar en objetivos de intervención.",
    ),
  component: () => (
    <ModulePage
      icon={Stethoscope}
      title="Formulación clínica"
      subtitle="Organizá hipótesis comprensivas del caso antes de pensar en objetivos de intervención."
      items={[
        "Factores predisponentes",
        "Factores precipitantes",
        "Factores mantenedores",
        "Factores protectores",
        "Hipótesis y objetivos terapéuticos",
      ]}
    />
  ),
});
