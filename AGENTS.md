# AGENTS.md

## Cursor Cloud specific instructions

This repo is the **AI Social Media Content Agent** ("Lumen") — a Next.js 15 (App Router) +
React 19 + TypeScript + Tailwind app. Standard commands live in `package.json`.

- **Dependencies** are installed automatically on VM startup (`npm install`). No extra setup is needed.
- **Run (dev):** `npm run dev` (Next.js dev server) on port `3000`.
- **Build:** `npm run build`. This is the reliable validation gate — it compiles, type-checks, and
  validates the App Router pages.
- **Lint gotcha:** `npm run lint` (`next lint`) is **interactive** because no ESLint config is
  committed — it prompts to pick a config and will hang in a non-interactive/CI shell. Do not rely
  on it for automated validation; use `npm run build` to catch type/build errors instead. (`next lint`
  is also deprecated in Next.js 16.)
- **Tests:** there are no automated tests; verify changes manually via the dev server (Workspace /
  Brand / Strategy screens in the sidebar).
