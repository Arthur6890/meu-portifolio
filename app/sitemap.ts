import type { MetadataRoute } from "next";
import { siteUrl } from "./[lang]/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/en`, "pt-BR": `${siteUrl}/pt` };
  return [
    { url: `${siteUrl}/en`, alternates: { languages }, priority: 1 },
    { url: `${siteUrl}/pt`, alternates: { languages }, priority: 1 },
  ];
}
