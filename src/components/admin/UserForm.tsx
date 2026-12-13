"use client";

import { useActionState, useRef } from "react";
import { createUserAction } from "@/app/admin/(protected)/actions";
import type { ActionResult } from "@/types";

export default function UserForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(async (prev, formData) => {
    const res = await createUserAction(prev, formData);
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
          Usuário cadastrado com sucesso.
        </p>
      )}

      <div>
        <label
          htmlFor="user-name"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          Nome Completo
        </label>
        <input
          id="user-name"
          name="name"
          type="text"
          required
          placeholder="Ex: Maria Clara (Imprensa)"
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <div>
        <label
          htmlFor="user-email"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
        >
          E-mail Institucional
        </label>
        <input
          id="user-email"
          name="email"
          type="email"
          required
          placeholder="nome@sinuga.local"
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="user-password"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Senha Inicial
          </label>
          <input
            id="user-password"
            name="password"
            type="password"
            minLength={6}
            required
            placeholder="Mínimo 6 caracteres"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
          />
        </div>

        <div>
          <label
            htmlFor="user-role"
            className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1"
          >
            Nível de Acesso
          </label>
          <select
            id="user-role"
            name="role"
            defaultValue="IMPRENSA"
            className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
          >
            <option value="IMPRENSA">Imprensa</option>
            <option value="MASTER">Master</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full min-h-[44px] cursor-pointer border border-ink-900 px-4 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-ink-900 hover:text-parchment-50 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        {isPending ? "Cadastrando Usuário..." : "Cadastrar Usuário"}
      </button>
    </form>
  );
}
