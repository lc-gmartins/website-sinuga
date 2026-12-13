import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/admin/login" });
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
      <section
        aria-label="Barra da Redação"
        className="mb-8 border-y-2 border-ink-900 bg-parchment-100/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-ink-900 bg-ink-900 px-2.5 py-1 text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-parchment-50">
            {session.user.role === "MASTER" ? "Coordenação Master" : "Imprensa"}
          </span>
          <span className="text-sm font-serif font-bold text-ink-900">
            {session.user.name ?? session.user.email}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 px-4 py-2 text-xs font-sans font-bold uppercase tracking-[0.14em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
          >
            Ver Capa Pública
          </Link>
          <form action={handleSignOut}>
            <button
              type="submit"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-accent-600 bg-accent-600 px-4 py-2 text-xs font-sans font-bold uppercase tracking-[0.14em] text-parchment-50 transition-colors hover:bg-accent-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
            >
              Encerrar Sessão
            </button>
          </form>
        </div>
      </section>

      <main aria-label="Painel Administrativo SINUGA">{children}</main>
    </div>
  );
}
