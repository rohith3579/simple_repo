# Calculator Hub

A fast, beautiful collection of **19 calculators across 4 domains** — finance,
health & fitness, math & science, and dates — built with Next.js and ready to
deploy on Vercel.

## Features

- **19 calculators, 4 domains**: Finance (loan/EMI, compound & simple interest,
  SIP returns, discount & tax), Health & Fitness (BMI, BMR/TDEE, body fat %,
  ideal weight, water intake), Math & Science (scientific calculator,
  percentage, quadratic solver, unit converter, Ohm's law), Date & Time (age,
  date difference, live countdown, work days).
- **Command palette search** — press `⌘K` / `Ctrl+K` to jump to any calculator.
- **Dark / light theme** with system preference detection, no flash on load.
- **Safe expression evaluator** for the scientific calculator — no `eval()`,
  a hand-rolled recursive-descent parser instead.
- Responsive, accessible, animated with `framer-motion` (respects
  `prefers-reduced-motion`).

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com)
- [next-themes](https://github.com/pacocoursey/next-themes) for theming
- [framer-motion](https://www.framer.com/motion/) for animation
- [lucide-react](https://lucide.dev) for icons

## Project structure

```
app/<domain>/<calculator-slug>/page.tsx   # one route per calculator
lib/calc/<domain>.ts                      # pure calculation functions
lib/calculators.ts                        # registry powering nav/search/home
components/                               # shared UI (shell, nav, palette, ui/*)
```

Adding a new calculator means: add a pure function to the right `lib/calc/*.ts`
file, register it in `lib/calculators.ts`, and add a page under `app/<domain>/`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Deploy on Vercel

1. Push this repo to GitHub (already done if you're reading this here).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. No configuration needed — Vercel auto-detects Next.js. Click **Deploy**.

Or via the CLI:

```bash
npx vercel
```
