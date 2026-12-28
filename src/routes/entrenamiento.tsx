import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Sparkles } from "lucide-react";

import { PageHeading } from "@/components/page-parts";
import { useAppState } from "@/lib/app-state";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/entrenamiento")({
  head: () =>
    pageHead(
      "Entrenamiento diario — Psych Trainer",
      "Un ejercicio de reconocimiento clínico con información progresiva.",
    ),
  component: Training,
});

function cluePreview(n: number) {
  return n === 1
    ? "Se presentará el motivo de consulta y el contexto general del caso ficticio."
    : "Se incorporará información clínica validada correspondiente a esta etapa.";
}

function Training() {
  const { attempt, setAttempt, revealed, setRevealed, showFeedback, setShowFeedback } =
    useAppState();

  return (
    <>
      <PageHeading
        eyebrow="ENTRENAMIENTO DIARIO · DEMOSTRACIÓN"
        title="Caso del día"
        subtitle="Un ejercicio de reconocimiento clínico con información progresiva."
      />
      <div className="training-layout">
        <section className="panel case-panel">
          <div className="case-top">
            <span className="soft-tag">CASO DE MUESTRA</span>
            <span className="muted">Sin límite de intentos</span>
          </div>
          <h2>Una presentación para explorar</h2>
          <p className="case-intro">
            Esta pantalla muestra cómo funcionará la dinámica. El contenido clínico de producción se
            incorporará una vez revisado y aprobado.
          </p>
          <div className="clue-list">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div className={`clue ${n <= revealed ? "revealed" : ""}`} key={n}>
                <span className="clue-num">{n <= revealed ? <CheckCircle2 size={15} /> : n}</span>
                <div>
                  <b>Pista {n}</b>
                  <p>{n <= revealed ? cluePreview(n) : "Pista todavía no revelada."}</p>
                </div>
                {n === revealed && n < 6 && (
                  <button className="text-btn" onClick={() => setRevealed(revealed + 1)}>
                    Ver siguiente
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="answer-area">
            <label htmlFor="diagnosis">Tu hipótesis diagnóstica</label>
            <input
              id="diagnosis"
              value={attempt}
              onChange={(e) => setAttempt(e.target.value)}
              placeholder="Escribí o buscá un diagnóstico..."
            />
            <button className="primary-btn" onClick={() => setShowFeedback(true)}>
              Registrar respuesta
            </button>
            {showFeedback && (
              <div className="inline-note">
                Modo demostración: el motor de corrección y la taxonomía diagnóstica se conectarán
                al banco validado.
              </div>
            )}
          </div>
        </section>
        <aside className="panel side-panel">
          <h3>Tu sesión</h3>
          <div className="session-stat">
            <span>Pistas reveladas</span>
            <b>{revealed} / 6</b>
          </div>
          <div className="progress-track">
            <span style={{ width: `${(revealed / 6) * 100}%` }} />
          </div>
          <div className="session-stat">
            <span>Intentos</span>
            <b>Ilimitados</b>
          </div>
          <div className="session-divider" />
          <h3>Objetivo de aprendizaje</h3>
          <p className="muted">
            Identificar datos relevantes, formular una hipótesis y reconocer qué información falta
            para sostenerla.
          </p>
          <div className="tip-box">
            <Sparkles size={16} />
            <p>La justificación diagnóstica será opcional y tendrá devolución formativa.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
