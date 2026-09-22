// =============================================================
// Capa (Página Inicial) — Estrutura Semântica de 12 Colunas
// =============================================================

export default function HomePage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1">
      {/* Grid de 12 colunas: 1 coluna no mobile, divisão 8/4 em telas md+ */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        {/* Conteúdo Principal — Manchete e Edição Vigente (8 Colunas) */}
        <main
          aria-label="Conteúdo Principal e Manchete"
          className="col-span-1 md:col-span-8 min-h-[360px] border border-dashed border-ink-900/30 p-8 flex flex-col items-center justify-center text-center bg-parchment-100/40 rounded-sm"
        >
          <p className="font-mono text-xs sm:text-sm tracking-wider uppercase text-ink-600">
            [Área da Manchete]
          </p>
        </main>

        {/* Barra Lateral — Plantão SINUGA (4 Colunas) */}
        <aside
          aria-label="Plantão SINUGA e Notícias Rápidas"
          className="col-span-1 md:col-span-4 min-h-[360px] border border-dashed border-ink-900/30 p-8 flex flex-col items-center justify-center text-center bg-parchment-100/40 rounded-sm"
        >
          <p className="font-mono text-xs sm:text-sm tracking-wider uppercase text-ink-600">
            [Área do Plantão]
          </p>
        </aside>
      </div>
    </div>
  );
}
