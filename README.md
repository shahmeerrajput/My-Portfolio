# Shah Meer — Portfolio

Personal portfolio built with Next.js, TypeScript and Tailwind CSS.

## Edit content

All text lives in `src/data/profile.ts`. Replace `public/profile.jpg` to change the photo.

The downloadable CV (`public/Shah-Meer-CV.pdf`) is generated from the same file. After editing, run `npm run cv` (needs Playwright: `npm i -D playwright && npx playwright install chromium`).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Hosted on Vercel. Every push to `main` redeploys the site automatically.
