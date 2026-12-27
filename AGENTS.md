# babu88-user: agent guide and project tracker

Shared by every person and AI agent working on this repo. Read it before starting; update the **Tracker** before finishing.

## Current state

React single-page app for players: home, login and register pages. It began as an `admin-template` starter (still the `package.json` name); the template's dashboard pages were removed on 2026-12-27 and can be recovered from commit `941d6b1`. There is no real backend: auth is mocked, and the matches and games on the home page are sample data. `README.md` is the original template's marketing text and describes things that don't exist here (`src/tests`, working tests and commit hooks). Where it disagrees with this file or the code, don't trust it.

**Stack:** React 18, TypeScript (strict), Vite 5, plain CSS per component for the site, Tailwind 3 for the error screen and base reset, Redux Toolkit 1.9 / RTK Query, React Router 6, React Hook Form + Zod, i18next.

## Commands

Uses npm (`package-lock.json`). Copy `.env.example` to `.env` first.

| Command                | Purpose                      | Status on 2026-12-27                                |
| ---------------------- | ---------------------------- | --------------------------------------------------- |
| `npm run dev`          | Dev server on port 3000      | Not checked                                         |
| `npm run typecheck`    | `tsc --noEmit`               | Passes                                              |
| `npm run build`        | Typecheck + build to `dist/` | Both steps pass; one 477 kB JS chunk                |
| `npm run lint`         | ESLint                       | **Broken** (T-02)                                   |
| `npm run lint:css`     | Stylelint                    | **Broken**, no config (T-05)                        |
| `npm test`             | Jest                         | **Fails**, no tests or Jest config (T-03)           |
| `npm run format:check` | Prettier                     | **Fails** on the older template files (T-04)        |
| `npm run quality`      | Combined check               | **Fails** on formatting; also silently skips ESLint |

Until T-02 and T-03 are done, the minimum check for a change is `npm run typecheck`, `npm run build`, and trying it in the browser.

## Where things are

| Path                                   | Contents                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| `src/main.tsx`                         | Entry point and providers                                                    |
| `src/App.tsx`                          | All routes                                                                   |
| `src/layouts/`                         | `SiteLayout`: header, footer and mobile menu around every page               |
| `src/features/<name>/`                 | All code belonging to one feature (see below)                                |
| `src/pages/`                           | App-level pages only, such as `NotFoundPage`                                 |
| `src/components/ui/`                   | `button` and `card`, used only by `ErrorBoundary`                            |
| `src/components/site/`                 | UI components for all pages, each with its own CSS file                      |
| `src/components/common/`               | `ErrorBoundary` and `Toaster`                                                |
| `src/store/`                           | Store setup and the base RTK Query `api/apiSlice.ts`                         |
| `src/hooks/redux.ts`                   | Typed hooks: `useAppDispatch`, `useAppSelector`, `useAuth`, `useCurrentUser` |
| `src/types/index.ts`                   | Shared types, including `ApiResponse<T>`                                     |
| `src/theme/`, `src/styles/globals.css` | Light/dark switching, Tailwind base and variables                            |
| `src/styles/site.css`                  | Colours, type and spacing, scoped to `.site`. Rebrand here                   |
| `src/locales/site/`                    | `en.json`, `hi.json`, `bn.json` (the `site` namespace)                       |

### Feature folders

Work is organised by feature. Current features: `home`, `auth`.

```
src/features/<name>/
  index.ts       Public exports; the only file other code should import
  pages/         Routed pages
  components/    Components used only by this feature
  api/           RTK Query endpoints
  store/         Redux slice
  hooks/ types.ts utils.ts
```

Create only the folders a feature needs. `auth` is the fullest example.

**Rules**

- Import another feature only through its index: `import { LoginPage } from '@/features/auth'`. Inside a feature, use relative imports.
- **Exception:** `src/store` imports slices by full path (`@/features/auth/store/authSlice`). Using the index there would load pages into the store and create circular imports.
- Code used by two or more features belongs in the shared folders (`components`, `hooks`, `utils`, `types`), which must not import from features except as above. `layouts` and `App.tsx` may import features.

**Adding a feature:** create the folder and `index.ts`, add its routes in `src/App.tsx`, any menu link in `Header` and `MobileNav`, any slice in `src/store/index.ts`, and a row in the Tracker.

## How it works

- **Auth:** login/register pages call `authApi`, which calls `mockAuth.ts` (demo accounts are there); all of this is in `src/features/auth`, then dispatch `login`. `authSlice` saves the user and tokens to `localStorage`.
- **Access:** wrap routes that need login in `ProtectedRoute`; no page uses it yet. It is a UI check, so a real backend must enforce permissions itself.
- **API:** RTK Query (`src/store/api/apiSlice.ts`). It reads `VITE_API_BASE_URL`, falling back to `/api`.

