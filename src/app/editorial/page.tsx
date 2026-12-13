import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "O Projeto — História, Estatuto e Secretariado",
  description:
    "História da SINUGA no Colégio Estadual Dr. Galdino do Valle Filho, fundadores, Estatuto de Fundação, comitês permanentes e secretariado por edição.",
  openGraph: {
    title: "O Projeto — SINUGA",
    description:
      "História institucional, fundação estudantil e estrutura da Simulação das Nações Unidas do Galdino.",
    type: "article",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "O Projeto — SINUGA",
    description:
      "História institucional e funcionamento da Simulação das Nações Unidas do Galdino.",
  },
};

const SECRETARIADO = [
  {
    edition: "I SINUGA (2024)",
    dates: "11 a 13 de setembro de 2024",
    geral: "Lucas Guimarães Martins",
    sub: "June Amorim de Abreu",
    committees: "CS (Guerra do Iraque) e TPI (Caso Jean Pierre Bemba)",
  },
  {
    edition: "II SINUGA (2025)",
    dates: "11, 17 e 18 de setembro de 2025",
    geral: "Gabrielly Faria",
    sub: "Yasmim Anger",
    committees: "CS1 (Israel–Palestina), CS2 (Síria) e TPI (Omar al-Bashir)",
  },
  {
    edition: "III SINUGA (2026)",
    dates: "11, 14, 15 e 16 de setembro de 2026",
    geral: "Esther Malhard Folly",
    sub: "Kyara Schimidt",
    committees:
      "CSC (Operação Martelo da Meia-Noite), CSH (Canal de Suez 1956) e TPI (Netanyahu)",
  },
];

