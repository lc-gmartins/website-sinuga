"use client";

import { useActionState, useRef } from "react";
import type { Edition } from "@prisma/client";
import { createPostAction } from "@/app/admin/(protected)/actions";
import type { ActionResult } from "@/types";

interface PostFormProps {
  editions: Pick<Edition, "id" | "year" | "theme">[];
  defaultEditionId: string | null;
}

export default function PostForm({
  editions,
  defaultEditionId,
}: PostFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(async (prev, formData) => {
    const res = await createPostAction(prev, formData);
    if (res.success) {
      formRef.current?.reset();
    }
    return res;
  }, null);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      {state && !state.success && (
        <p
          role="alert"
          className="border border-accent-600 bg-accent-600/10 px-3 py-2 text-xs font-sans font-medium text-accent-600"
        >
          {state.error}
        </p>
      )}
      {state && state.success && (
        <p
          role="status"
          className="border border-ink-900 bg-parchment-200 px-3 py-2 text-xs font-sans font-medium text-ink-900"
        >
          Nota publicada no Plantão SINUGA.
        </p>
      )}

      <div>
        <label
          htmlFor="post-title"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          Manchete da Nota
        </label>
        <input
          id="post-title"
          name="title"
          type="text"
          required
          placeholder="Ex: Assembleia Geral aprova moção por consenso"
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <div>
        <label
          htmlFor="post-edition"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          Edição Vinculada
        </label>
        <select
          id="post-edition"
          name="editionId"
          defaultValue={defaultEditionId ?? ""}
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        >
          <option value="">Sem vínculo específico</option>
          {editions.map((edition) => (
            <option key={edition.id} value={edition.id}>
              SINUGA {edition.year} — {edition.theme}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="post-content"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          Texto da Cobertura
        </label>
        <textarea
          id="post-content"
          name="content"
          rows={4}
          required
          placeholder="Redija os detalhes do despacho jornalístico..."
          className="w-full border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div>
          <label
            htmlFor="post-image"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Fotografia (Opcional — JPG, PNG ou WebP)
          </label>
          <input
            id="post-image"
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-xs font-sans text-ink-900 file:mr-3 file:border-0 file:bg-ink-900 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-parchment-50"
          />
        </div>
        <div>
          <label
            htmlFor="post-caption"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Legenda / Descrição da Foto
          </label>
          <input
            id="post-caption"
            name="caption"
            type="text"
            placeholder="Ex: Delegações durante votação no auditório"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full min-h-[44px] cursor-pointer border border-accent-600 bg-accent-600 px-4 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-500 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        {isPending ? "Publicando Nota..." : "Publicar no Plantão SINUGA"}
      </button>
    </form>
  );
}
