# Whistle (React + Vite)

A small React app built with Vite and TypeScript.

- Some section images could not be downloaded from Figma, so I used only the available images to represent the design.
- Some elements in the mobile design differ slightly from the Figma design due to responsive adjustments. However, I tried to match the design as closely as possible.
- I didn't have enough time to implement smooth animations and transition effects.

## Prerequisites

- Node.js 18.x or later
- npm (comes with Node)

## Install

From the project root, install dependencies:

```bash
npm install
```

## Run (development)

Start the dev server with:

```bash
npm run dev
```

Open your browser at http://localhost:5173 (Vite's default) when the server starts.

## Build (production)

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Lint

Run the project's linter:

```bash
npm run lint
```

## Project structure (key files)

- [src/App.tsx](src/App.tsx) — App entry and main layout
- [src/main.tsx](src/main.tsx) — React bootstrap
- [src/components](src/components) — Reusable UI components
- [src/components/comparison/Comparison.tsx](src/components/comparison/Comparison.tsx) — Comparison table component
- [src/index.css](src/index.css) — Global styles and CSS variables

## Notes & Troubleshooting

- If the dev server fails to start because port 5173 is occupied, run `npm run dev -- --port <other-port>` or stop the process using that port.
- If TypeScript errors block the build, run `npm run build` to see the tsc output and fix reported issues.
- Static assets are placed in `public/` and served at the root during dev and build.

If you want, I can also add a `CONTRIBUTING.md` with dev notes or update `package.json` scripts.
