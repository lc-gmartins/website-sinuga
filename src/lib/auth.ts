import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcryptjs from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type { UserRole } from "@prisma/client";

// =============================================================
// Configuração do NextAuth v5 — 100% Local (CredentialsProvider)
// =============================================================
// Nesta fase de desenvolvimento, apenas autenticação por e-mail
// e senha (hasheada com bcryptjs) está habilitada.
//
// Para adicionar OAuth (Google, GitHub, etc.) em produção:
// 1. Instale o provider desejado
// 2. Adicione as variáveis de ambiente CLIENT_ID e CLIENT_SECRET
// 3. Adicione o provider ao array `providers` abaixo
// =============================================================

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),

  // Usar JWT como estratégia de sessão (mais simples para desenvolvimento local)
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      name: "Credenciais SINUGA",
      credentials: {
        email: { label: "E-mail", type: "email", placeholder: "seu@email.com" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        });

        if (!user || !user.passwordHash) {
          return null;
        }

        const isPasswordValid = await bcryptjs.compare(
          credentials.password as string,
          user.passwordHash
        );

        if (!isPasswordValid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    // Incluir o campo `role` no token JWT
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role: UserRole }).role;
        token.id = user.id;
      }
      return token;
    },
    // Expor o `role` e `id` na sessão do cliente
    async session({ session, token }) {
      if (token) {
        session.user.role = token.role as UserRole;
        session.user.id = token.id as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },
});
