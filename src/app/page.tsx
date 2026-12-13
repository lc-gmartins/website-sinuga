import type { Metadata } from "next";
import EditorialHero from "@/components/home/EditorialHero";
import ModeBanner from "@/components/home/ModeBanner";
import PlantaoSidebar from "@/components/home/PlantaoSidebar";
import { getHomePageData } from "@/lib/queries/home";

export const dynamic = "force-dynamic";

const MODE_TITLES = {
  OCIOSO: "Capa e Acervo Histórico",
  PREPARACAO: "Inscrições e Preparação",
  AO_VIVO: "Plantão SINUGA — Cobertura Ao Vivo",
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const { siteMode, activeEdition } = await getHomePageData();
  const editionLabel = activeEdition ? `SINUGA ${activeEdition.year}` : "SINUGA";
  const title = `${MODE_TITLES[siteMode]} — ${editionLabel}`;
  const description =
    activeEdition?.description ??
    "Plataforma institucional e repositório histórico oficial da Simulação das Nações Unidas do Colégio Estadual Dr. Galdino do Valle Filho.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pt_BR",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function HomePage() {
  const { siteMode, activeEdition, editions, recentPosts, updatedAt } =
    await getHomePageData();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1">
      <ModeBanner
        siteMode={siteMode}
        activeEdition={activeEdition}
        updatedAt={updatedAt}
      />

      {/* Grid editorial de 12 colunas: 1 coluna no mobile, divisão 8/4 em telas md+ */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        <EditorialHero
          siteMode={siteMode}
          activeEdition={activeEdition}
          recentPosts={recentPosts}
        />
        <PlantaoSidebar
          siteMode={siteMode}
          activeEdition={activeEdition}
          editions={editions}
          recentPosts={recentPosts}
        />
      </div>
    </div>
  );
}
