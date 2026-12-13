"use client";

import { useActionState } from "react";
import type { Edition, SiteMode } from "@prisma/client";
import { updateSiteConfigAction } from "@/app/admin/(protected)/actions";
import type { ActionResult } from "@/types";

interface SiteConfigFormProps {
  currentMode: SiteMode;
  currentEditionId: string | null;
  editions: Pick<Edition, "id" | "year" | "theme">[];
}

export default function SiteConfigForm({
  currentMode,
  currentEditionId,
  editions,
}: SiteConfigFormProps) {
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(updateSiteConfigAction, null);

  return (
    <form action={formAction} className="space-y-4">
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
          Estado editorial atualizado com sucesso.
        </p>
      )}

      <div>
        <label
          htmlFor="siteMode"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1.5"
        >
          Estado Temporal da Capa
        </label>
        <select
          id="siteMode"
          name="siteMode"
          defaultValue={currentMode}
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        >
          <option value="OCIOSO">Modo Ocioso (Acervo Histórico)</option>
          <option value="PREPARACAO">
            Modo Preparação (Inscrições e Cronograma)
          </option>
          <option value="AO_VIVO">
            Modo Ao Vivo (Plantão SINUGA Ativo)
          </option>
        </select>
      </div>

      <div>
        <label
          htmlFor="activeEditionId"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1.5"
        >
          Edição em Destaque
        </label>
        <select
          id="activeEditionId"
          name="activeEditionId"
          defaultValue={currentEditionId ?? ""}
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        >
          <option value="">Usar edição mais recente automaticamente</option>
          {editions.map((edition) => (
            <option key={edition.id} value={edition.id}>
              {edition.year} — {edition.theme}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full min-h-[44px] cursor-pointer border border-ink-900 bg-ink-900 px-4 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-600 hover:border-accent-600 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        {isPending ? "Salvando Configuração..." : "Aplicar Estado Editorial"}
      </button>
    </form>
  );
}
