// Language-independent content: links, images and icons. Text lives in the dictionaries.

export const siteUrl = "https://arthurramosdev.vercel.app";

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

// "projects" = personal and freelance projects (no employer lane).
export type StackPlace = "CIT SENAI" | "Qive" | "UwaVerde" | "Flash Benefícios" | "UFMG" | "projects";

// Only what is on the résumé, each with the places it was actually used there.
export const stack: { icon: string; label: string; places: StackPlace[] }[] = [
  { icon: "ts", label: "TypeScript", places: ["CIT SENAI", "Qive", "UwaVerde", "Flash Benefícios", "UFMG", "projects"] },
  { icon: "nextjs", label: "Next.js", places: ["CIT SENAI", "Qive", "Flash Benefícios", "UFMG", "projects"] },
  { icon: "react", label: "React", places: ["CIT SENAI", "Qive", "UwaVerde", "Flash Benefícios", "projects"] },
  { icon: "react", label: "React Native", places: ["CIT SENAI", "projects"] },
  { icon: "redux", label: "Redux", places: ["Qive"] },
  { icon: "dotnet", label: ".NET / C#", places: ["CIT SENAI"] },
  { icon: "nodejs", label: "Node.js", places: ["UFMG", "projects"] },
  { icon: "express", label: "Express", places: ["UFMG", "projects"] },
  { icon: "postgres", label: "PostgreSQL", places: ["UFMG", "projects"] },
  { icon: "mongodb", label: "MongoDB", places: ["UFMG"] },
  { icon: "jest", label: "Jest + Testing Library", places: ["CIT SENAI", "Qive", "projects"] },
  { icon: "vitest", label: "Vitest", places: ["CIT SENAI", "UFMG", "projects"] },
  { icon: "githubactions", label: "GitHub Actions", places: ["CIT SENAI", "UwaVerde"] },
  { icon: "vercel", label: "Vercel", places: ["UwaVerde", "Flash Benefícios", "projects"] },
  { icon: "figma", label: "Figma", places: ["CIT SENAI", "Qive", "UwaVerde", "Flash Benefícios", "projects"] },
];