## Conventions

- Import with the `@/` alias. Components and pages use named exports.
- Add endpoints with `apiSlice.injectEndpoints`, following `src/features/auth/api/authApi.ts`, in the feature's own `api/` folder.
- Reuse `components/site` before adding a component or dependency.
- Style with the variables in `site.css` so light and dark both work. Don't use Tailwind colour classes on site pages; they follow a different palette.
- Validate forms with Zod through `zodResolver`.
- Use `useTranslation('site')` and add every new key to `en.json`, `hi.json` and `bn.json`.
- Commit messages follow Conventional Commits (`feat: ...`, `fix: ...`). Nothing enforces this yet.
- Never commit `.env`. Every `VITE_*` value ships to the browser, so never put secrets in one. Add new variables to `.env.example` and `src/vite-env.d.ts`.

## Gotchas

- `globals.css` must stay the first import in `src/main.tsx`; otherwise Tailwind's reset overrides the public site's component styles.
- These variables are declared but have no effect: `VITE_DEV_MOCK_API` (auth is always mocked) and `VITE_AUTH_*_STORAGE_KEY` (keys are hardcoded in `authSlice`).

## Tracker

**Workflow**

1. Pick a `Todo` task, or add one with the next free ID. Set it to `In progress` with your name in Owner.
2. Don't take a task someone else has in progress.
3. When finished and checked, set it to `Done` and add a line to the work log. If stuck, set `Blocked` and say why in Notes.
4. Update the sections above if your change makes them wrong.

Status values: `Todo`, `In progress`, `Blocked`, `Done`. No priorities have been set by the project owner yet.

| ID   | Task                                                  | Status | Owner  | Notes                                                                                                                                                                              |
| ---- | ----------------------------------------------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T-01 | Fix logout                                            | Done   | Claude | `DashboardLayout`, which had the bug, was removed. Site logout clears the session                                                                                                  |
| T-02 | Fix ESLint config                                     | Todo   |        | `.eslintrc.cjs` extends `@typescript-eslint/recommended`; it needs the `plugin:` prefix. Expect new errors once it runs. `scripts/quality-check.cjs` also fails to find the config |
| T-03 | Set up Jest and first tests                           | Todo   |        | Packages installed; needs config (ts-jest, jsdom, `@/` alias)                                                                                                                      |
| T-04 | Resolve Prettier failures                             | Todo   |        | Prettier requires LF, but files are CRLF where Git's `autocrlf` is on. Consider a `.gitattributes`. Do it as a separate commit                                                     |
| T-05 | Add Stylelint, commitlint and pre-commit config       | Todo   |        | Packages installed, but no config or hooks exist                                                                                                                                   |
| T-06 | Fix dead sidebar links                                | Done   | Claude | Sidebar removed                                                                                                                                                                    |
| T-07 | Connect real auth API                                 | Todo   |        | Needs API docs and base URL. Replace `mockAuth` in `authApi.ts`                                                                                                                    |
| T-08 | Replace sample matches and games                      | Todo   |        | Depends on the backend API. In `src/features/home/data`                                                                                                                            |
| T-09 | Build onboarding page                                 | Done   | Claude | Dropped: placeholder removed with the template                                                                                                                                     |
| T-10 | Remove unused code                                    | Done   | Claude | Template pages, their components, hooks, slices and 16 packages                                                                                                                    |
| T-11 | Split the JS bundle                                   | Todo   |        | Lazy-load routes in `App.tsx`                                                                                                                                                      |
| T-12 | Port home, login and register from `betinfinity-user` | Done   | Claude | Home data is sample data in `src/features/home/data`. Hindi and Bengali text needs a native speaker's check                                                                        |

### Open questions for the project owner

- What should this app do, and which features come first?
- Where are the backend API docs?
- Which languages are needed? English, Hindi and Bengali exist now.

### Decisions

Record choices that others should not undo without discussion.

| Date       | Decision                                   | Why                                                             |
| ---------- | ------------------------------------------ | --------------------------------------------------------------- |
| 2026-12-27 | Organise code by feature in `src/features` | Requested by the project owner; work is done feature by feature |

### Work log

Newest first, one line each.

| Date       | Who    | What                                                                                                                  |
| ---------- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| 2026-12-27 | Claude | Removed the admin template pages and everything only they used; new 404 page                                          |
| 2026-12-27 | Claude | Ported home, login and register from `betinfinity-user`; `/` is now the public home page and `AuthLayout` was removed |
| 2026-12-27 | Claude | Moved pages and auth code into `src/features`; only import paths changed                                              |
| 2026-12-27 | Claude | Created this file from a review of the code; no app code changed                                                      |
