import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

// =============================================================
// Layout protegido para as rotas administrativas
// =============================================================
// Verifica autenticação no servidor antes de renderizar qualquer
// conteúdo administrativo. Usuários não autenticados são
// redirecionados para a página de login.
// =============================================================

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-parchment-50">
      {/* TODO Fase 4: Header administrativo com navegação por role */}
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
