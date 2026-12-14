import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo } from "next/font/google";
import "lenis/dist/lenis.css";
import "../globals.scss";
import { siteUrl } from "./data";
import { getDictionary, hasLocale, locales } from "./dictionaries";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-sans", axes: ["wdth"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    authors: [{ name: "Arthur Ramos", url: siteUrl }],
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", "pt-BR": "/pt", "x-default": "/en" },
    },
    // The share image comes from opengraph-image.tsx next to this file.
    openGraph: {
      type: "profile",
      url: `/${lang}`,
      siteName: "Arthur Ramos",
      title: meta.title,
      description: meta.description,
      locale: lang === "pt" ? "pt_BR" : "en_US",
      alternateLocale: lang === "pt" ? "en_US" : "pt_BR",
      firstName: "Arthur",
      lastName: "Ramos",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = { themeColor: "#15171a", colorScheme: "dark" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
