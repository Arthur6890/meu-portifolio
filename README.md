# Arthur Ramos, portfolio

Personal portfolio in English and Portuguese. Next.js (App Router), Sass Modules, GSAP + Lenis for scroll motion, and a three.js (React Three Fiber) particle cloud that changes shape per section (`components/particles`).

```bash
npm install
npm run dev
```

- Content: `app/[lang]/dictionaries/en.ts` and `pt.ts` (text), `app/[lang]/data.ts` (links, images, stack icons).
- `/` redirects to `/pt` or `/en` based on the browser language (`proxy.ts`).
- Motion respects `prefers-reduced-motion`.
- Stack icons in `public/icons` come from [skillicons.dev](https://skillicons.dev) (MIT).
