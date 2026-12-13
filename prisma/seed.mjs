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
    update: {
      theme: "Guerra do Iraque (CS) e Caso Jean Pierre Bemba (TPI)",
      description:
        "Edição inaugural da SINUGA no Colégio Estadual Dr. Galdino do Valle Filho (11 a 13 de setembro de 2024), fundada por Lucas Guimarães Martins (Secretário-Geral) e June Amorim de Abreu (Subsecretário-Geral), sob orientação da professora Cristina Leite Garcez. Reuniu Conselho de Segurança, Tribunal Penal Internacional, Imprensa e Staff, precedidos pela pré-simulação em 05/09.",
      startDate: new Date("2024-09-11T08:00:00-03:00"),
      endDate: new Date("2024-09-13T18:00:00-03:00"),
    },
    create: {
      year: 2024,
      theme: "Guerra do Iraque (CS) e Caso Jean Pierre Bemba (TPI)",
      description:
        "Edição inaugural da SINUGA no Colégio Estadual Dr. Galdino do Valle Filho (11 a 13 de setembro de 2024), fundada por Lucas Guimarães Martins (Secretário-Geral) e June Amorim de Abreu (Subsecretário-Geral), sob orientação da professora Cristina Leite Garcez. Reuniu Conselho de Segurança, Tribunal Penal Internacional, Imprensa e Staff, precedidos pela pré-simulação em 05/09.",
      startDate: new Date("2024-09-11T08:00:00-03:00"),
      endDate: new Date("2024-09-13T18:00:00-03:00"),
    },
  });

  const edition2025 = await prisma.edition.upsert({
    where: { year: 2025 },
    update: {
      theme:
        "Conflito Israel-Palestina (CS1), Guerra na Síria (CS2) e Caso Omar al-Bashir (TPI)",
      description:
        "Segunda edição da SINUGA (11, 17 e 18 de setembro de 2025), conduzida por Gabrielly Faria (Secretária-Geral) e Yasmim Anger (Subsecretária-Geral). Ampliou os debates para três comitês diplomáticos — CS1, CS2 e TPI — além de Imprensa, Jornal do Dia e Staff, com homenagem ao cofundador June Amorim de Abreu.",
      startDate: new Date("2025-09-11T08:00:00-03:00"),
      endDate: new Date("2025-09-18T18:00:00-03:00"),
    },
    create: {
      year: 2025,
      theme:
        "Conflito Israel-Palestina (CS1), Guerra na Síria (CS2) e Caso Omar al-Bashir (TPI)",
      description:
        "Segunda edição da SINUGA (11, 17 e 18 de setembro de 2025), conduzida por Gabrielly Faria (Secretária-Geral) e Yasmim Anger (Subsecretária-Geral). Ampliou os debates para três comitês diplomáticos — CS1, CS2 e TPI — além de Imprensa, Jornal do Dia e Staff, com homenagem ao cofundador June Amorim de Abreu.",
      startDate: new Date("2025-09-11T08:00:00-03:00"),
      endDate: new Date("2025-09-18T18:00:00-03:00"),
    },
  });

  const edition2026 = await prisma.edition.upsert({
    where: { year: 2026 },
    update: {
      theme:
        "Operação Martelo da Meia-Noite (CSC), Crise do Canal de Suez (CSH) e Caso Netanyahu (TPI)",
      description:
        "Terceira edição da SINUGA (11, 14, 15 e 16 de setembro de 2026), liderada por Esther Malhard Folly (Secretária-Geral) e Kyara Schimidt (Subsecretária-Geral). Contou com o Conselho de Segurança Contemporâneo (CSC), o Conselho de Segurança Histórico (CSH — Crise de 1956), o Tribunal Penal Internacional (TPI), além do jornal SINUGA NEWS e equipe de Staff.",
      startDate: new Date("2026-09-11T08:00:00-03:00"),
      endDate: new Date("2026-09-16T18:00:00-03:00"),
    },
    create: {
      year: 2026,
      theme:
        "Operação Martelo da Meia-Noite (CSC), Crise do Canal de Suez (CSH) e Caso Netanyahu (TPI)",
      description:
        "Terceira edição da SINUGA (11, 14, 15 e 16 de setembro de 2026), liderada por Esther Malhard Folly (Secretária-Geral) e Kyara Schimidt (Subsecretária-Geral). Contou com o Conselho de Segurança Contemporâneo (CSC), o Conselho de Segurança Histórico (CSH — Crise de 1956), o Tribunal Penal Internacional (TPI), além do jornal SINUGA NEWS e equipe de Staff.",
      startDate: new Date("2026-09-11T08:00:00-03:00"),
      endDate: new Date("2026-09-16T18:00:00-03:00"),
    },
  });

  await prisma.siteConfig.upsert({
    where: { id: "global" },
    update: {},
    create: {
      id: "global",
      siteMode: "OCIOSO",
      activeEditionId: edition2026.id,
    },
  });

  const existingPosts = await prisma.post.count();
  if (existingPosts === 0) {
    await prisma.post.createMany({
      data: [
        {
          title:
            "Cerimônia de Abertura da III SINUGA reúne delegações na quadra do colégio",
          content:
            "Com mesa diretora conduzida por estudantes e banner oficial da III edição, a abertura marcou o início da pré-simulação e das sessões diplomáticas no Colégio Estadual Dr. Galdino do Valle Filho.",
          published: true,
          authorId: imprensaUser.id,
          editionId: edition2026.id,
        },
        {
          title:
            "Conselho de Segurança Contemporâneo debate a Operação Martelo da Meia-Noite",
          content:
            "Delegações do CSC conduziram dez sessões de negociação intensa sob cenário de crise militar, resultando em menção honrosa aos Estados Unidos.",
          published: true,
          authorId: imprensaUser.id,
          editionId: edition2026.id,
        },
        {
          title:
            "II SINUGA homenageia o cofundador June Amorim de Abreu durante as sessões",
          content:
            "A edição de 2025 celebrou a trajetória de June Amorim, primeiro Subsecretário-Geral da simulação, reforçando a continuidade estudantil do projeto.",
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
