import Image from "next/image";
import Link from "next/link";
import type { Edition, SiteMode } from "@prisma/client";
import type { HomePostItem } from "@/lib/queries/home";
import { formatDateLong, formatDateTime } from "@/lib/utils";

interface EditorialHeroProps {
  siteMode: SiteMode;
  activeEdition: Edition | null;
  recentPosts: HomePostItem[];
}

function EditionDates({ edition }: { edition: Edition }) {
  if (!edition.startDate && !edition.endDate) return null;

  return (
    <p className="text-xs font-sans uppercase tracking-[0.14em] text-ink-600">
      {edition.startDate && (
        <time dateTime={new Date(edition.startDate).toISOString()}>
          {formatDateLong(edition.startDate)}
        </time>
      )}
      {edition.startDate && edition.endDate && " a "}
      {edition.endDate && (
        <time dateTime={new Date(edition.endDate).toISOString()}>
          {formatDateLong(edition.endDate)}
        </time>
      )}
    </p>
  );
}

export default function EditorialHero({
  siteMode,
  activeEdition,
  recentPosts,
}: EditorialHeroProps) {
  const leadPost = recentPosts[0] ?? null;
  const secondaryPosts = recentPosts.slice(1, 3);

  if (siteMode === "PREPARACAO") {
    return (
      <main
        aria-label="Manchete Principal — Chamada para a Edição"
        className="col-span-1 md:col-span-8"
      >
        <article className="border-b-2 border-ink-900 pb-6">
          <p className="sinuga-kicker mb-2">
            Edital e Preparação —{" "}
            {activeEdition ? `SINUGA ${activeEdition.year}` : "Próxima Edição"}
          </p>
          <h2 className="sinuga-headline mb-4">
            {activeEdition?.theme ??
              "Abertura dos Trabalhos Preparatórios da Simulação"}
          </h2>
          {activeEdition && (
            <div className="mb-4">
              <EditionDates edition={activeEdition} />
            </div>
          )}
          <p className="sinuga-body mb-6">
            {activeEdition?.description ??
              "O Colégio Estadual Dr. Galdino do Valle Filho convoca estudantes e delegações interessadas para a nova edição da SINUGA. Consulte os documentos oficiais, prazos e diretrizes de participação."}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/editorial"
              className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 bg-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-600 hover:border-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
            >
              Consultar Projeto e Diretrizes
            </Link>
            <Link
              href="/acervo"
              className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
            >
              Explorar Edições Anteriores
            </Link>
          </div>
        </article>

        <section
          aria-label="Orientações Gerais para Delegações"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <article className="border-r-0 sm:border-r border-ink-900/20 sm:pr-6">
            <h3 className="font-serif text-xl font-bold text-ink-900 mb-2">
              Quem Pode Participar
            </h3>
            <p className="sinuga-body text-sm">
              Estudantes do 9º ano do Ensino Fundamental à 3ª série do Ensino
              Médio, além de delegações externas. A preparação inclui a
              &ldquo;Simulação da Simulação&rdquo; e entrega de DPO no
              credenciamento.
            </p>
          </article>
          <article>
            <h3 className="font-serif text-xl font-bold text-ink-900 mb-2">
              Comitês e Imprensa
            </h3>
            <p className="sinuga-body text-sm">
              Os trabalhos reúnem o Conselho de Segurança, o Tribunal Penal
              Internacional, a equipe de Staff e o jornal SINUGA NEWS no
              Plantão SINUGA.
            </p>
          </article>
        </section>
      </main>
    );
  }

  if (siteMode === "AO_VIVO") {
    const leadImage = leadPost?.mediaFiles[0] ?? null;

    return (
      <main
        aria-label="Manchete Principal — Cobertura Ao Vivo"
        className="col-span-1 md:col-span-8"
      >
        <article className="border-b-2 border-ink-900 pb-6">
          <p className="sinuga-kicker mb-2">
            Edição em Curso —{" "}
            {activeEdition ? `SINUGA ${activeEdition.year}` : "Sessões Ativas"}
          </p>
          <h2 className="sinuga-headline mb-3">
            {leadPost?.title ??
              activeEdition?.theme ??
              "Sessões Diplomáticas em Andamento"}
          </h2>

          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-sans uppercase tracking-[0.12em] text-ink-600">
            {leadPost ? (
              <>
                <span>Por {leadPost.author.name ?? "Redação SINUGA"}</span>
                <time dateTime={new Date(leadPost.createdAt).toISOString()}>
                  {formatDateTime(leadPost.createdAt)}
                </time>
              </>
            ) : (
              activeEdition && <EditionDates edition={activeEdition} />
            )}
          </div>

          {leadImage && (
            <figure className="mb-5 border border-ink-900/20 bg-parchment-100 p-2">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={leadImage.path}
                  alt={
                    leadImage.caption ??
                    `Registro fotográfico: ${leadPost?.title ?? "SINUGA"}`
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
              </div>
              {leadImage.caption && (
                <figcaption className="mt-2 text-xs font-serif italic text-ink-600">
                  {leadImage.caption}
                </figcaption>
              )}
            </figure>
          )}

          <p className="sinuga-body">
            {leadPost?.content ??
              activeEdition?.description ??
              "Acompanhe na coluna ao lado os despachos em tempo real produzidos pela equipe de imprensa estudantil."}
          </p>
        </article>

        {secondaryPosts.length > 0 && (
          <section
            aria-label="Outros Destaques da Cobertura"
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {secondaryPosts.map((post, index) => (
              <article
                key={post.id}
                className={
                  index === 0
                    ? "border-b sm:border-b-0 sm:border-r border-ink-900/20 pb-4 sm:pb-0 sm:pr-6"
                    : ""
                }
              >
                <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.14em] text-accent-600 mb-1">
                  <time dateTime={new Date(post.createdAt).toISOString()}>
                    {formatDateTime(post.createdAt)}
                  </time>
                </p>
                <h3 className="font-serif text-xl font-bold leading-snug text-ink-900 mb-2">
                  {post.title}
                </h3>
                <p className="sinuga-body text-sm">{post.content}</p>
              </article>
            ))}
          </section>
        )}
      </main>
    );
  }

  // Modo padrão: OCIOSO (Acervo Histórico)
  return (
    <main
      aria-label="Manchete Principal — Acervo Histórico"
      className="col-span-1 md:col-span-8"
    >
      <article className="border-b-2 border-ink-900 pb-6">
        <p className="sinuga-kicker mb-2">
          Memória Institucional —{" "}
          {activeEdition ? `Edição ${activeEdition.year}` : "Legado SINUGA"}
        </p>
        <h2 className="sinuga-headline mb-4">
          {activeEdition?.theme ??
            "Arquivo Vivo da Simulação das Nações Unidas do Galdino"}
        </h2>
        {activeEdition && (
          <div className="mb-4">
            <EditionDates edition={activeEdition} />
          </div>
        )}
        <p className="sinuga-body mb-6">
          {activeEdition?.description ??
            "Nascida e consolidada por estudantes dentro do Colégio Estadual Dr. Galdino do Valle Filho, a SINUGA preserva em seu acervo histórico os debates, resoluções e registros fotográficos de cada edição anual."}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/acervo"
            className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 bg-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-600 hover:border-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
          >
            Acessar Acervo Completo
          </Link>
          <Link
            href="/editorial"
            className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
          >
            Sobre o Projeto
          </Link>
        </div>
      </article>

      <section
        aria-label="Síntese Editorial"
        className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
      >
        <article className="border-b sm:border-b-0 sm:border-r border-ink-900/20 pb-4 sm:pb-0 sm:pr-6">
          <h3 className="font-serif text-xl font-bold text-ink-900 mb-2">
            Origem na Escola Pública
          </h3>
          <p className="sinuga-body text-sm">
            Fundada em 2024 pelos estudantes Lucas Guimarães Martins e June
            Amorim de Abreu, com orientação da professora Cristina Leite Garcez,
            a SINUGA democratizou as simulações da ONU na rede pública de Nova
            Friburgo.
          </p>
        </article>
        <article>
          <h3 className="font-serif text-xl font-bold text-ink-900 mb-2">
            Comitês e SINUGA NEWS
          </h3>
          <p className="sinuga-body text-sm">
            Cada edição mantém o Conselho de Segurança e o Tribunal Penal
            Internacional, documentados pela imprensa estudantil em boletins e
            no jornal oficial da simulação.
          </p>
        </article>
      </section>
    </main>
  );
}
