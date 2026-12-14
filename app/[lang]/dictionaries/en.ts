import type { ProjectId, StackGroupId } from "../data";

export const en = {
  meta: {
    title: "Arthur Ramos | Full-stack software engineer",
    description:
      "Full-stack software engineer in Belo Horizonte, Brazil. Web and mobile products with TypeScript, React, Next.js, React Native and .NET.",
  },
  nav: {
    label: "Main",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    resume: "Resume",
    otherLang: "pt",
    otherLangShort: "PT",
    otherLangName: "Ver em português",
  },
  hero: {
    now: "Now: Software Engineer II at CIT SENAI",
    title: "I ship whole products for real clients.",
    role: "Full-stack software engineer.",
    intro: "Web with Next.js, mobile with React Native, back ends in .NET and Node.",
    available: "Open to full-time roles, remote or in Belo Horizonte",
    projects: "See what I shipped",
    resume: "Download resume",
    stats: [
      ["4+ years", "shipping to production"],
      ["6 projects", "shipped, 5 of them live"],
      ["3 stacks", "web, mobile and .NET"],
    ] as [string, string][],
    lanes: "Where I worked and studied",
    axisNow: "Now",
    live: "Live",
    taglines: {
      prado: "Official site of a Belo Horizonte futsal club",
      ramosStore: "220+ clubs, checkout over WhatsApp",
      paredao: "Goalkeeper tournament: gallery and sign-up",
    },
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a software engineer with 4+ years shipping web and mobile products in TypeScript, with Node.js and .NET Core on the back end. I like turning messy business rules into software people can trust, backed by automated tests and CI/CD. Along the way I mentor interns and review their code.",
      "I also founded Forge Software, a small software house in Belo Horizonte where I build custom sites and systems for clients.",
      "I use AI coding agents every day, with tests and human review as the bar for anything that ships.",
    ],
    facts: [
      ["Based in", "Belo Horizonte, Brazil (remote)"],
      ["Education", "B.Sc. in Information Systems, UFMG"],
      ["Languages", "Portuguese, English, Spanish, Italian"],
      ["Certification", "Advanced React by Meta"],
    ] as [string, string][],
  },
  experience: {
    title: "Experience",
    items: [
      {
        org: "CIT SENAI",
        role: "Software Engineer II",
        period: "Sep 2026 – now",
        place: "Belo Horizonte",
        points: [
          "Built a corporate vacation planner (Next.js + .NET Core) whose rules keep key people from being away at the same time.",
          "Designed a React Native app that talks to vending machines and stays consistent on poor connections.",
          "Mentor the team's interns and review their code.",
        ],
      },
      {
        org: "Qive",
        role: "Front-end Software Engineer",
        period: "Dec 2025 – Jul 2026",
        place: "São Carlos (remote)",
        points: [
          "Evolved the main product with Next.js, Redux and TypeScript on top of a Go back end.",
          "Led the migration of one of the core pages from PHP to Next.js.",
        ],
      },
      {
        org: "UwaVerde",
        role: "Front-end Software Engineer (part-time)",
        period: "Jun 2024 – Jun 2025",
        place: "Hamburg (remote)",
        points: [
          "Designed and built the NGO's website and members dashboard in React.",
          "Usability tests after the redesign showed 30% higher user satisfaction.",
        ],
      },
      {
        org: "Flash Benefícios",
        role: "Software Engineer",
        period: "Mar 2022 – Oct 2025",
        place: "São Paulo",
        points: [
          "Cut LCP by 3 seconds with image lazy loading and took the site's SEO score to 100 on PageSpeed.",
          "Mentored an engineering intern for about three years.",
        ],
      },
      {
        org: "UFMG",
        role: "B.Sc. in Information Systems",
        period: "Aug 2019 – Dec 2024",
        place: "Belo Horizonte",
        points: [],
      },
    ],
  },
  projects: {
    title: "Selected work",
    demo: "Visit site",
    code: "Source code",
    items: {
      prado: {
        name: "Prado FC",
        tag: "Built at Forge Software",
        description:
          "Official site of an amateur society and futsal club in Belo Horizonte: fixtures, results, player stats, squad and news.",
      },
      ramosStore: {
        name: "Ramos Store",
        tag: "",
        description:
          "Football shirt store with 220+ clubs and national teams, a shopping bag and checkout over WhatsApp. The catalog is managed in Payload CMS.",
      },
      paredao: {
        name: "Paredão Gol a Gol",
        tag: "Client project",
        description:
          "Event site for a goalkeeper academy's gol a gol tournament: what the event is, photo gallery, sponsors and sign-up.",
      },
      almoxarifado: {
        name: "Warehouse control",
        tag: "Built at CIT SENAI",
        description:
          "Progressive web app for Android tablets: stock lookup, check-in and check-out, and movement history logged by employee ID. Works offline with IndexedDB.",
      },
      forge: {
        name: "Forge Software",
        tag: "Built at Forge Software",
        description: "Website for my software house: what we build, how we work and a direct line to the founders.",
      },
      thesis: {
        name: "UFMG card top-up kiosk",
        tag: "Bachelor's thesis",
        description:
          "Self-service kiosk to check balance and top up the university card. Next.js with a BFF, Node.js/Express API, PostgreSQL with atomic top-ups, auditing, rate limiting and integration tests.",
      },
    } satisfies Record<ProjectId, { name: string; tag: string; description: string }>,
  },
  stack: {
    title: "Tools I work with",
    groups: {
      languages: "Languages",
      front: "Front end and mobile",
      back: "Back end",
      data: "Databases",
      testing: "Testing",
      tools: "Tooling and delivery",
    } satisfies Record<StackGroupId, string>,
  },
  contact: {
    title: "Let's talk",
    text: "I'm open to full-time roles. Email is the fastest way to reach me, and LinkedIn works too.",
    freelance: "Need a site or system built? I take freelance projects through Forge Software.",
    forge: "Visit Forge Software",
    resume: "Download resume (PDF)",
  },
  footer: "Designed and built by Arthur Ramos.",
};

export type Dictionary = typeof en;
