import type { ReactNode } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";

export function PageHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function ModulePage({
  icon: Icon,
  title,
  subtitle,
  items,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  items: string[];
}) {
  return (
    <>
      <PageHeading eyebrow="MÓDULO DE APRENDIZAJE" title={title} subtitle={subtitle} />
      <div className="module-list">
        {items.map((item, i) => (
          <div className="module-list-item" key={item}>
            <span className="list-number">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <b>{item}</b>
              <p>Contenido, ejercicios y referencias académicas pendientes de incorporación.</p>
            </div>
            <ChevronRight size={17} />
          </div>
        ))}
      </div>
    </>
  );
}
