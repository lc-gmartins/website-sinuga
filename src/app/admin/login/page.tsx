import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Acesso à Redação",
  description:
    "Autenticação local para equipe de imprensa e coordenação Master da SINUGA.",
};

export default async function AdminLoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/admin");
  }

  return (
    <main
      aria-label="Login Administrativo SINUGA"
      className="w-full max-w-md mx-auto px-4 py-12"
    >
      <section className="border-2 border-ink-900 bg-parchment-100/70 p-6 sm:p-8">
        <p className="sinuga-kicker mb-2">Área Restrita</p>
        <h2 className="font-serif text-3xl font-black text-ink-900 mb-2">
          Redação SINUGA
        </h2>
        <p className="font-serif text-sm text-ink-600 mb-6">
          Entre com suas credenciais locais para publicar no Plantão SINUGA ou
          gerenciar o estado editorial do site.
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
