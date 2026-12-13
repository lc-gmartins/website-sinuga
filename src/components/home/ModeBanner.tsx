import type { Edition, SiteMode } from "@prisma/client";
import { formatDateShort } from "@/lib/utils";

interface ModeBannerProps {
  siteMode: SiteMode;
  activeEdition: Edition | null;
  updatedAt: Date;
}

const MODE_META: Record<
  SiteMode,
  { badge: string; label: string; summary: string }
> = {
  OCIOSO: {
    badge: "ACERVO HISTÓRICO",
    label: "Modo Arquivo",
    summary: "Memória documental das edições realizadas no Colégio Estadual Dr. Galdino do Valle Filho.",
  },
  PREPARACAO: {
    badge: "INSCRIÇÕES E PREPARATIVOS",
    label: "Modo Preparação",
    summary: "Convocação oficial de delegações, cronograma de atividades e guias preparatórios.",
  },
  AO_VIVO: {
    badge: "COBERTURA AO VIVO",
    label: "Plantão SINUGA Ativo",
    summary: "Acompanhe em tempo real os despachos da equipe de imprensa durante os comitês.",
  },
};

export default function ModeBanner({
  siteMode,
  activeEdition,
  updatedAt,
}: ModeBannerProps) {
  const meta = MODE_META[siteMode];

  return (
    <section
      aria-label="Estado editorial da publicação"
      className="mb-6 sm:mb-8 border-y border-ink-900/70 bg-parchment-100/70 px-3 py-2.5 sm:px-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-block border border-accent-600 bg-accent-600 px-2 py-0.5 text-[11px] font-sans font-bold tracking-[0.16em] uppercase text-parchment-50">
            {meta.badge}
          </span>
          <span className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-ink-900">
            {activeEdition
              ? `Edição ${activeEdition.year}`
              : "Arquivo Institucional"}
          </span>
          <span className="hidden md:inline text-xs font-serif italic text-ink-600">
            {meta.summary}
          </span>
        </div>

        <p className="text-[11px] font-sans uppercase tracking-[0.12em] text-ink-600">
          Atualizado em{" "}
          <time dateTime={new Date(updatedAt).toISOString()}>
            {formatDateShort(updatedAt)}
          </time>
        </p>
      </div>
    </section>
  );
}
