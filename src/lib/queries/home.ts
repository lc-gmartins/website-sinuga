import type { Edition, MediaFile, Post, SiteMode } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface HomePostItem extends Post {
  author: {
    name: string | null;
  };
  mediaFiles: Pick<MediaFile, "id" | "path" | "caption" | "originalName">[];
}

export interface HomePageData {
  siteMode: SiteMode;
  activeEdition: Edition | null;
  editions: Edition[];
  recentPosts: HomePostItem[];
  updatedAt: Date;
}

/**
 * Busca os dados consolidados da capa (página inicial) a partir do SQLite local.
 * Garante fallback seguro para o modo OCIOSO caso o banco ainda não possua SiteConfig.
 */
export async function getHomePageData(): Promise<HomePageData> {
  const [siteConfig, editions, recentPosts] = await Promise.all([
    prisma.siteConfig.findUnique({
      where: { id: "global" },
      include: { activeEdition: true },
    }),
    prisma.edition.findMany({
      orderBy: { year: "desc" },
      take: 4,
    }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: {
        author: {
          select: { name: true },
        },
        mediaFiles: {
          select: {
            id: true,
            path: true,
            caption: true,
            originalName: true,
          },
          take: 1,
        },
      },
    }),
  ]);

  const activeEdition = siteConfig?.activeEdition ?? editions[0] ?? null;

  return {
    siteMode: siteConfig?.siteMode ?? "OCIOSO",
    activeEdition,
    editions,
    recentPosts,
    updatedAt: siteConfig?.updatedAt ?? new Date(),
  };
}
