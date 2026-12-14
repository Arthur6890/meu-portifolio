import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque } from "next/font/google";
import "lenis/dist/lenis.css";
import "../globals.scss";
import { getDictionary, hasLocale, locales } from "./dictionaries";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", axes: ["wdth", "opsz"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { languages: { en: "/en", pt: "/pt" } },
    openGraph: { title: meta.title, description: meta.description, type: "website" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
