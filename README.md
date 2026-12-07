# Habeeb Kehinde — Portfolio

A responsive React + TypeScript + Vite portfolio with a dark glassmorphism theme, keyboard focus styles, reduced-motion support, animated project cards, and accessible project previews.

## Requirements

- Node.js 20.19+ or 22.12+ recommended for current Vite tooling.
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```powershell
npm run build
npm run preview
```

## Project structure

- `src/components/` — page sections and reusable reveal/heading components
- `src/index.css` and `src/portfolio-polish.css` — layout, glass theme, responsive rules and animations
- `public/` — static assets such as your CV PDF and certificate files

## Before publishing

1. Keep the hero CV link pointed at the current public CV destination.
2. Add certificate PDFs and images under `public/certificates/` (paths are listed in `src/components/Certificates.tsx`).
3. Keep the project screenshots in `src/Snapshots/` current; projects without a screenshot use a CSS-built preview.
4. Google Fonts load from the network; system fonts are used as a fallback.

## Tailwind note

Tailwind CSS v4 is configured through `@tailwindcss/vite` and imported in `src/index.css`. Most page layout is written in CSS for predictable styling; Tailwind is available if you want to add utility classes.
