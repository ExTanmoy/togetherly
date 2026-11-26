<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# togetherly

Single Next.js 16 App Router app (React 19), npm, no monorepo and no test suite. Node 22+ is required by the `cn` dependency. The UI depends on a separate Express/Mongo backend on `:5000`; no backend code is in this repo.

## Commands

- `npm run dev` — dev server at `:3000`.
- `npm run build` — production build; regenerates route types and typechecks.
- `npm run lint` — flat-config `eslint` (not `next lint`). One file: `npx eslint src/app/page.tsx`.
- Typecheck only: `npx next typegen && npx tsc --noEmit`. `LayoutProps<'/'>` / `PageProps<'/route'>` are generated globals in `.next/types`; never hand-write them.
- No test runner is installed; don't add `npm test`, Vitest, or Jest unprompted.

## Setup

- `.env` (gitignored) needs `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`. `EVENTS_API_URL` is optional and defaults to `http://localhost:5000`.
- The `:5000` backend must be running for `/`, `/events`, `/events/[id]`, `/events/manage`, and `/events/joined` to render; they fetch it server-side.

## Routes, auth, and current state

- Pages: `/`, `/events`, `/events/[id]`, `/events/create`, `/events/manage`, `/events/joined`, `/login`, `/signup`, plus `/api/auth/[...all]`.
- `src/proxy.ts` is Next 16's replacement for `middleware.ts`; it redirects unauthenticated users to `/login` for `/events/create`, `/events/manage`, and `/events/joined`. Add protected routes to its `matcher`.
- better-auth + MongoDB (`togetherly` database): server config `src/lib/auth.ts`, server helper `getServerSession()` in `src/lib/auth.server.ts`, client `authClient` in `src/lib/auth.client.ts` (`useSession`, `signIn.email`, `signUp.email`).
- `/events/manage` filters all events down to the session user's email; `/events/create` takes `organizerEmail` from the session and doesn't let users edit it.
- "Login/SignUp with Google" buttons are inert; no OAuth provider is configured.
- Auth pages call `redirect('/')` inside client event handlers. This version's docs say `redirect` doesn't work there — use `useRouter().push()` if touching that flow.

## External API (localhost:5000)

- Server reads live in `src/lib/data.tsx`: `getEvents()` calls `GET /events`; `getEventById()` calls `GET /event/:id` with `cache: "no-store"`.
- `getEvents()` throws on a failed request; `getEventById()` never throws and returns `{ status: "success" | "not-found" | "error" }`. Render per-status UI instead of try/catch for the latter.
- Event mutations and joined-event calls hardcode `http://localhost:5000` instead of using `EVENTS_API_URL`: `POST /create`, `PATCH|DELETE /event/:id`, `GET /joined/:email`, `GET /joined/check?eventId=&email=`, `POST /joined`, `DELETE /joined/:id`.

## Data fetching and caching

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, `reactCompiler`, and the `@tailwindcss/turbopack` loader for `*.css`.
- `getEvents()` is `"use cache"` + `cacheLife("seconds")` + `cacheTag("events")`. After creating/updating/deleting an event, call `revalidateEventsCache` (`src/components/events/actions/revalidateEventsCache.ts`); it uses this version's two-arg `revalidateTag("events", "max")`.
- Under Cache Components, anything reading `headers()`, session, or uncached data must sit inside `<Suspense>` or prerender fails. `/events`, `/events/[id]`, `/events/manage`, and `/events/joined` show the pattern; `/events/[id]` also calls `await connection()` before the `no-store` fetch.
- React Compiler is on: don't add `useMemo`/`useCallback` for performance; keep render pure.

## Structure and conventions

- `@/*` → `src/*` (tsconfig + `components.json` aliases).
- Home sections in `src/components/home/*`; event UI in `src/components/events/*`; shadcn UI in `src/components/ui`; server helpers in `src/lib`.
- Types in `src/types/index.ts` (`TEventCategory`, `IEventCard`, `IEventDetails`, `EventFetchResult`); static content in `src/data/*.json`.
- shadcn uses `base-nova` on Base UI (`@base-ui/react`), not Radix. Add with `npx shadcn add <name>`, read usage with `npx shadcn docs <name>`; don't install Radix primitives.
- `cn` comes from the `cn` npm package; `src/lib/utils.ts` re-exports it for app code, while generated UI files import `cn` from `"cn"` directly. Don't add clsx/tailwind-merge.
- Tailwind v4 is compiled by the Turbopack loader `@tailwindcss/turbopack` in `next.config.ts`. No `postcss.config.*` or `tailwind.config.*`; theme tokens belong in `src/app/globals.css` (`@theme inline` + CSS vars). Turbopack is the only bundler.

## Design system

- Prefer the custom `brand` palette in `src/app/globals.css` (`text-brand`, `bg-brand-soft`, `bg-brand-soft-2`, `text-brand-accent`, …) over new green values.
- Theme is custom, not `next-themes`: `layout.tsx` inlines a script reading `localStorage["togetherly-theme"]`; `ThemeToggle` toggles `.dark` on `<html>` and writes the same key. There is no `ThemeProvider`. `ui/sonner.tsx` calls `next-themes`' `useTheme`, so sonner falls back to `"system"` and doesn't follow the toggle.
- Toasts: use `showSuccessToast` / `showErrorToast` from `src/components/custom-toast.tsx`. `<Toaster />` is mounted once in the root layout; don't add another.
- Local assets are SVGs in `public/images`, referenced as `/images/...`; `next.config.ts` allows any HTTPS host in `images.remotePatterns`.
- Fonts: Inter defines `--font-sans` (used by `font-sans`); Josefin Sans is applied via `josefinSans.className` on `<html>`.

## AGENTS.md

- Only the `nextjs-agent-rules` block is managed by `next dev`; add project notes outside the markers.
