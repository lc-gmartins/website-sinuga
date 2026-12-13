"use client";

import { useActionState, useRef } from "react";
import { createEditionAction } from "@/app/admin/(protected)/actions";
import type { ActionResult } from "@/types";

export default function EditionForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(async (prev, formData) => {
    const res = await createEditionAction(prev, formData);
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
          Edição cadastrada no arquivo local.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label
            htmlFor="edition-year"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Ano
          </label>
          <input
            id="edition-year"
            name="year"
            type="number"
            min={2024}
            max={2100}
            required
            placeholder="2027"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
          />
        </div>
        <div>
          <label
            htmlFor="edition-start"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Início
          </label>
          <input
            id="edition-start"
            name="startDate"
            type="date"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
          />
        </div>
        <div>
          <label
            htmlFor="edition-end"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Término
          </label>
          <input
            id="edition-end"
            name="endDate"
            type="date"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="edition-theme"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          Tema Oficial
        </label>
        <input
          id="edition-theme"
          name="theme"
          type="text"
          required
          placeholder="Ex: Cooperação Sul-Sul e Transição Energética"
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <div>
        <label
          htmlFor="edition-description"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          Resumo Editorial
        </label>
        <textarea
          id="edition-description"
          name="description"
          rows={3}
          placeholder="Breve descrição documental da edição..."
          className="w-full border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full min-h-[44px] cursor-pointer border border-ink-900 px-4 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-ink-900 hover:text-parchment-50 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        {isPending ? "Cadastrando Edição..." : "Cadastrar Nova Edição"}
      </button>
    </form>
  );
}
