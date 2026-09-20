# NOTES.md — Project Memory

> Rule: Check this file at start of every chat. After every finished step, update it yourself so a future chat can resume seamlessly.

## Who I Am
- Name: _unknown — ask_
- Role: owner of `vee_coffe`
- Location / timezone: _unknown_
- Contact / preferences: _unknown_

## Project Info
- Folder: `/Users/admin/Code/vee_coffe`
- Name: `vee_coffe` (package.json v0.1.0, private)
- Stack: Next.js 16.3.5 + React 19.2.8 + Tailwind CSS v4 (`@tailwindcss/postcss`) + TypeScript 5
- Repo: git, branch `main`, single commit `a4c933a Initial commit from Create Next App` (clean status as of 2026-09-20)
- Scripts: `dev` / `build` / `start` / `lint`
- Structure: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `public/*.svg`, `next.config.ts` (empty defaults)
- State: Fresh `create-next-app` scaffold, unmodified. Default Geist font, default landing page still in place.

## Visual Identity and Constraints
- Current: default Next.js template (zinc/black/white, Geist sans/mono, light/dark via `prefers-color-scheme`). No custom brand yet.
- Constraints:
  - This is NOT standard Next.js — breaking changes possible. Before writing any code, read relevant guide in `node_modules/next/dist/docs/` and heed deprecation notices.
  - Do NOT remove the `nextjs-agent-rules` block (managed by `next dev`, see `node_modules/next/dist/server/lib/generate-agent-files.js`).
  - `app/layout.tsx` uses new `LayoutProps<"/">` typing — preserve it.
- Brand decisions for vee_coffe (coffee shop?): _pending — colors, fonts, logo needed_

## What Is Done
- [2026-09-20] Initialized NOTES.md (did not exist). Recorded baseline scaffold state.

## What Is Pending
- [ ] Learn user identity + project goal (what is vee_coffe supposed to be?)
- [ ] Define visual identity (colors, typography, logo/assets)
- [ ] Replace default landing page (`app/page.tsx`)
- [ ] Update metadata in `app/layout.tsx` (title/description)
- [ ] Decide pages/routes, data needs, deployment target

## Workflow Rules
1. At session start: read NOTES.md automatically, summarize where we left off, continue from there.
2. After every finished step: update NOTES.md yourself (Done/Pending/log).
3. Prefer editing existing files over creating new ones. No new docs unless asked.
4. Before Next.js code: check `node_modules/next/dist/docs/`.
5. Verify by running (`npm run lint` / `build` / `dev`) when code changes.
6. Git: only commit/PR when explicitly requested.

## Session Log
- 2026-09-20: No NOTES.md found → created this file. Baseline: fresh template, clean git tree. Awaiting user goal/brand brief.
