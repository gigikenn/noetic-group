Noetic Group — static one-page homepage (Next.js).

## Getting Started

First, run the development server:

```bash
npm run dev -- --hostname 127.0.0.1 --port 3000
# or
yarn dev --hostname 127.0.0.1 --port 3000
# or
pnpm dev -- --hostname 127.0.0.1 --port 3000
# or
bun dev -- --hostname 127.0.0.1 --port 3000
```

Open `http://127.0.0.1:3000` with your browser to see the result.

## Fonts

Fonts are self-hosted in `public/fonts/` and wired via `@font-face` in `src/app/globals.css`.

## Deploy (Vercel)

Connect the GitHub repo in Vercel and deploy. No special config required for Next.js.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

---
Built with Next.js.
