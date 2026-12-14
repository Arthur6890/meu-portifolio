import type { Dictionary } from "./en";

export const pt: Dictionary = {
  meta: {
    title: "Arthur Ramos | Engenheiro de software full-stack",
    description:
      "Engenheiro de software full-stack em Belo Horizonte. Produtos web e mobile com TypeScript, React, Next.js, React Native e .NET.",
  },
  nav: {
    label: "Principal",
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    contact: "Contato",
    resume: "Currículo",
    otherLang: "en",
    otherLangShort: "EN",
    otherLangName: "View in English",
  },
  hero: {
    now: "Agora: Engenheiro de software II no CIT SENAI",
    title: "Entrego produtos inteiros para clientes reais.",
    role: "Engenheiro de software full-stack.",
    intro: "Web com Next.js, mobile com React Native, back-end em .NET e Node.",
    available: "Aberto a vagas CLT, remoto ou em Belo Horizonte",
    projects: "Ver o que entreguei",
    resume: "Baixar currículo",
    stats: [
      ["4+ anos", "entregando em produção"],
      ["6 projetos", "entregues, 5 no ar"],
      ["3 frentes", "web, mobile e .NET"],
    ] as [string, string][],
    lanes: "Onde trabalhei e estudei",
    axisNow: "Hoje",
    live: "No ar",
    taglines: {
      prado: "Site oficial de um time de futsal de Belo Horizonte",
      ramosStore: "Mais de 220 clubes, pedido pelo WhatsApp",
      paredao: "Torneio de goleiros: galeria e inscrição",
    },
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Sou engenheiro de software com mais de 4 anos entregando produtos web e mobile em TypeScript, com Node.js e .NET Core no back-end. Gosto de transformar regras de negócio complicadas em software confiável, com testes automatizados e CI/CD. No caminho, faço mentoria e code review de estagiários.",
      "Também fundei a Forge Software, uma software house em Belo Horizonte onde desenvolvo sites e sistemas sob medida.",
      "Uso agentes de código com IA no dia a dia, com testes e revisão humana como critério para qualquer coisa ir para produção.",
    ],
    facts: [
      ["Onde", "Belo Horizonte, MG (remoto)"],
      ["Formação", "Sistemas de Informação, UFMG"],
      ["Idiomas", "Português, inglês, espanhol, italiano"],
      ["Certificação", "Advanced React by Meta"],
    ],
  },
  experience: {
    title: "Experiência",
    items: [
      {
        org: "CIT SENAI",
        role: "Engenheiro de software II",
        period: "set 2026 – hoje",
        place: "Belo Horizonte",
        points: [
          "Desenvolvi um sistema de gestão de férias (Next.js + .NET Core) com regras que impedem pessoas-chave de se ausentarem ao mesmo tempo.",
          "Projetei um app React Native que se comunica com vending machines e se mantém consistente com conexão ruim.",
          "Faço mentoria e code review dos estagiários do time.",
        ],
      },
      {
        org: "Qive",
        role: "Engenheiro de software front-end",
        period: "dez 2025 – jul 2026",
        place: "São Carlos (remoto)",
        points: [
          "Evoluí o principal produto da empresa com Next.js, Redux e TypeScript, sobre um back-end em Go.",
          "Liderei a migração de uma das páginas principais de PHP para Next.js.",
        ],
      },
      {
        org: "UwaVerde",
        role: "Engenheiro de software front-end (meio período)",
        period: "jun 2024 – jun 2025",
        place: "Hamburgo (remoto)",
        points: [
          "Projetei e desenvolvi o site da ONG e o painel de membros em React.",
          "Os testes de usabilidade depois do redesign mostraram 30% mais satisfação.",
        ],
      },
      {
        org: "Flash Benefícios",
        role: "Engenheiro de software",
        period: "mar 2022 – out 2025",
        place: "São Paulo",
        points: [
          "Reduzi o LCP em 3 segundos com lazy loading de imagens e levei a nota de SEO do site a 100 no PageSpeed.",
          "Mentorei um estagiário de engenharia por cerca de três anos.",
        ],
      },
      {
        org: "UFMG",
        role: "Bacharelado em Sistemas de Informação",
        period: "ago 2019 – dez 2024",
        place: "Belo Horizonte",
        points: [],
      },
    ],
  },
  projects: {
    title: "Projetos",
    demo: "Ver site",
    code: "Código",
    items: {
      prado: {
        name: "Prado FC",
        tag: "Feito pela Forge Software",
        description:
          "Site oficial de um time amador de society e futsal de Belo Horizonte: jogos, resultados, estatísticas, elenco e notícias.",
      },
      ramosStore: {
        name: "Ramos Store",
        tag: "",
        description:
          "Loja de camisas de futebol com mais de 220 clubes e seleções, sacola e pedido fechado pelo WhatsApp. O catálogo é gerenciado no Payload CMS.",
      },
      paredao: {
        name: "Paredão Gol a Gol",
        tag: "Projeto para cliente",
        description:
          "Site do torneio gol a gol de uma academia de goleiros: o que é o evento, galeria de fotos, patrocinadores e inscrição.",
      },
      almoxarifado: {
        name: "Controle de almoxarifado",
        tag: "Feito no CIT SENAI",
        description:
          "Aplicativo web (PWA) para tablets Android: consulta de estoque, entrada e saída de itens e histórico por matrícula. Funciona offline com IndexedDB.",
      },
      forge: {
        name: "Forge Software",
        tag: "Feito pela Forge Software",
        description: "Site da minha software house: o que construímos, como trabalhamos e contato direto com os sócios.",
      },
      thesis: {
        name: "Totem de recarga da carteirinha UFMG",
        tag: "TCC",
        description:
          "Totem de autoatendimento para consultar saldo e recarregar a carteirinha. Next.js com BFF, API em Node.js/Express, PostgreSQL com recarga atômica, auditoria, rate limit e testes de integração.",
      },
    },
  },
  stack: {
    title: "Ferramentas que uso",
    groups: {
      languages: "Linguagens",
      front: "Front-end e mobile",
      back: "Back-end",
      data: "Bancos de dados",
      testing: "Testes",
      tools: "Ferramentas e entrega",
    },
  },
  contact: {
    title: "Vamos conversar",
    text: "Estou aberto a vagas CLT. O e-mail é o jeito mais rápido de falar comigo, e o LinkedIn também funciona.",
    freelance: "Precisa de um site ou sistema? Faço projetos freelance pela Forge Software.",
    forge: "Conhecer a Forge Software",
    resume: "Baixar currículo (PDF)",
  },
  footer: "Desenhado e desenvolvido por Arthur Ramos.",
};
