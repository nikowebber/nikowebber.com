# nikowebber.com

Single-page site for Niko Webber: smart homes, UniFi networks, websites, and sports photo and video.

Next.js 15 (App Router), React 19, Tailwind CSS 4. Fully static, no database or environment variables.

## Edit the content

Every word and link on the home page lives in `src/content.ts`. Change it there; the layout in `src/app/page.tsx` picks it up.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, also type-checks and lints
```

## Deploy on Vercel

1. Import this repo in Vercel (framework preset: Next.js, no settings needed).
2. Check the `*.vercel.app` preview.
3. When ready, add `nikowebber.com` and `www.nikowebber.com` under Project > Domains and update DNS as Vercel shows. The WordPress site stays live until DNS changes.
