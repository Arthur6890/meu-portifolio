# Arthur Ramos, portfolio

Live at **[arthurramosdev.vercel.app](https://arthurramosdev.vercel.app)**.

Personal portfolio in English and Portuguese. Next.js (App Router), Sass Modules, GSAP + Lenis for scroll motion, and a three.js (React Three Fiber) particle cloud that changes shape per section (`components/particles`). In the hero the particles form one lane per job, sized by its dates.

```bash
npm install
npm run dev
```

- Content: `app/[lang]/dictionaries/en.ts` and `pt.ts` (text), `app/[lang]/data.ts` (links, images, job timeline, stack table).
- `/` redirects to `/pt` or `/en` based on the browser language (`proxy.ts`).
- Motion respects `prefers-reduced-motion`.
- SEO: canonical and hreflang per language, Open Graph image (`app/[lang]/opengraph-image.tsx`), `sitemap.xml`, `robots.txt` and Person JSON-LD.
- Design system: `DESIGN.md` (graphite and pink, Archivo, lane colour per employer); product context: `PRODUCT.md`.
- Stack icons in `public/icons` come from [skillicons.dev](https://skillicons.dev) (MIT).
