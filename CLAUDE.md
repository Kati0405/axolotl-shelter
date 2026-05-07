# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start development server at localhost:3000
npm run build    # production build
npm run lint     # run ESLint
```

No test suite is configured yet.

## Environment Variables

Create a `.env.local` file with:

```
DB_URI=                  # MongoDB connection string
GOOGLE_CLIENT_ID=        # Google OAuth client ID
GOOGLE_CLIENT_SECRET=    # Google OAuth client secret
NEXTAUTH_SECRET=         # NextAuth secret
NEXTAUTH_URL=            # e.g. http://localhost:3000
ADMIN_EMAILS=            # comma-separated list of admin email addresses
```

## Architecture

**Next.js 16 App Router** with the following route groups:
- `src/app/(public)/` — public-facing pages (home, axolotl detail `/axolotl/[id]`, profile)
- `src/app/(admin)/admin/` — admin pages (dashboard, axolotls CRUD, requests); separate `layout.tsx` wraps these
- `src/app/login/` — Google OAuth login page
- `src/app/api/` — API routes: `/api/axolotls`, `/api/auth/[...nextauth]`, `/api/health`

**Data layer:**
- `src/lib/db.js` — singleton MongoDB client via the native driver; exports `getCollection(name)` targeting the `axolotlDB` database. Used by API routes and auth callbacks directly.
- `src/models/Axolotl.ts` — Mongoose schema (also used for type/enum references). Enums: `AxolotlColor`, `AxolotlStatus`.

**Auth (NextAuth v4):**
- Google OAuth only; JWT session strategy.
- On sign-in, the user's role is resolved by `src/lib/admin.ts` via the `ADMIN_EMAILS` env var, then stored in MongoDB `users` collection and embedded in the JWT.
- Role (`'admin'` | `'user'`) is available on the session object as `session.user.role`.

**Providers (`src/app/providers.tsx`):**
Wraps the app with `SessionProvider` → `FavoritesProvider` → MUI `ThemeProvider` + `CssBaseline`.

**Theme (`src/theme/mui-theme.ts`):**
Central MUI theme. Import `Colors` for palette values or `theme` / `overrides` for MUI configuration. Primary pink: `#CC7178`, secondary teal: `#BAD1CD`.

**Context:**
- `src/context/FavoritesContext.tsx` — in-memory favorites list (not persisted). Use `useFavorites()` hook; must be inside `FavoritesProvider`.

**Component conventions:**
- Layout components (Header, Footer) live in `src/components/layout/`.
- Feature/page components live in `src/components/<feature>/`.
- Mix of `.jsx` and `.tsx` files — prefer `.tsx` for new components.
- MUI `sx` prop is used for all component-level styling; avoid separate CSS modules except for global styles in `src/app/globals.css`.
