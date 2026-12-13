import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getArchiveEditions } from "@/lib/queries/archive";
import { formatDateLong, formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acervo Histórico",
  description:
    "Repositório documental de todas as edições, boletins de imprensa e registros fotográficos da SINUGA.",
  openGraph: {
    title: "Acervo Histórico — SINUGA",
    description:
      "Arquivo completo das edições anuais e registros da imprensa estudantil da SINUGA.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "Acervo Histórico — SINUGA",
    description: "Memória documental das edições da SINUGA.",
  },
};

export default async function AcervoPage() {
  const editions = await getArchiveEditions();

  return (
    <main
      aria-label="Acervo Histórico de Edições"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex-1"
    >
      <header className="border-b-2 border-ink-900 pb-6 mb-8">
        <p className="sinuga-kicker mb-2">Repositório Oficial</p>
        <h2 className="sinuga-headline mb-3">Acervo Histórico SINUGA</h2>
        <p className="sinuga-body max-w-3xl">
          Registro cronológico das edições anuais realizadas no Colégio Estadual
          Dr. Galdino do Valle Filho, reunindo temas oficiais, boletins da
          equipe de imprensa e fotografias preservadas localmente.
        </p>
      </header>

      {editions.length === 0 ? (
        <section className="border border-ink-900/30 bg-parchment-100/60 p-8 text-center">
          <p className="sinuga-body">
            Nenhuma edição foi catalogada no banco de dados local até o momento.
          </p>
        </section>
      ) : (
        <div className="space-y-12">
          {editions.map((edition) => (
            <section
              key={edition.id}
              aria-labelledby={`edition-${edition.year}`}
              className="border-b border-ink-900/30 pb-10 last:border-b-0"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5">
                  <p className="text-xs font-sans font-bold uppercase tracking-[0.16em] text-accent-600 mb-1">
                    Volume {edition.year}
                  </p>
                  <h3
                    id={`edition-${edition.year}`}
                    className="font-serif text-3xl font-black leading-tight text-ink-900 mb-3"
                  >
                    {edition.theme}
                  </h3>
                  {(edition.startDate || edition.endDate) && (
                    <p className="text-xs font-sans uppercase tracking-[0.12em] text-ink-600 mb-3">
                      {edition.startDate && formatDateLong(edition.startDate)}
                      {edition.startDate && edition.endDate && " a "}
                      {edition.endDate && formatDateLong(edition.endDate)}
                    </p>
                  )}
                  {edition.description && (
                    <p className="sinuga-body text-sm">{edition.description}</p>
                  )}
                </div>

                <div className="md:col-span-7 md:border-l md:border-ink-900/20 md:pl-8 space-y-6">
                  {edition.mediaFiles.length > 0 && (
                    <div>
                      <h4 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-3">
                        Registros Fotográficos
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {edition.mediaFiles.map((media) => (
                          <figure
                            key={media.id}
                            className="border border-ink-900/20 bg-parchment-100 p-2"
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <Image
                                src={media.path}
                                alt={
                                  media.caption ??
                                  `Registro da edição ${edition.year}: ${media.originalName}`
                                }
                                fill
                                sizes="(max-width: 768px) 100vw, 30vw"
                                className="object-cover"
                              />
                            </div>
                            {media.caption && (
                              <figcaption className="mt-1.5 text-xs font-serif italic text-ink-600">
                                {media.caption}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-3">
                      Boletins da Imprensa ({edition.posts.length})
                    </h4>
                    {edition.posts.length === 0 ? (
                      <p className="font-serif text-sm italic text-ink-600">
                        Sem boletins registrados para esta edição.
                      </p>
                    ) : (
                      <ul className="divide-y divide-ink-900/15">
                        {edition.posts.map((post) => (
                          <li key={post.id} className="py-3 first:pt-0">
                            <article>
                              <p className="text-[11px] font-sans uppercase tracking-[0.12em] text-accent-600">
                                <time
                                  dateTime={new Date(
                                    post.createdAt
                                  ).toISOString()}
                                >
                                  {formatDateTime(post.createdAt)}
                                </time>
                                {" — "}
                                {post.author.name ?? "Redação SINUGA"}
                              </p>
                              <h5 className="font-serif text-lg font-bold text-ink-900 mt-0.5 mb-1">
                                {post.title}
                              </h5>
                              <p className="font-serif text-sm text-ink-600">
                                {post.content}
                              </p>
                            </article>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      <div className="mt-10 pt-6 border-t border-ink-900/20">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          Voltar para a Capa
        </Link>
      </div>
    </main>
  );
}
