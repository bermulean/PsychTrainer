import { createContext, useContext, useState, type ReactNode } from "react";

export type CaseStatus = "Borrador" | "En revisión" | "Aprobado";

export type DemoCase = {
  id: string;
  title: string;
  category: string;
  level: string;
  status: CaseStatus;
  note: string;
};

const initialCases: DemoCase[] = [
  {
    id: "PT-001",
    title: "Caso demostrativo pendiente de validación",
    category: "Caso de muestra",
    level: "Introductorio",
    status: "Borrador",
    note: "Contenido ilustrativo. No utilizar como material diagnóstico hasta completar revisión y referencias.",
  },
];

// Local demo state: it survives moving between screens and resets on reload.
function useDemoState() {
  const [cases, setCases] = useState(initialCases);
  const [attempt, setAttempt] = useState("");
  const [revealed, setRevealed] = useState(1);
  const [showFeedback, setShowFeedback] = useState(false);
  const [profile, setProfile] = useState<"Estudiante" | "Profesional">("Estudiante");

  const setStatus = (id: string, status: CaseStatus) =>
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));

  return {
    cases,
    approve: (id: string) => setStatus(id, "Aprobado"),
    reject: (id: string) => setStatus(id, "Borrador"),
    attempt,
    setAttempt,
    revealed,
    setRevealed,
    showFeedback,
    setShowFeedback,
    profile,
    toggleProfile: () => setProfile((p) => (p === "Estudiante" ? "Profesional" : "Estudiante")),
  };
}

const AppStateContext = createContext<ReturnType<typeof useDemoState> | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const state = useDemoState();
  return <AppStateContext.Provider value={state}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const state = useContext(AppStateContext);
  if (!state) throw new Error("useAppState must be used inside AppStateProvider");
  return state;
}
