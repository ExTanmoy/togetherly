<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# togetherly

Single Next.js 16 App Router app (React 19), no monorepo, no test suite. npm; Node 22+ is required by `cn`. The UI depends on a separate Express/Mongo backend on `:5000` — no backend code lives in this repo.

## Commands

- `npm run dev` — dev server at :3000.
- `npm run build` — production build; regenerates route types and typechecks.
- `npm run lint` — plain `eslint` (flat config), no `next lint`. Lint one file: `npx eslint src/app/page.tsx`.
- Typecheck only: `npx next typegen && npx tsc --noEmit`. `LayoutProps<'/'>` / `PageProps<'/route'>` are globals generated into `.next/types`; never hand-write those prop types.
- No test runner installed — don't add `npm test`, Vitest, or Jest unprompted.

## Setup

- `.env` (gitignored) needs `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`; `EVENTS_API_URL` is optional (defaults to `http://localhost:5000`).
- The :5000 backend must run for `/`, `/events`, `/events/manage`, `/events/[id]`, and `/events/joined` to render; they fetch it server-side.

## Routes and current state

- Implemented: `/`, `/events`, `/events/[id]`, `/events/create`, `/events/manage`, `/events/joined`, `/login`, `/signup`, `/api/auth/[...all]`.
- `/events/manage` currently lists every event; filtering by the logged-in organizer's email is still a TODO in `src/app/events/manage/page.tsx`.
- Navbar account menu links "Create Event" to `/create` (no such route); the real page is `/events/create`.
- The create form hardcodes `organizerEmail` to `organizer@togetherly.com`.

## External API (localhost:5000)

- Server reads in `src/lib/data.tsx`: `GET /events`, `GET /event/:id` (`no-store`).
- Mutations/joins hardcode `http://localhost:5000` in components: `POST /create`, `PATCH|DELETE /event/:id`, `GET /joined/:email`, `GET /joined/check?eventId=&email=`, `POST /joined`, `DELETE /joined/:id`.
- `getEventById` never throws — it returns `{ status: "success" | "not-found" | "error" }`; render per-status UI instead of try/catch.

## Auth

- better-auth + MongoDB: server config `src/lib/auth.ts`, client `src/lib/auth.client.ts` (`authClient`), route handler `src/app/api/auth/[...all]/route.ts`.
- Server components: `auth.api.getSession({ headers: await headers() })` (see `src/app/events/joined/page.tsx`). Client: `authClient.useSession()`, `signIn.email`, `signUp.email`.
- Not every page is protected; pages check the session themselves and render empty states.

## Data fetching and caching

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`.
- `getEvents()` is `"use cache"` + `cacheLife("minutes")` + `cacheTag("events")`; `getEventById()` is `cache: "no-store"`.
- After creating/updating/deleting an event, call `revalidateEventsCache` (`src/components/events/actions/revalidateEventsCache.ts`) or `/events` stays stale. In this Next version `revalidateTag` takes two args: `revalidateTag("events", "max")`.
- Anything reading `headers()`, session, or uncached data must sit inside `<Suspense>`, otherwise prerender fails under Cache Components. Keep the existing pattern on `/events`, `/events/[id]`, and `/events/joined`.
- React Compiler is on: don't add `useMemo`/`useCallback` for performance; keep render pure.

## Structure and conventions

- `@/*` → `src/*` (tsconfig + `components.json` aliases).
- Home sections in `src/components/home/*`; event UI in `src/components/events/*`; shadcn UI in `src/components/ui`; helpers in `src/lib`.
- Types in `src/types/index.ts` (`TEventCategory`, `IEventCard`, `IEventDetails`); static content in `src/data/*.json`.
- shadcn uses `base-nova` on Base UI (`@base-ui/react`), not Radix. Add with `npx shadcn add <name>`, read usage with `npx shadcn docs <name>`; don't install Radix primitives.
- `cn` comes from the `cn` npm package, re-exported by `src/lib/utils.ts`; generated UI files import `cn` from `"cn"` directly. Don't add clsx/tailwind-merge.
- Tailwind v4 is compiled by the Turbopack loader `@tailwindcss/turbopack` in `next.config.ts`. No `postcss.config.*` or `tailwind.config.*`; theme tokens belong in `src/app/globals.css` (`@theme inline` + CSS vars). Turbopack is the only bundler.

## Design system

- Prefer the custom `brand` palette in `src/app/globals.css` (`text-brand`, `bg-brand-soft`, `bg-brand-soft-2`, `text-brand-accent`, …) over new green values.
- Theme is custom, not `next-themes`: `layout.tsx` inlines a script reading `localStorage["togetherly-theme"]`; `ThemeToggle` toggles `.dark` on `<html>` and writes the same key. There is no `ThemeProvider`. `ui/sonner.tsx` calls `next-themes`' `useTheme`, so sonner falls back to `"system"` and doesn't follow the toggle.
- Toasts: use `showSuccessToast` / `showErrorToast` from `src/components/custom-toast.tsx`. `<Toaster />` is mounted once in the root layout; don't add another.
- Local assets are SVGs in `public/images`, referenced as `/images/...`; `next.config.ts` allows any HTTPS host in `images.remotePatterns`.
- Fonts: Inter defines `--font-sans` (used by `font-sans`); Josefin Sans is applied via `josefinSans.className` on `<html>`.

## AGENTS.md

- Only the `nextjs-agent-rules` block is managed by `next dev`; add project notes outside the markers.
