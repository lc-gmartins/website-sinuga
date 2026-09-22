import { PrismaClient } from "@prisma/client";

// =============================================================
// Singleton do PrismaClient para Next.js
// =============================================================
// Em desenvolvimento, o hot-reload do Next.js pode criar múltiplas
// instâncias do PrismaClient, esgotando as conexões do banco.
// Este padrão de singleton garante que apenas uma instância exista.
// Referência: https://pris.ly/d/help/next-js-best-practices
// =============================================================

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
