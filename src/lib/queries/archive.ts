import { prisma } from "@/lib/prisma";

export async function getArchiveEditions() {
  return prisma.edition.findMany({
    orderBy: { year: "desc" },
    include: {
      posts: {
        where: { published: true },
        orderBy: { createdAt: "desc" },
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
          },
        },
      },
      mediaFiles: {
        orderBy: { uploadedAt: "desc" },
        select: {
          id: true,
          path: true,
          caption: true,
          originalName: true,
        },
      },
    },
  });
}
