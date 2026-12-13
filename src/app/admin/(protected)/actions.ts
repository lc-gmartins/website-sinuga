"use server";

import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { SiteMode, UserRole } from "@prisma/client";
import bcryptjs from "bcryptjs";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateUploadFilename } from "@/lib/utils";
import type { ActionResult } from "@/types";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

function isValidSiteMode(value: string): value is SiteMode {
  return value === "OCIOSO" || value === "PREPARACAO" || value === "AO_VIVO";
}

function isValidUserRole(value: string): value is UserRole {
  return value === "MASTER" || value === "IMPRENSA";
}

function revalidatePublicAndAdmin() {
  revalidatePath("/");
  revalidatePath("/acervo");
  revalidatePath("/admin");
}

export async function updateSiteConfigAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "MASTER") {
    return { success: false, error: "Acesso restrito ao perfil Master." };
  }

  const rawMode = formData.get("siteMode");
  const rawEditionId = formData.get("activeEditionId");

  if (typeof rawMode !== "string" || !isValidSiteMode(rawMode)) {
    return { success: false, error: "Modo editorial inválido." };
  }

  const activeEditionId =
    typeof rawEditionId === "string" && rawEditionId.trim() !== ""
      ? rawEditionId.trim()
      : null;

  await prisma.siteConfig.upsert({
    where: { id: "global" },
    update: {
      siteMode: rawMode,
      activeEditionId,
    },
    create: {
      id: "global",
      siteMode: rawMode,
      activeEditionId,
    },
  });

  revalidatePublicAndAdmin();
  return { success: true, data: undefined };
}

export async function createEditionAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "MASTER") {
    return { success: false, error: "Acesso restrito ao perfil Master." };
  }

  const yearRaw = formData.get("year");
  const theme = formData.get("theme");
  const description = formData.get("description");
  const startDateRaw = formData.get("startDate");
  const endDateRaw = formData.get("endDate");

  const year = Number(yearRaw);
  if (!Number.isInteger(year) || year < 2000 || year > 2100) {
    return { success: false, error: "Informe um ano válido para a edição." };
  }

  if (typeof theme !== "string" || theme.trim().length < 5) {
    return {
      success: false,
      error: "O tema da edição deve ter pelo menos 5 caracteres.",
    };
  }

  const existing = await prisma.edition.findUnique({ where: { year } });
  if (existing) {
    return {
      success: false,
      error: `Já existe uma edição cadastrada para o ano ${year}.`,
    };
  }

  await prisma.edition.create({
    data: {
      year,
      theme: theme.trim(),
      description:
        typeof description === "string" && description.trim() !== ""
          ? description.trim()
          : null,
      startDate:
        typeof startDateRaw === "string" && startDateRaw !== ""
          ? new Date(`${startDateRaw}T08:00:00-03:00`)
          : null,
      endDate:
        typeof endDateRaw === "string" && endDateRaw !== ""
          ? new Date(`${endDateRaw}T18:00:00-03:00`)
          : null,
    },
  });

  revalidatePublicAndAdmin();
  return { success: true, data: undefined };
}

export async function createPostAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user) {
    return { success: false, error: "Sessão expirada. Faça login novamente." };
  }

  const title = formData.get("title");
  const content = formData.get("content");
  const editionIdRaw = formData.get("editionId");
  const captionRaw = formData.get("caption");
  const imageFile = formData.get("image");

  if (typeof title !== "string" || title.trim().length < 5) {
    return {
      success: false,
      error: "O título da nota deve ter pelo menos 5 caracteres.",
    };
  }

  if (typeof content !== "string" || content.trim().length < 10) {
    return {
      success: false,
      error: "O texto da nota deve ter pelo menos 10 caracteres.",
    };
  }

  const editionId =
    typeof editionIdRaw === "string" && editionIdRaw.trim() !== ""
      ? editionIdRaw.trim()
      : null;

  let uploadedFileMeta: {
    filename: string;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    path: string;
    caption: string | null;
  } | null = null;

  if (imageFile instanceof File && imageFile.size > 0) {
    if (!ALLOWED_IMAGE_TYPES.has(imageFile.type)) {
      return {
        success: false,
        error: "Formato inválido. Envie apenas imagens JPG, PNG ou WebP.",
      };
    }

    if (imageFile.size > MAX_UPLOAD_BYTES) {
      return {
        success: false,
        error: "A imagem deve ter no máximo 5 MB.",
      };
    }

    const filename = generateUploadFilename(imageFile.name);
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const buffer = Buffer.from(await imageFile.arrayBuffer());
    await writeFile(path.join(uploadsDir, filename), buffer);

    uploadedFileMeta = {
      filename,
      originalName: imageFile.name,
      mimeType: imageFile.type,
      sizeBytes: imageFile.size,
      path: `/uploads/${filename}`,
      caption:
        typeof captionRaw === "string" && captionRaw.trim() !== ""
          ? captionRaw.trim()
          : null,
    };
  }

  const post = await prisma.post.create({
    data: {
      title: title.trim(),
      content: content.trim(),
      published: true,
      authorId: session.user.id,
      editionId,
    },
  });

  if (uploadedFileMeta) {
    await prisma.mediaFile.create({
      data: {
        ...uploadedFileMeta,
        uploadedById: session.user.id,
        editionId,
        postId: post.id,
      },
    });
  }

  revalidatePublicAndAdmin();
  return { success: true, data: undefined };
}

