<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# togetherly

Single Next.js App Router app (no monorepo, no test suite). Uses npm (`package-lock.json`); Node 22+ is required by the `cn` package.

## Commands

- `npm run dev` — dev server on :3000.
- `npm run build` — production build; also generates route types and runs TypeScript.
- `npm run lint` — plain `eslint` (flat config). There is no `next lint` in Next 16. Lint one file with `npx eslint src/app/page.tsx`.
- Typecheck without a build: `npx next typegen && npx tsc --noEmit`. The `LayoutProps<'/'>` / `PageProps<'/route'>` helper types are globals generated into `.next/types`, so `tsc` alone is unreliable on a clean tree — never replace them with hand-written prop types.
- No test runner is installed; don't assume `npm test` or add Vitest/Jest config unprompted.

## Structure

- App Router only: entry points are `src/app/layout.tsx` and `src/app/page.tsx`.
- `@/*` maps to `src/*` (tsconfig + `components.json` aliases).
- shadcn components live in `src/components/ui`, helpers in `src/lib/utils.ts`.

## Stack quirks (verify against the bundled docs before coding)

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. Cache Components means fetched/`cookies()`/`headers()` data outside `<Suspense>` breaks prerendering and fails `next build`; fix with `<Suspense>`, `"use cache"` + `cacheLife`, or `export const instant = false`. Node runtime only — remove any `runtime` export.
- React Compiler is on: don't add `useMemo`/`useCallback` for performance, and keep render pure.
- Tailwind v4 is compiled by the Turbopack loader `@tailwindcss/turbopack` declared in `next.config.ts`. There is no `postcss.config.*` or `tailwind.config.*`; theme tokens and imports belong in `src/app/globals.css` (`@theme inline` + CSS vars). Turbopack is the only bundler here.
- shadcn uses the `base-nova` style on Base UI (`@base-ui/react`), not Radix. Add components with `npx shadcn add <name>` and read current usage with `npx shadcn docs <name>`; don't install Radix primitives.
- `cn` comes from the `cn` npm package (clsx + tailwind-merge replacement), re-exported by `src/lib/utils.ts`; generated UI files import it from `"cn"` directly. Don't add clsx/tailwind-merge.
- Fonts are loaded in `src/app/layout.tsx`: Inter defines `--font-sans`, Josefin Sans is applied via `className`. Tailwind's `font-sans` resolves to that variable.

## AGENTS.md

- Only the `nextjs-agent-rules` block is managed by `next dev`; add project notes outside the markers.