export default function EditorialPage() {
  return (
    <main
      aria-label="Sobre o Projeto SINUGA"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex-1 space-y-12"
    >
      {/* História e Fundação */}
      <article className="border-b-2 border-ink-900 pb-8">
        <p className="sinuga-kicker mb-2">Caderno Institucional</p>
        <h2 className="sinuga-headline mb-4">
          Diplomacia Estudantil na Escola Pública de Nova Friburgo
        </h2>
        <p className="sinuga-body text-lg mb-6">
          A <strong>SINUGA — Simulação das Nações Unidas do Galdino</strong> é
          um projeto educacional sem fins lucrativos sediado no{" "}
          <strong>Colégio Estadual Dr. Galdino do Valle Filho</strong>, em Nova
          Friburgo (RJ), dedicado ao desenvolvimento de argumentação,
          pensamento crítico, oratória e trabalho em equipe.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-ink-900/20">
          <section aria-label="Origem e Fundação">
            <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Origem e Fundação (2024)
            </h3>
            <p className="sinuga-body mb-4">
              A iniciativa nasceu em 2024 a partir da percepção de que as
              simulações da ONU em Nova Friburgo concentravam-se em instituições
              privadas, deixando estudantes da rede pública sem acesso a esse
              formato. Os alunos{" "}
              <strong>Lucas Guimarães Martins</strong> (1º Secretário-Geral) e{" "}
              <strong>June Amorim de Abreu</strong> (1º Subsecretário-Geral)
              trouxeram o modelo para o Galdino, contando com a orientação da
              professora <strong>Cristina Leite Garcez</strong> desde a
              fundação.
            </p>
            <p className="sinuga-body">
              Organizada em cerca de um mês em sua edição inaugural, a SINUGA
              consolidou-se como evento anual no calendário da escola, com
              sucessão contínua de secretariados formados por estudantes.
            </p>
          </section>

          <section aria-label="Estrutura pelo Estatuto de Fundação">
            <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">
              Estrutura e Estatuto
            </h3>
            <ul className="space-y-4">
              <li className="border-l-2 border-accent-600 pl-4">
                <h4 className="font-serif text-lg font-bold text-ink-900">
                  Comitês Permanentes
                </h4>
                <p className="sinuga-body text-sm">
                  Pelo Estatuto de Fundação, toda edição mantém ao menos o{" "}
                  <strong>Conselho de Segurança (CS)</strong> ou o{" "}
                  <strong>Tribunal Penal Internacional (TPI)</strong>, com
                  temas renovados anualmente.
                </p>
              </li>
              <li className="border-l-2 border-accent-600 pl-4">
                <h4 className="font-serif text-lg font-bold text-ink-900">
                  Simulação da Simulação e Sessões
                </h4>
                <p className="sinuga-body text-sm">
                  Antes dos debates oficiais, ocorre a pré-simulação com temas
                  lúdicos para treinamento de procedimento, seguida por
                  credenciamento, sessões diplomáticas e encerramento com
                  premiação.
                </p>
              </li>
              <li className="border-l-2 border-accent-600 pl-4">
                <h4 className="font-serif text-lg font-bold text-ink-900">
                  Imprensa (SINUGA NEWS) e Staff
                </h4>
                <p className="sinuga-body text-sm">
                  A equipe de imprensa cobre cada comitê com jornalistas,
                  redatores e fotógrafos, publicando o jornal diário e entrevistas
                  de bastidores, apoiada pelo time de Staff.
                </p>
              </li>
            </ul>
          </section>
        </div>
      </article>

      {/* Secretariado por Edição */}
      <section aria-label="Secretariado por Edição">
        <p className="sinuga-kicker mb-1">Memória da Gestão Estudantil</p>
        <h3 className="font-serif text-3xl font-black text-ink-900 mb-2">
          Secretariado e Coordenação por Edição
        </h3>
        <p className="sinuga-body text-sm mb-5">
          Professora orientadora em todas as edições:{" "}
          <strong>Cristina Leite Garcez</strong>.
        </p>

        <div className="overflow-x-auto border border-ink-900/40 bg-parchment-100/50">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-ink-900 bg-parchment-100 text-[11px] font-sans font-bold uppercase tracking-[0.14em] text-ink-900">
                <th scope="col" className="px-4 py-3">
                  Edição
                </th>
                <th scope="col" className="px-4 py-3">
                  Secretário(a)-Geral
                </th>
                <th scope="col" className="px-4 py-3">
                  Subsecretário(a)-Geral
                </th>
                <th scope="col" className="px-4 py-3">
                  Comitês e Temas
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-900/20 text-sm font-serif text-ink-800">
              {SECRETARIADO.map((item) => (
                <tr key={item.edition} className="align-top">
                  <th
                    scope="row"
                    className="px-4 py-3 font-sans font-bold text-ink-900 whitespace-nowrap"
                  >
                    <div>{item.edition}</div>
                    <div className="text-[11px] font-normal text-ink-600 mt-0.5">
                      {item.dates}
                    </div>
                  </th>
                  <td className="px-4 py-3 font-semibold">{item.geral}</td>
                  <td className="px-4 py-3">{item.sub}</td>
                  <td className="px-4 py-3 text-ink-600">{item.committees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* O Colégio e o Patrono */}
      <section
        aria-label="O Colégio Estadual Dr. Galdino do Valle Filho"
        className="border-t border-ink-900/30 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <div>
          <p className="sinuga-kicker mb-1">Sede do Projeto</p>
          <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">
            Colégio Estadual Dr. Galdino do Valle Filho
          </h3>
          <p className="sinuga-body text-sm mb-3">
            Localizado na Praça Conselheiro Dantas, em Nova Friburgo (RJ), o
            colégio atende estudantes do 6º ano do Ensino Fundamental à 3ª série
            do Ensino Médio, além da modalidade EJA/NEJA.
          </p>
          <p className="sinuga-body text-sm">
            A unidade reúne biblioteca, auditório, quadra coberta, laboratórios e
            projetos estudantis de destaque — incluindo o podcast literário{" "}
            <em>Literatura na ponta da Língua</em>, o Comitê Antirracista{" "}
            <em>Cor que Resiste</em> e reconhecimento estadual na redação do
            ENEM.
          </p>
        </div>

        <div>
          <p className="sinuga-kicker mb-1">Patrono</p>
          <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">
            Galdino do Valle Filho (1879–1961)
          </h3>
          <p className="sinuga-body text-sm mb-3">
            Médico formado no Rio de Janeiro, professor, jornalista fundador do
            jornal <em>A Paz</em> (1906), vereador, prefeito de Nova Friburgo e
            deputado estadual e federal.
          </p>
          <p className="sinuga-body text-sm">
            Como deputado federal, foi o autor do projeto que instituiu o{" "}
            <strong>12 de outubro como Dia das Crianças</strong> no Brasil
            (Decreto nº 4.867, de 1924).
          </p>
        </div>
      </section>

      {/* Participação e Links */}
      <section
        aria-label="Como Participar e Navegação"
        className="border-t border-ink-900/30 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
      >
        <div className="max-w-xl">
          <h3 className="font-serif text-xl font-bold text-ink-900 mb-1">
            Participação e Contato Oficial
          </h3>
          <p className="sinuga-body text-sm">
            Conforme o Estatuto, podem participar estudantes do 9º ano do Ensino
            Fundamental à 3ª série do Ensino Médio, além de delegações externas.
            Contato oficial: <strong>sinugaldinonf@gmail.com</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href="/acervo"
            className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 bg-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-parchment-50 transition-colors hover:bg-accent-600 hover:border-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
          >
            Explorar Acervo Histórico
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center border border-ink-900 px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-[0.16em] text-ink-900 transition-colors hover:bg-parchment-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-600"
          >
            Voltar para a Capa
          </Link>
        </div>
      </section>
    </main>
  );
}
