import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPasswordHash = await bcrypt.hash("sinuga2026", 10);

  await prisma.user.upsert({
    where: { email: "master@sinuga.local" },
    update: {},
    create: {
      name: "Coordenação Master SINUGA",
      email: "master@sinuga.local",
      passwordHash: adminPasswordHash,
      role: "MASTER",
    },
  });

  const imprensaUser = await prisma.user.upsert({
    where: { email: "imprensa@sinuga.local" },
    update: {},
    create: {
      name: "Redação SINUGA",
      email: "imprensa@sinuga.local",
      passwordHash: adminPasswordHash,
      role: "IMPRENSA",
    },
  });

  const edition2024 = await prisma.edition.upsert({
    where: { year: 2024 },
    update: {},
    create: {
      year: 2024,
      theme: "Diplomacia Estudantil e Reconstrução do Diálogo Multilateral",
      description:
        "Primeira edição da Simulação das Nações Unidas do Colégio Estadual Dr. Galdino do Valle Filho, reunindo delegações estudantis em debates sobre cooperação internacional, direitos humanos e sustentabilidade.",
      startDate: new Date("2024-09-18T08:00:00-03:00"),
      endDate: new Date("2024-09-20T18:00:00-03:00"),
    },
  });

  const edition2025 = await prisma.edition.upsert({
    where: { year: 2025 },
    update: {},
    create: {
      year: 2025,
      theme: "Justiça Climática, Soberania Alimentar e Cidades Resilientes",
      description:
        "Segunda edição da SINUGA, consolidando comitês históricos e conselhos especializados com foco nos desafios socioambientais contemporâneos.",
      startDate: new Date("2025-09-24T08:00:00-03:00"),
      endDate: new Date("2025-09-26T18:00:00-03:00"),
    },
  });

  const edition2026 = await prisma.edition.upsert({
    where: { year: 2026 },
    update: {},
    create: {
      year: 2026,
      theme: "Governança Global, Inteligência Artificial e Direitos Fundamentais",
      description:
        "Terceira edição da SINUGA no Colégio Estadual Dr. Galdino do Valle Filho, propondo resoluções sobre ética tecnológica, segurança internacional e equidade social.",
      startDate: new Date("2026-09-22T08:00:00-03:00"),
      endDate: new Date("2026-09-24T18:00:00-03:00"),
    },
  });

  await prisma.siteConfig.upsert({
    where: { id: "global" },
    update: {},
    create: {
      id: "global",
      siteMode: "OCIOSO",
      activeEditionId: edition2025.id,
    },
  });

  const existingPosts = await prisma.post.count();
  if (existingPosts === 0) {
    await prisma.post.createMany({
      data: [
        {
          title: "Cerimônia de Abertura reúne delegações no auditório principal",
          content:
            "Com mesa diretora composta por estudantes do Ensino Médio, a abertura oficial destacou o papel da oratória e do consenso diplomático na formação cidadã.",
          published: true,
          authorId: imprensaUser.id,
          editionId: edition2026.id,
        },
        {
          title: "Conselho de Segurança inicia debates sobre infraestrutura crítica",
          content:
            "Delegações apresentaram os primeiros documentos de posição tratando de proteção a redes civis e protocolos de resposta humanitária.",
          published: true,
          authorId: imprensaUser.id,
          editionId: edition2026.id,
        },
        {
          title: "Comitê de Direitos Humanos aprova moção de redação conjunta",
          content:
            "Após duas horas de negociações informais, os blocos convergiram em torno de emendas sobre acesso à educação pública e inclusão digital.",
          published: true,
          authorId: imprensaUser.id,
          editionId: edition2025.id,
        },
      ],
    });
  }

  console.log("Seed concluído:", {
    editions: [edition2024.year, edition2025.year, edition2026.year],
  });
}

main()
  .catch((err) => {
    console.error("Erro ao executar seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
