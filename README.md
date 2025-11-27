# St. Mary's High School — Keshwapur, Hubli (smhs)

A responsive informational site for St. Mary's High School built with React + Vite and styled with Tailwind.

---

## Table of Contents

- About
- Tech stack
- Quick start
- Development
- Build & deploy
- Project structure
- Notes & recommendations

---

## About

This repository contains a small React single-page app (Vite) for St. Mary's High School (Keshwapur, Hubli). The app is a static site meant for marketing and inquiry collection.

## Tech stack

- Framework / bundler: Vite
- UI: React 19
- Styling: Tailwind CSS (+ tailwind-animate)
- Animations: GSAP / OGL
- Routing: react-router-dom
- Linting: ESLint
- Deployment helper: gh-pages (deploy to GitHub Pages)

## Quick start

Requirements: Node.js (recommended LTS) and npm.

Clone the repo and install:

```powershell
git clone <repo-url>
cd smhs
npm install
```

### Development

Start a local dev server with hot reload:

```powershell
npm run dev
```

Open http://localhost:5173 in your browser (Vite will show the actual port).

### Lint

Run ESLint across the codebase:

```powershell
npm run lint
```

### Build & Preview

Create a production build:

```powershell
npm run build
```

Preview the production build locally:

```powershell
npm run preview
```

### Deploy to GitHub Pages

This project includes `gh-pages` and a `deploy` script that publishes the `dist` folder to gh-pages.

```powershell
npm run deploy
```

Ensure the `homepage` field is set in `package.json` (if required) and GitHub Pages is enabled for the repository.

## Project structure (important files)

- `index.html` — app HTML and SEO meta tags
- `src/main.jsx` — app entry
- `src/App.jsx` — top-level app & routes
- `src/components/` — page / UI components
- `src/hooks/` — custom hooks
- `src/assets/` — images and static assets
- `.gitignore` — updated to ignore common secrets and build artifacts

## Notes & security

- This repo is marked `private` in `package.json` and includes `.gitignore` updates to avoid accidentally committing secrets (env files, private keys). If you add any credentials, place them in a local `.env` file and **never** commit it.
- If you discover a secret already committed to git history, consult the `git` history-cleaning tools (BFG or `git filter-repo`). This will require force-pushing and coordination with other contributors.

## Suggestions

- Add a `.env.example` file listing environment variables (without values) to document what the app expects.
- Consider adding a pre-commit hook (husky / lint-staged) to catch formatting and accidental secrets.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
