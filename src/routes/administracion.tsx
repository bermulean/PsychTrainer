import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, ShieldCheck } from "lucide-react";
import { z } from "zod";

import { PageHeading } from "@/components/page-parts";
import { useAppState, type CaseStatus } from "@/lib/app-state";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/administracion")({
  validateSearch: z.object({ q: z.string().optional().catch(undefined) }),
  head: () =>
    pageHead(
      "Administración de casos — Psych Trainer",
      "Revisá el contenido y controlá qué material puede publicarse.",
    ),
  component: Admin,
});

const statusClass: Record<CaseStatus, string> = {
  Aprobado: "approved",
  "En revisión": "review",
  Borrador: "draft",
};

function Admin() {
  const { q } = Route.useSearch();
  const query = q ?? "";
  const navigate = Route.useNavigate();
  const { cases, approve, reject } = useAppState();
  const filtered = cases.filter((c) =>
    `${c.title} ${c.category} ${c.status}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <PageHeading
        eyebrow="PANEL PRIVADO"
        title="Administración de casos"
        subtitle="Revisá el contenido y controlá qué material puede publicarse."
        action={
          <button className="primary-btn">
            <Plus size={16} /> Nuevo caso
          </button>
        }
      />
      <div className="admin-banner">
        <ShieldCheck size={19} />
        <div>
          <b>Área administrativa</b>
          <p>
            En producción, el acceso estará restringido mediante roles y políticas de seguridad del
            servidor.
          </p>
        </div>
      </div>
      <div className="panel">
        <div className="admin-toolbar">
          <div>
            <h3>Banco de casos</h3>
            <p className="muted">Revisión y estado editorial</p>
          </div>
          <div className="search-box">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) =>
                navigate({
                  to: ".",
                  search: e.target.value ? { q: e.target.value } : {},
                  replace: true,
                })
              }
              placeholder="Buscar casos..."
              aria-label="Buscar casos"
            />
          </div>
        </div>
        <div className="case-table">
          {filtered.map((c) => (
            <div className="case-row" key={c.id}>
              <div className="case-id">{c.id}</div>
              <div className="case-details">
                <b>{c.title}</b>
                <small>
                  {c.category} · {c.level}
                </small>
                <small>{c.note}</small>
              </div>
              <span className={`status ${statusClass[c.status]}`}>{c.status}</span>
              <div className="row-actions">
                {c.status !== "Aprobado" && (
                  <button className="small-btn approve" onClick={() => approve(c.id)}>
                    Aprobar
                  </button>
                )}
                <button className="small-btn" onClick={() => reject(c.id)}>
                  Devolver
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="footnote">
          Esta interfaz es una demostración local. La aprobación persistente y los permisos reales
          todavía no están conectados.
        </p>
      </div>
    </>
  );
}
