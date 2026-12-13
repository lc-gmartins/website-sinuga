"use client";

import { useActionState, useState } from "react";
import { updateEditionAction } from "@/app/admin/(protected)/actions";
import type { ActionResult } from "@/types";

export interface EditableEdition {
  id: string;
  year: number;
  theme: string;
  description: string | null;
  startDate: string | null;
  endDate: string | null;
}

function EditionRow({ edition }: { edition: EditableEdition }) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(async (prev, formData) => {
    const res = await updateEditionAction(prev, formData);
    if (res.success) {
      setEditing(false);
    }
    return res;
  }, null);

  if (!editing) {
    return (
      <li className="py-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-accent-600">
            SINUGA {edition.year}
          </p>
          <p className="font-serif text-sm font-bold text-ink-900">
            {edition.theme}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="shrink-0 min-h-[44px] cursor-pointer border border-ink-900 px-3 py-1.5 text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
        >
          Editar
        </button>
      </li>
    );
  }

  return (
    <li className="py-3">
      <form
        action={formAction}
        className="space-y-3 border border-ink-900/30 bg-parchment-50 p-3"
      >
        <input type="hidden" name="editionId" value={edition.id} />

        <div className="flex items-center justify-between">
          <span className="text-xs font-sans font-bold uppercase tracking-[0.14em] text-accent-600">
            Editando SINUGA {edition.year}
          </span>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="min-h-[44px] cursor-pointer px-2 text-xs font-sans font-semibold uppercase tracking-[0.12em] text-ink-600 hover:text-ink-900"
          >
            Cancelar
          </button>
        </div>

        {state && !state.success && (
          <p
            role="alert"
            className="border border-accent-600 bg-accent-600/10 px-2.5 py-1.5 text-xs font-sans text-accent-600"
          >
            {state.error}
          </p>
        )}

        <div>
          <label
            htmlFor={`edit-theme-${edition.id}`}
            className="block text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-ink-900 mb-1"
          >
            Tema
          </label>
          <input
            id={`edit-theme-${edition.id}`}
            name="theme"
            type="text"
            required
            defaultValue={edition.theme}
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-2.5 py-1.5 text-sm font-sans text-ink-900"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label
              htmlFor={`edit-start-${edition.id}`}
              className="block text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-ink-900 mb-1"
            >
              Início
            </label>
            <input
              id={`edit-start-${edition.id}`}
              name="startDate"
              type="date"
              defaultValue={edition.startDate ?? ""}
              className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-2.5 py-1.5 text-sm font-sans text-ink-900"
            />
          </div>
          <div>
            <label
              htmlFor={`edit-end-${edition.id}`}
              className="block text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-ink-900 mb-1"
            >
              Término
            </label>
            <input
              id={`edit-end-${edition.id}`}
              name="endDate"
              type="date"
              defaultValue={edition.endDate ?? ""}
              className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-2.5 py-1.5 text-sm font-sans text-ink-900"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`edit-desc-${edition.id}`}
            className="block text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-ink-900 mb-1"
          >
            Resumo Editorial
          </label>
          <textarea
            id={`edit-desc-${edition.id}`}
            name="description"
            rows={2}
            defaultValue={edition.description ?? ""}
            className="w-full border border-ink-900/50 bg-parchment-50 px-2.5 py-1.5 text-sm font-sans text-ink-900"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full min-h-[44px] cursor-pointer border border-ink-900 bg-ink-900 px-3 py-2 text-xs font-sans font-bold uppercase tracking-[0.14em] text-parchment-50 hover:bg-accent-600 hover:border-accent-600 disabled:opacity-60"
        >
          {isPending ? "Salvando..." : "Salvar Alterações"}
        </button>
      </form>
    </li>
  );
}

export default function EditionList({
  editions,
}: {
  editions: EditableEdition[];
}) {
  if (editions.length === 0) return null;

  return (
    <ul className="divide-y divide-ink-900/15 border-t border-ink-900/20 pt-3">
      {editions.map((edition) => (
        <EditionRow key={edition.id} edition={edition} />
      ))}
    </ul>
  );
}