export async function togglePostPublishedAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) return;

  const postId = formData.get("postId");
  const nextPublished = formData.get("nextPublished") === "true";

  if (typeof postId !== "string" || !postId) return;

  await prisma.post.update({
    where: { id: postId },
    data: { published: nextPublished },
  });

  revalidatePublicAndAdmin();
}

export async function deletePostAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) return;

  const postId = formData.get("postId");
  if (typeof postId !== "string" || !postId) return;

  const mediaFiles = await prisma.mediaFile.findMany({
    where: { postId },
    select: { id: true, filename: true },
  });

  for (const media of mediaFiles) {
    const filePath = path.join(
      process.cwd(),
      "public",
      "uploads",
      media.filename
    );
    await unlink(filePath).catch(() => undefined);
  }

  await prisma.mediaFile.deleteMany({ where: { postId } });
  await prisma.post.delete({ where: { id: postId } });

  revalidatePublicAndAdmin();
}

export async function createUserAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "MASTER") {
    return { success: false, error: "Acesso restrito ao perfil Master." };
  }

  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const role = formData.get("role");

  if (typeof name !== "string" || name.trim().length < 2) {
    return {
      success: false,
      error: "Informe o nome completo (mínimo 2 caracteres).",
    };
  }

  if (typeof email !== "string" || !email.includes("@")) {
    return { success: false, error: "Informe um e-mail válido." };
  }

  if (typeof password !== "string" || password.length < 6) {
    return {
      success: false,
      error: "A senha deve ter pelo menos 6 caracteres.",
    };
  }

  if (typeof role !== "string" || !isValidUserRole(role)) {
    return { success: false, error: "Nível de acesso inválido." };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  });

  if (existing) {
    return {
      success: false,
      error: "Já existe um usuário cadastrado com este e-mail.",
    };
  }

  const passwordHash = await bcryptjs.hash(password, 10);

  await prisma.user.create({
    data: {
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role,
    },
  });

  revalidatePath("/admin");
  return { success: true, data: undefined };
}

export async function updateEditionAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user || session.user.role !== "MASTER") {
    return { success: false, error: "Acesso restrito ao perfil Master." };
  }

  const editionId = formData.get("editionId");
  const theme = formData.get("theme");
  const description = formData.get("description");
  const startDateRaw = formData.get("startDate");
  const endDateRaw = formData.get("endDate");

  if (typeof editionId !== "string" || !editionId.trim()) {
    return { success: false, error: "Edição não identificada." };
  }

  if (typeof theme !== "string" || theme.trim().length < 5) {
    return {
      success: false,
      error: "O tema da edição deve ter pelo menos 5 caracteres.",
    };
  }

  await prisma.edition.update({
    where: { id: editionId.trim() },
    data: {
      theme: theme.trim(),
      description:
        typeof description === "string" && description.trim() !== ""
          ? description.trim()
          : null,
      startDate:
        typeof startDateRaw === "string" && startDateRaw !== ""
          ? new Date(`${startDateRaw}T08:00:00-03:00`)
          : null,
      endDate:
        typeof endDateRaw === "string" && endDateRaw !== ""
          ? new Date(`${endDateRaw}T18:00:00-03:00`)
          : null,
    },
  });

  revalidatePublicAndAdmin();
  return { success: true, data: undefined };
}

export async function updateUserRoleAction(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "MASTER") return;

  const userId = formData.get("userId");
  const nextRole = formData.get("nextRole");

  if (
    typeof userId !== "string" ||
    !userId ||
    userId === session.user.id ||
    typeof nextRole !== "string" ||
    !isValidUserRole(nextRole)
  ) {
    return;
  }

  await prisma.user.update({
    where: { id: userId },
    data: { role: nextRole },
  });

  revalidatePath("/admin");
}

export async function deleteUserAction(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "MASTER") return;

  const userId = formData.get("userId");
  if (typeof userId !== "string" || !userId || userId === session.user.id) {
    return;
  }

  const [postCount, mediaCount] = await Promise.all([
    prisma.post.count({ where: { authorId: userId } }),
    prisma.mediaFile.count({ where: { uploadedById: userId } }),
  ]);

  if (postCount > 0 || mediaCount > 0) {
    return;
  }

  await prisma.user.delete({ where: { id: userId } });
  revalidatePath("/admin");
}
