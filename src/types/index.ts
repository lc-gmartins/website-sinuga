import type { UserRole, SiteMode } from "@prisma/client";

// =============================================================
// Re-exportação dos enums do Prisma para uso em todo o projeto
// =============================================================
export type { UserRole, SiteMode };

// =============================================================
// Extensão da sessão NextAuth com campos customizados
// =============================================================

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: UserRole;
    };
  }

  interface JWT {
    id: string;
    role: UserRole;
  }
}

// =============================================================
// Tipos de domínio SINUGA
// =============================================================

/** Resposta padrão de uma Server Action */
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };

/** Payload para criação de post no Plantão SINUGA */
export interface CreatePostPayload {
  title: string;
  content: string;
  editionId?: string;
}

/** Payload para upload de mídia */
export interface UploadMediaPayload {
  file: File;
  caption?: string;
  editionId?: string;
  postId?: string;
}

/** Informações resumidas de uma edição para listagem */
export interface EditionSummary {
  id: string;
  year: number;
  theme: string;
  startDate: Date | null;
  endDate: Date | null;
}

/** Estado atual do site retornado pela config global */
export interface SiteStatus {
  mode: SiteMode;
  activeEditionId: string | null;
  updatedAt: Date;
}
