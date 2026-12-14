import { ImageResponse } from "next/og";
import { getDictionary, hasLocale, locales } from "./dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Arthur Ramos";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Condensed heavy Archivo, as on the site; falls back to the default font if Google Fonts is unreachable.
async function archivo(axes: string, text: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@${axes}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// Share card in the site's own look: graphite, bone text, pink signal, the five lane colours.
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(hasLocale(lang) ? lang : "en");
  const [display, body] = await Promise.all([archivo("70,800", t.hero.title), archivo("100,500", `Arthur Ramos${t.hero.role}`)]);
  const lanes = ["#ff4f9a", "#6ea8fe", "#f2c94c", "#5fd4a0", "#c792ea"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#15171a", color: "#eceae4", padding: 72, fontFamily: body ? "Archivo" : undefined }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#9a9890" }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#ff4f9a" }} />
            Arthur Ramos
          </div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 0.95, letterSpacing: -1, maxWidth: 820, fontFamily: display ? "Archivo Display" : undefined }}>
            {t.hero.title}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#9a9890" }}>{t.hero.role}</div>
        </div>
        <div style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
          {lanes.map((c, k) => (
            <div key={c} style={{ width: 8, height: 486 - k * 70, marginTop: k * 35, background: c, opacity: 0.85 }} />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(display ? [{ name: "Archivo Display", data: display, weight: 800 as const, style: "normal" as const }] : []),
        ...(body ? [{ name: "Archivo", data: body, weight: 500 as const, style: "normal" as const }] : []),
      ],
    },
  );
}
