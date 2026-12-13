import Link from "next/link";
import { prisma } from "@/lib/prisma";

function getFormattedDate(): string {
  const now = new Date();
  const weekday = now.toLocaleDateString("pt-BR", { weekday: "long" });
  const day = now.toLocaleDateString("pt-BR", { day: "2-digit" });
  const month = now.toLocaleDateString("pt-BR", { month: "long" });
  const year = now.toLocaleDateString("pt-BR", { year: "numeric" });

  const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);

  return `${capitalizedWeekday}, ${day} de ${month} de ${year}`;
}

function toRoman(num: number): string {
  const map: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let n = num;
  let result = "";
  for (const [value, symbol] of map) {
    while (n >= value) {
      result += symbol;
      n -= value;
    }
  }
  return result || String(num);
}

async function getHeaderEditionLabel(): Promise<string> {
  try {
    const config = await prisma.siteConfig.findUnique({
      where: { id: "global" },
      include: { activeEdition: { select: { year: true } } },
    });

    let year = config?.activeEdition?.year;
    if (!year) {
      const latest = await prisma.edition.findFirst({
        orderBy: { year: "desc" },
        select: { year: true },
      });
      year = latest?.year;
    }

    if (!year) return "EDIÇÃO III — ANO 2026";
    const editionNumber = year >= 2024 ? toRoman(year - 2023) : null;
    return editionNumber
      ? `EDIÇÃO ${editionNumber} — ANO ${year}`
      : `EDIÇÃO — ANO ${year}`;
  } catch {
    return "EDIÇÃO III — ANO 2026";
  }
}

export default async function Header() {
  const currentDate = getFormattedDate();
  const editionLabel = await getHeaderEditionLabel();

  return (
    <header className="w-full bg-parchment-50 border-b border-ink-900/20 pt-6 pb-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Barra superior de informações editoriais */}
        <div className="border-y border-ink-900/60 py-1.5 px-2 flex w-full justify-between items-center text-[11px] sm:text-xs font-sans tracking-widest uppercase text-ink-600">
          <span className="font-medium text-left">
            <span className="hidden sm:inline">COLÉGIO ESTADUAL </span>DR. GALDINO DO VALLE FILHO
          </span>
          <span className="font-medium text-right">
            NOVA FRIBURGO, RJ — DESDE 2024
          </span>
        </div>

        {/* Título Principal — Masthead Estilo Jornal */}
        <div className="text-center py-4 sm:py-6">
          <Link
            href="/"
            aria-label="Ir para a Página Inicial da SINUGA"
            className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 rounded"
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-black tracking-tight text-ink-900 leading-none select-none transition-opacity group-hover:opacity-90">
              SINUGA
            </h1>
          </Link>

          {/* Subtítulo institucional refinado com tom bordô e ornamentos */}
          <p className="mt-2 text-[11px] sm:text-xs md:text-sm font-sans font-semibold tracking-[0.2em] sm:tracking-[0.28em] uppercase text-accent-600 max-w-3xl mx-auto flex items-center justify-center gap-2">
            <span className="text-[10px] sm:text-xs opacity-80 select-none">*</span>
            <span>Simulação das Nações Unidas do Galdino</span>
            <span className="text-[10px] sm:text-xs opacity-80 select-none">*</span>
          </p>
        </div>

        {/* Linha divisória dupla clássica de jornal (Oxford Border) */}
        <div className="border-t-2 border-b border-ink-900 py-1">
          <div className="flex w-full items-center text-[10px] sm:text-xs font-sans tracking-widest uppercase text-ink-600 px-2">
            <div className="flex-1 text-left font-medium">
              <span suppressHydrationWarning>{currentDate}</span>
            </div>
            <div className="text-center flex-shrink-0 font-bold text-ink-900 tracking-[0.16em]">
              <span>{editionLabel}</span>
            </div>
            <div className="flex-1 text-right font-medium">
              <span>UMA INICIATIVA ESTUDANTIL</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
