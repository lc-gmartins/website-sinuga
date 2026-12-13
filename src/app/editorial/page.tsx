import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "O Projeto — História e Diretrizes",
  description:
    "Conheça a história, a estrutura dos comitês e a missão estudantil da SINUGA no Colégio Estadual Dr. Galdino do Valle Filho.",
  openGraph: {
    title: "O Projeto — SINUGA",
    description:
      "Conheça a história, a estrutura dos comitês e a missão estudantil da SINUGA.",
    type: "article",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "O Projeto — SINUGA",
    description:
      "História institucional e funcionamento da Simulação das Nações Unidas do Galdino.",
  },
};

export default function EditorialPage() {
  return (
    <main
      aria-label="Sobre o Projeto SINUGA"
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex-1"
    >
      <article className="border-b-2 border-ink-900 pb-8">
        <p className="sinuga-kicker mb-2">Caderno Institucional</p>
        <h2 className="sinuga-headline mb-4">
          Diplomacia Estudantil no Colégio Estadual Dr. Galdino do Valle Filho
        </h2>
        <p className="sinuga-body text-lg mb-6">
          Nascida e consolidada por estudantes em Nova Friburgo, a SINUGA —
          Simulação das Nações Unidas do Galdino — promove o debate crítico, a
          pesquisa geopolítica e a construção coletiva de soluções para desafios
          contemporâneos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-ink-900/20">
          <section aria-label="Origem e Propósito">
            <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Origem e Propósito
            </h3>
            <p className="sinuga-body mb-4">
              Desde sua primeira edição em 2024, o projeto foi concebido como um
              espaço autônomo de formação cidadã dentro da escola pública. Ao
              assumir o papel de delegações diplomáticas, os participantes
              desenvolvem argumentação fundamentada, escuta ativa e capacidade
              de negociação.
            </p>
            <p className="sinuga-body">
              Este portal funciona como arquivo histórico vivo: preserva temas,
              atas, registros fotográficos e boletins produzidos ao longo de
              cada edição anual.
            </p>
          </section>

          <section aria-label="Estrutura das Sessões">
            <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Estrutura das Sessões
            </h3>
            <ul className="space-y-4">
              <li className="border-l-2 border-accent-600 pl-4">
                <h4 className="font-serif text-lg font-bold text-ink-900">
                  Comitês e Conselhos
                </h4>
                <p className="sinuga-body text-sm">
                  Cada edição reúne comitês históricos, sociais ou de segurança,
                  conduzidos por mesas diretoras formadas por estudantes.
                </p>
              </li>
              <li className="border-l-2 border-accent-600 pl-4">
                <h4 className="font-serif text-lg font-bold text-ink-900">
                  Equipe de Imprensa
                </h4>
                <p className="sinuga-body text-sm">
                  Durante os dias de simulação, a redação estudantil cobre os
                  debates em tempo real no módulo Plantão SINUGA.
                </p>
              </li>
              <li className="border-l-2 border-accent-600 pl-4">
                <h4 className="font-serif text-lg font-bold text-ink-900">
                  Documentos Finais
                </h4>
                <p className="sinuga-body text-sm">
                  As delegações elaboram projetos de resolução que sintetizam os
                  consensos alcançados em plenária.
                </p>
              </li>
            </ul>
          </section>
        </div>
      </article>

      <section
        aria-label="Navegação Complementar"
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <Link
          href="/acervo"
          className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 bg-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-600 hover:border-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          Explorar Acervo Histórico
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          Voltar para a Capa
        </Link>
      </section>
    </main>
  );
}
