import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// =============================================================
// Utilitário para mesclar classes Tailwind sem conflitos
// =============================================================
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// =============================================================
// Formatadores de data (pt-BR)
// =============================================================

/**
 * Formata uma data para o padrão de jornal brasileiro.
 * Ex: "22 de setembro de 2026"
 */
export function formatDateLong(date: Date | string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

/**
 * Formata uma data para exibição compacta.
 * Ex: "22/09/2026"
 */
export function formatDateShort(date: Date | string): string {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(date));
}

/**
 * Formata data e hora para o Plantão SINUGA.
 * Ex: "22/09/2026 às 18h30"
 */
export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date(date))
    .replace(",", " às")
    .replace(":", "h");
}

// =============================================================
// Utilitários de arquivo
// =============================================================

/**
 * Gera um nome de arquivo único para uploads, preservando a extensão.
 * Ex: "foto-assembleia-2024_1695000000000.jpg"
 */
export function generateUploadFilename(originalName: string): string {
  const ext = originalName.split(".").pop() ?? "bin";
  const baseName = originalName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 50);
  return `${baseName}_${Date.now()}.${ext}`;
}

/**
 * Converte bytes para string legível.
 * Ex: 1234567 → "1.2 MB"
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
