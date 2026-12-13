import Link from "next/link";
import type { Edition, SiteMode } from "@prisma/client";
import type { HomePostItem } from "@/lib/queries/home";
import { formatDateShort, formatDateTime } from "@/lib/utils";

interface PlantaoSidebarProps {
  siteMode: SiteMode;
  activeEdition: Edition | null;
  editions: Edition[];
  recentPosts: HomePostItem[];
}

export default function PlantaoSidebar({
  siteMode,
  activeEdition,
  editions,
  recentPosts,
}: PlantaoSidebarProps) {
  if (siteMode === "AO_VIVO") {
    return (
      <aside
        aria-label="Plantão SINUGA — Atualizações em Tempo Real"
        className="col-span-1 md:col-span-4 border-t-2 md:border-t-0 md:border-l border-ink-900/30 pt-6 md:pt-0 md:pl-8"
      >
        <div className="border-b-2 border-ink-900 pb-2 mb-4 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-ink-900">
            Plantão SINUGA
          </h2>
          <span className="border border-accent-600 px-2 py-0.5 text-[10px] font-sans font-bold uppercase tracking-[0.16em] text-accent-600">
            Ao Vivo
          </span>
        </div>

        {recentPosts.length === 0 ? (
          <p className="sinuga-body text-sm text-ink-600">
            Nenhuma nota publicada pela redação até o momento. Os boletins dos
            comitês aparecerão nesta coluna assim que forem enviados.
          </p>
        ) : (
          <ul className="divide-y divide-ink-900/20">
            {recentPosts.map((post) => (
              <li key={post.id} className="py-4 first:pt-0 last:pb-0">
                <article>
                  <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.12em] text-accent-600 mb-1">
                    <time dateTime={new Date(post.createdAt).toISOString()}>
                      {formatDateTime(post.createdAt)}
                    </time>
                  </p>
                  <h3 className="font-serif text-lg font-bold leading-snug text-ink-900 mb-1.5">
                    {post.title}
                  </h3>
                  <p className="font-serif text-sm leading-relaxed text-ink-600">
                    {post.content}
                  </p>
                  <p className="mt-2 text-[11px] font-sans uppercase tracking-[0.1em] text-ink-500">
                    Redação: {post.author.name ?? "Imprensa SINUGA"}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </aside>
    );
  }

  if (siteMode === "PREPARACAO") {
    return (
      <aside
        aria-label="Cronograma e Chamada de Inscrições"
        className="col-span-1 md:col-span-4 border-t-2 md:border-t-0 md:border-l border-ink-900/30 pt-6 md:pt-0 md:pl-8"
      >
        <div className="border-b-2 border-ink-900 pb-2 mb-4">
          <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-ink-900">
            Cronograma Oficial
          </h2>
        </div>

        <div className="border border-ink-900/30 bg-parchment-100/70 p-4 mb-5">
          <p className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-accent-600 mb-1">
            Edição em Preparação
          </p>
          <h3 className="font-serif text-lg font-bold text-ink-900 mb-2">
            {activeEdition
              ? `SINUGA ${activeEdition.year}`
              : "Próxima Edição SINUGA"}
          </h3>
          <dl className="space-y-2 text-sm font-sans text-ink-700">
            <div className="flex justify-between gap-2 border-b border-ink-900/15 pb-1.5">
              <dt className="font-semibold">Abertura</dt>
              <dd>
                {activeEdition?.startDate
                  ? formatDateShort(activeEdition.startDate)
                  : "A definir"}
              </dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-ink-900/15 pb-1.5">
              <dt className="font-semibold">Encerramento</dt>
              <dd>
                {activeEdition?.endDate
                  ? formatDateShort(activeEdition.endDate)
                  : "A definir"}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="font-semibold">Local</dt>
              <dd className="text-right">Colégio Estadual Dr. Galdino</dd>
            </div>
          </dl>
        </div>

        <p className="sinuga-body text-sm mb-4">
          Fique atento às datas de inscrição e à publicação dos guias de estudo
          pelos canais oficiais da organização estudantil.
        </p>

        <Link
          href="/editorial"
          className="inline-flex w-full min-h-[44px] items-center justify-center border border-ink-900 px-4 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-ink-900 hover:text-parchment-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          Ver Detalhes da Organização
        </Link>
      </aside>
    );
  }

  // Modo padrão: OCIOSO (Destaques do Acervo)
  return (
    <aside
      aria-label="Edições Catalogadas no Acervo"
      className="col-span-1 md:col-span-4 border-t-2 md:border-t-0 md:border-l border-ink-900/30 pt-6 md:pt-0 md:pl-8"
    >
      <div className="border-b-2 border-ink-900 pb-2 mb-4">
        <h2 className="font-serif text-2xl font-black uppercase tracking-tight text-ink-900">
          Arquivo de Edições
        </h2>
      </div>

      {editions.length === 0 ? (
        <p className="sinuga-body text-sm text-ink-600">
          Nenhuma edição catalogada no arquivo local até o momento.
        </p>
      ) : (
        <ul className="divide-y divide-ink-900/20">
          {editions.map((edition) => (
            <li key={edition.id} className="py-3.5 first:pt-0">
              <article>
                <p className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-accent-600 mb-1">
                  Edição {edition.year}
                </p>
                <h3 className="font-serif text-base font-bold leading-snug text-ink-900 mb-1">
                  {edition.theme}
                </h3>
                {edition.startDate && (
                  <p className="text-xs font-sans text-ink-600">
                    Realizada em {formatDateShort(edition.startDate)}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 pt-4 border-t border-ink-900/20">
        <Link
          href="/acervo"
          className="inline-flex w-full min-h-[44px] items-center justify-center border border-ink-900 px-4 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-ink-900 hover:text-parchment-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          Explorar Todo o Acervo
        </Link>
      </div>
    </aside>
  );
}
