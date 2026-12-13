import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-ink-900 bg-parchment-100/70 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start border-b border-ink-900/20 pb-6">
          <div className="md:col-span-6">
            <p className="font-serif text-2xl font-black tracking-tight text-ink-900">
              SINUGA
            </p>
            <p className="mt-1 text-xs font-sans uppercase tracking-[0.14em] text-ink-600">
              Simulação das Nações Unidas do Colégio Estadual Dr. Galdino do
              Valle Filho
            </p>
            <p className="mt-2 font-serif text-sm text-ink-600 max-w-md">
              Arquivo histórico vivo e plataforma institucional dedicada à
              formação diplomática, oratória e protagonismo estudantil em Nova
              Friburgo, RJ.
            </p>
          </div>

          <nav
            aria-label="Links do Rodapé"
            className="md:col-span-3 flex flex-col gap-1"
          >
            <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-ink-900 mb-1">
              Seções
            </p>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center text-xs font-sans uppercase tracking-[0.14em] text-ink-700 hover:text-accent-600"
            >
              Capa do Jornal
            </Link>
            <Link
              href="/editorial"
              className="inline-flex min-h-[44px] items-center text-xs font-sans uppercase tracking-[0.14em] text-ink-700 hover:text-accent-600"
            >
              O Projeto
            </Link>
            <Link
              href="/acervo"
              className="inline-flex min-h-[44px] items-center text-xs font-sans uppercase tracking-[0.14em] text-ink-700 hover:text-accent-600"
            >
              Acervo Histórico
            </Link>
          </nav>

          <div className="md:col-span-3 flex flex-col gap-1">
            <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-ink-900 mb-1">
              Contato e Redação
            </p>
            <p className="text-xs font-sans text-ink-700 py-1">
              sinugaldinonf@gmail.com
            </p>
            <a
              href="https://www.instagram.com/sinuga_galdino"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs font-sans uppercase tracking-[0.14em] text-ink-700 hover:text-accent-600"
            >
              Instagram @sinuga_galdino
            </a>
            <Link
              href="/admin"
              className="inline-flex min-h-[44px] items-center text-xs font-sans uppercase tracking-[0.14em] text-ink-700 hover:text-accent-600"
            >
              Acesso Administrativo
            </Link>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] font-sans uppercase tracking-[0.14em] text-ink-600">
          <span>
            Praça Conselheiro Dantas, s/n — Nova Friburgo, RJ
          </span>
          <span>Repositório Oficial SINUGA</span>
        </div>
      </div>
    </footer>
  );
}
