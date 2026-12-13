"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/admin/login/actions";

const INITIAL_STATE: LoginState = { error: null };

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    INITIAL_STATE
  );

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.error && (
        <div
          role="alert"
          className="border border-accent-600 bg-accent-600/10 px-4 py-3 text-sm font-sans font-medium text-accent-600"
        >
          {state.error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1.5"
        >
          E-mail Institucional
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="redacao@sinuga.local"
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 mb-1.5"
        >
          Senha de Acesso
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full min-h-[44px] border border-ink-900/50 bg-parchment-50 px-3 py-2 text-sm font-sans text-ink-900 focus:border-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-600"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full min-h-[44px] cursor-pointer border border-ink-900 bg-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-600 hover:border-accent-600 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
      >
        {isPending ? "Validando Credenciais..." : "Entrar na Redação"}
      </button>
    </form>
  );
}
