import type { Metadata } from "next";
import {
  deletePostAction,
  deleteUserAction,
  togglePostPublishedAction,
  updateUserRoleAction,
} from "@/app/admin/(protected)/actions";
import EditionForm from "@/components/admin/EditionForm";
import EditionList from "@/components/admin/EditionList";
import PostForm from "@/components/admin/PostForm";
import SiteConfigForm from "@/components/admin/SiteConfigForm";
import UserForm from "@/components/admin/UserForm";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Painel da Redação",
  description:
    "Gerenciamento editorial do Plantão SINUGA, edições anuais e estado temporal do site.",
};

export default async function AdminDashboardPage() {
  const session = await auth();
  const isMaster = session?.user?.role === "MASTER";

  const [siteConfig, editions, posts, users] = await Promise.all([
    prisma.siteConfig.findUnique({ where: { id: "global" } }),
    prisma.edition.findMany({
      orderBy: { year: "desc" },
      select: {
        id: true,
        year: true,
        theme: true,
        description: true,
        startDate: true,
        endDate: true,
      },
    }),
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 15,
      include: {
        author: { select: { name: true } },
        edition: { select: { year: true } },
        mediaFiles: { select: { id: true, path: true } },
      },
    }),
    isMaster
      ? prisma.user.findMany({
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            _count: { select: { posts: true, mediaFiles: true } },
          },
        })
      : Promise.resolve([]),
  ]);

  const editableEditions = editions.map((ed) => ({
    id: ed.id,
    year: ed.year,
    theme: ed.theme,
    description: ed.description,
    startDate: ed.startDate ? ed.startDate.toISOString().slice(0, 10) : null,
    endDate: ed.endDate ? ed.endDate.toISOString().slice(0, 10) : null,
  }));

  const currentMode = siteConfig?.siteMode ?? "OCIOSO";
  const currentEditionId = siteConfig?.activeEditionId ?? null;

  return (
    <div className="space-y-10">
      <header className="border-b-2 border-ink-900 pb-4">
        <p className="sinuga-kicker mb-1">Administração Local</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-black text-ink-900">
          Mesa de Redação e Controle Editorial
        </h2>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Coluna Imprensa — Publicação e Gerenciamento de Notas */}
        <section
          aria-label="Módulo Imprensa — Plantão SINUGA"
          className={
            isMaster ? "lg:col-span-7 space-y-8" : "lg:col-span-12 space-y-8"
          }
        >
          <div className="border border-ink-900/40 bg-parchment-100/60 p-6">
            <h3 className="font-serif text-2xl font-bold text-ink-900 mb-1">
              Nova Nota — Plantão SINUGA
            </h3>
            <p className="font-serif text-sm text-ink-600 mb-5">
              Publique atualizações rápidas da cobertura estudantil com imagem
              opcional salva em <code>/public/uploads</code>.
            </p>
            <PostForm
              editions={editions}
              defaultEditionId={currentEditionId ?? editions[0]?.id ?? null}
            />
          </div>

          <div className="border border-ink-900/40 bg-parchment-50 p-6">
            <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4">
              Notas Recentes ({posts.length})
            </h3>

            {posts.length === 0 ? (
              <p className="font-serif text-sm text-ink-600">
                Nenhuma nota publicada até o momento.
              </p>
            ) : (
              <ul className="divide-y divide-ink-900/20">
                {posts.map((post) => (
                  <li key={post.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-sans uppercase tracking-[0.12em]">
                          <span
                            className={
                              post.published
                                ? "border border-ink-900 bg-ink-900 px-2 py-0.5 font-bold text-parchment-50"
                                : "border border-ink-900/40 px-2 py-0.5 font-bold text-ink-600"
                            }
                          >
                            {post.published ? "Publicada" : "Rascunho"}
                          </span>
                          {post.edition && (
                            <span className="text-accent-600 font-semibold">
                              SINUGA {post.edition.year}
                            </span>
                          )}
                          <span className="text-ink-600">
                            {formatDateTime(post.createdAt)}
                          </span>
                        </div>

                        <h4 className="font-serif text-lg font-bold text-ink-900">
                          {post.title}
                        </h4>
                        <p className="font-serif text-sm text-ink-600 line-clamp-2">
                          {post.content}
                        </p>
                        <p className="text-[11px] font-sans text-ink-500">
                          Por {post.author.name ?? "Redação"}
                          {post.mediaFiles.length > 0 && " — Com fotografia"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <form action={togglePostPublishedAction}>
                          <input type="hidden" name="postId" value={post.id} />
                          <input
                            type="hidden"
                            name="nextPublished"
                            value={String(!post.published)}
                          />
                          <button
                            type="submit"
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-ink-900 px-3 py-1.5 text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
                          >
                            {post.published ? "Ocultar" : "Publicar"}
                          </button>
                        </form>

                        <form action={deletePostAction}>
                          <input type="hidden" name="postId" value={post.id} />
                          <button
                            type="submit"
                            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-accent-600 px-3 py-1.5 text-[11px] font-sans font-bold uppercase tracking-[0.12em] text-accent-600 transition-colors hover:bg-accent-600 hover:text-parchment-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
                          >
                            Excluir
                          </button>
                        </form>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Coluna Master — Estado Temporal e Edições */}
        {isMaster && (
          <aside
            aria-label="Módulo Master — Configuração Global e Edições"
            className="lg:col-span-5 space-y-8"
          >
            <div className="border-2 border-ink-900 bg-parchment-100/80 p-6">
              <p className="sinuga-kicker mb-1">Controle Master</p>
              <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4">
                Estado Temporal do Site
              </h3>
              <SiteConfigForm
                currentMode={currentMode}
                currentEditionId={currentEditionId}
                editions={editions}
              />
            </div>

            <div className="border border-ink-900/40 bg-parchment-100/60 p-6 space-y-5">
              <div>
                <p className="sinuga-kicker mb-1">Controle Master</p>
                <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4">
                  Edições Anuais ({editions.length})
                </h3>
                <EditionForm />
              </div>
              <EditionList editions={editableEditions} />
            </div>

            <div className="border border-ink-900/40 bg-parchment-100/60 p-6 space-y-5">
              <div>
                <p className="sinuga-kicker mb-1">Controle Master</p>
                <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4">
                  Equipe e Usuários ({users.length})
                </h3>
                <UserForm />
              </div>

              {users.length > 0 && (
                <ul className="divide-y divide-ink-900/15 border-t border-ink-900/20 pt-4">
                  {users.map((u) => {
                    const isSelf = u.id === session?.user?.id;
                    const hasContent =
                      u._count.posts > 0 || u._count.mediaFiles > 0;
                    const nextRole = u.role === "MASTER" ? "IMPRENSA" : "MASTER";

                    return (
                      <li
                        key={u.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-sans"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-ink-900 truncate">
                              {u.name ?? "Sem nome"}
                            </p>
                            <span className="shrink-0 border border-ink-900/40 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-900">
                              {u.role}
                            </span>
                          </div>
                          <p className="text-ink-600 truncate">{u.email}</p>
                        </div>

                        {!isSelf && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <form action={updateUserRoleAction}>
                              <input type="hidden" name="userId" value={u.id} />
                              <input
                                type="hidden"
                                name="nextRole"
                                value={nextRole}
                              />
                              <button
                                type="submit"
                                className="min-h-[44px] cursor-pointer border border-ink-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-900 hover:bg-parchment-200"
                              >
                                Tornar {nextRole}
                              </button>
                            </form>
                            {!hasContent && (
                              <form action={deleteUserAction}>
                                <input
                                  type="hidden"
                                  name="userId"
                                  value={u.id}
                                />
                                <button
                                  type="submit"
                                  className="min-h-[44px] cursor-pointer border border-accent-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-accent-600 hover:bg-accent-600 hover:text-parchment-50"
                                >
                                  Excluir
                                </button>
                              </form>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
