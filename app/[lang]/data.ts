// Language-independent content: links, images and icons. Text lives in the dictionaries.

export const links = {
  email: "arthur.ramos.amaral@hotmail.com",
  linkedin: "https://www.linkedin.com/in/arthur-ramos-dev/",
  github: "https://github.com/Arthur6890",
  forge: "https://forgesoftwarebrasil.vercel.app/",
  resume: { en: "/resume-arthur-ramos-en.pdf", pt: "/curriculo-arthur-ramos-pt.pdf" },
};

// Each employer's lane colour (CSS variables in globals.scss).
const laneKeys: Record<string, string> = {
  "CIT SENAI": "cit",
  Qive: "qive",
  "Flash Benefícios": "flash",
  UwaVerde: "uwa",
  UFMG: "ufmg",
};
export const laneColor = (org: string) => `var(--lane-${laneKeys[org] ?? "cit"})`;

// The hero lanes share one time axis: "now" at the top, the start of university at the bottom.
// Same order as the experience list and the particle colours. Months as [year, month].
export const timeline = {
  now: [2026, 12] as const,
  start: [2019, 8] as const,
  lanes: [
    { org: "CIT SENAI", from: [2026, 9], to: null },
    { org: "Qive", from: [2025, 12], to: [2026, 7] },
    { org: "UwaVerde", from: [2024, 6], to: [2025, 6] },
    { org: "Flash Benefícios", from: [2022, 3], to: [2025, 10] },
    { org: "UFMG", from: [2019, 8], to: [2024, 12] },
  ] as { org: string; from: [number, number]; to: [number, number] | null }[],
};

const months = ([y, m]: readonly [number, number]) => y * 12 + m;
// 0 = now (top of the axis), 1 = start (bottom).
export const axisAt = (date: readonly [number, number] | null) =>
  date ? (months(timeline.now) - months(date)) / (months(timeline.now) - months(timeline.start)) : 0;
export const laneSpans = timeline.lanes.map((l) => [axisAt(l.to), axisAt(l.from)] as [top: number, bottom: number]);

export type ProjectId = "prado" | "ramosStore" | "paredao" | "almoxarifado" | "forge" | "thesis";

export const projects: {
  id: ProjectId;
  image?: string;
  demo?: string;
  code?: string;
  stack: string[];
}[] = [
  { id: "prado", image: "/projects/prado-fc.png", demo: "https://pradofcbh.vercel.app/", stack: ["Next.js", "TypeScript"] },
  {
    id: "ramosStore",
    image: "/projects/ramos-store.png",
    demo: "https://ramostore.vercel.app/",
    code: "https://github.com/Arthur6890/ramos-store",
    stack: ["Next.js", "TypeScript", "Payload CMS"],
  },
  {
    id: "paredao",
    image: "/projects/paredao.png",
    demo: "https://paredao-gol-a-gol.vercel.app/",
    code: "https://github.com/Arthur6890/paredao-gol-a-gol",
    stack: ["Next.js", "TypeScript", "Material UI"],
  },
  {
    id: "almoxarifado",
    // shortcut: the current screenshot shows an empty table; add image back once a populated capture exists.
    demo: "https://cit-almoxarifado.vercel.app/",
    stack: ["React", "TypeScript", "IndexedDB", "PWA"],
  },
  { id: "forge", image: "/projects/forge.png", demo: "https://forgesoftwarebrasil.vercel.app/", stack: ["Next.js", "TypeScript"] },
  {
    id: "thesis",
    code: "https://github.com/Arthur6890/UFMG-Bachelor-Thesis",
    stack: ["Next.js", "Node.js", "Express", "PostgreSQL", "Drizzle", "Vitest"],
  },
];

export type StackGroupId = "languages" | "front" | "back" | "data" | "testing" | "tools";

// Icon files in /public/icons come from skillicons.dev (MIT).
export const stack: { id: StackGroupId; items: [icon: string, label: string][] }[] = [
  {
    id: "languages",
    items: [["ts", "TypeScript"], ["js", "JavaScript"], ["cs", "C#"], ["dart", "Dart"], ["java", "Java"], ["html", "HTML"], ["css", "CSS"]],
  },
  {
    id: "front",
    items: [["react", "React / React Native"], ["nextjs", "Next.js"], ["redux", "Redux"], ["vue", "Vue"], ["nuxtjs", "Nuxt"], ["flutter", "Flutter"], ["sass", "Sass"], ["tailwind", "Tailwind"]],
  },
  {
    id: "back",
    items: [["nodejs", "Node.js"], ["express", "Express"], ["nestjs", "NestJS"], ["dotnet", ".NET"], ["graphql", "GraphQL"]],
  },
  { id: "data", items: [["postgres", "PostgreSQL"], ["mongodb", "MongoDB"], ["sqlite", "SQLite"]] },
  { id: "testing", items: [["jest", "Jest"], ["vitest", "Vitest"]] },
  {
    id: "tools",
    items: [["git", "Git"], ["github", "GitHub"], ["githubactions", "GitHub Actions"], ["gitlab", "GitLab"], ["bitbucket", "Bitbucket"], ["docker", "Docker"], ["kubernetes", "Kubernetes"], ["vercel", "Vercel"], ["figma", "Figma"]],
  },
];
