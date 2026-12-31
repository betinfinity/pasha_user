# babu88-user: agent guide and project tracker

Shared by every person and AI agent working on this repo. Read it before starting; update the **Tracker** before finishing.

## Current state

React single-page app for players: home, games, matches (Sportsbook in the menu), promotions, Betting Pass, referral, VIP, affiliate, rewards, daily wheel, lottery, information pages, login, register, and account pages (deposit, withdrawal, voucher, history, profile, bank details, password, inbox). It began as an `admin-template` starter (still the `package.json` name); the template's dashboard pages were removed on 2026-12-27 and can be recovered from commit `941d6b1`. There is no real backend: auth is mocked, matches, games, wallet, payment options and lottery are sample data, deposit and withdrawal forms send nothing, and coins are kept in `localStorage`. `README.md` is the original template's marketing text and describes things that don't exist here (`src/tests`, working tests and commit hooks). Where it disagrees with this file or the code, don't trust it.

**Stack:** React 18, TypeScript (strict), Vite 5, Tailwind 3 with a site theme (plus a CSS file for a few complex components), Redux Toolkit 1.9 / RTK Query, React Router 6, React Hook Form + Zod, i18next.

## Commands

Uses npm (`package-lock.json`). Copy `.env.example` to `.env` first.

| Command                | Purpose                      | Status on 2026-12-31                                                     |
| ---------------------- | ---------------------------- | ------------------------------------------------------------------------ |
| `npm run dev`          | Dev server on port 3000      | Not checked                                                              |
| `npm run typecheck`    | `tsc --noEmit`               | Passes                                                                   |
| `npm run build`        | Typecheck + build to `dist/` | Both steps pass; main JS chunk 573 kB, over Vite's 500 kB warning (T-11) |
| `npm run lint`         | ESLint                       | **Broken** (T-02)                                                        |
| `npm run lint:css`     | Stylelint                    | **Broken**, no config (T-05)                                             |
| `npm test`             | Jest                         | **Fails**, no tests or Jest config (T-03)                                |
| `npm run format:check` | Prettier                     | **Fails** on the older template files (T-04)                             |
| `npm run quality`      | Combined check               | **Fails** on formatting; also silently skips ESLint                      |

Until T-02 and T-03 are done, the minimum check for a change is `npm run typecheck`, `npm run build`, and trying it in the browser.

## Where things are

| Path                             | Contents                                                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `src/main.tsx`                   | Entry point and providers                                                                                             |
| `src/App.tsx`                    | All routes                                                                                                            |
| `src/layouts/`                   | `SiteLayout`: header, footer and mobile menu around every page                                                        |
| `src/features/<name>/`           | All code belonging to one feature (see below)                                                                         |
| `src/pages/`                     | App-level pages only, such as `NotFoundPage`                                                                          |
| `src/components/site/`           | Reusable UI components; `index.ts` lists the ones for pages                                                           |
| `src/components/common/`         | `ErrorBoundary` and `Toaster`                                                                                         |
| `src/store/`                     | Store setup and the base RTK Query `api/apiSlice.ts`                                                                  |
| `src/hooks/redux.ts`             | Typed hooks: `useAppDispatch`, `useAppSelector`, `useAuth`, `useCurrentUser`                                          |
| `src/hooks/` (others)            | `usePlayer` (coins), `useMoney` (৳ amounts), `useNumber`, `useInbox`, `useReferral`                                   |
| `src/constants/wallet.ts`        | Currencies (BDT, INR) and SAMPLE balances. Other samples: `data/` in the `account`, `referral` and `lottery` features |
| `src/constants/footer.ts`        | Names and logos in the footer                                                                                         |
| `src/types/index.ts`             | Shared types, including `ApiResponse<T>`                                                                              |
| `src/styles/globals.css`         | Theme: every colour (light and dark), radius, font and spacing. Rebrand here                                          |
| `src/constants/games.ts`         | Game list and categories: drives the menu, hover popups and game pages                                                |
| `src/constants/providerGames.ts` | The 236 provider games: category, name and label. The picture file is named after the game                            |
| `src/constants/images.ts`        | Path of every image; the files are in `public/images`                                                                 |
| `docs/IMAGE_SLOTS.md`            | Which image goes where, sizes and cropping; `image-slots.csv` lists every slot                                        |
| `tailwind.config.js`             | Turns the theme colours into Tailwind classes                                                                         |
| `src/theme/ThemeProvider.tsx`    | Light/dark switch                                                                                                     |
| `src/locales/site/`              | `en.json`, `hi.json`, `bn.json` (the `site` namespace)                                                                |

### Feature folders

Work is organised by feature. Current features: `home` (also games and matches), `auth`, `promotions`, `pass`, `referral`, `vip`, `affiliate`, `rewards` (also the wheel), `lottery`, `info`, `account`.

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

**Adding a feature:** create the folder and `index.ts`, add its routes in `src/App.tsx`, any menu link in `src/components/site/navLinks.ts` (header, drawer and footer all use it; `panel` adds the hover popup, and the footer icon is set in `Footer.tsx`), any slice in `src/store/index.ts`, and a row in the Tracker.

## How it works

- **Auth:** login/register pages call `authApi`, which calls `mockAuth.ts` (demo accounts are there); all of this is in `src/features/auth`, then dispatch `login`. `authSlice` saves the user and tokens to `localStorage`. Players log in with a username (`testplayer1` / `user123`, or `admin` / `admin123`); the mock also accepts an email. The currency chosen at registration sets the symbol `useMoney()` writes.
- **After-login view:** the switch at the bottom left (`PreviewSwitch` in `auth`) signs a demo player in or out without the form. It shows only when `VITE_DEV_MOCK_API=true`. Remove it with `mockAuth.ts` (T-07).
- **Account frame:** `AccountLayout` puts the tabs and player summary around the account pages. Tab links are in `AccountTabs.tsx`. Referral, VIP, wheel and rewards are public, so they sit in `MemberFrame`, which adds the frame only for signed-in players. Pages bring their own cards; `AccountPanel` is a titled one, `PaymentLayout` adds the Important Notice. Side columns use `md:grid-cols-sidebar` and `xl:grid-cols-notice` (a sixth of the page, set in `tailwind.config.js`), so don't fix them in rem.
- **Access:** pages that need login go inside the `ProtectedRoute` group in `App.tsx` (the account pages are there). It is a UI check, so a real backend must enforce permissions itself.
- **Coins:** `usePlayer()` gives the balance, history and claims; change them only with `record({ key, amount, claim })`. A `claim` name can be used once, e.g. `wheel:2026-12-27`. Levels are in `src/constants/levels.ts`. Everything is in this browser and can be edited by the player, so the server must take over prizes, vouchers and balances.
- **API:** RTK Query (`src/store/api/apiSlice.ts`). It reads `VITE_API_BASE_URL`, falling back to `/api`.

## Conventions

- Import with the `@/` alias. Components and pages use named exports.
- Add endpoints with `apiSlice.injectEndpoints`, following `src/features/auth/api/authApi.ts`, in the feature's own `api/` folder.
- Reuse components before adding one: `import { Button, Card, Input } from '@/components/site'`. `src/components/site/index.ts` lists them all.
- Style with the theme's Tailwind classes, so light and dark both work: `bg-brand` (yellow), `bg-accent` (blue), `bg-surface`, `bg-page`, `bg-board` (charcoal), `text-ink`, `text-ink-soft`, `border-line`, `rounded-control`, `rounded-panel`. Avoid fixed colours such as `bg-yellow-400`. In a CSS file write `rgb(var(--brand))`.
- Wrap page content in `wrap` (width) and `section` (vertical space).
- Images: put the file in `public/images`, add it to `src/constants/images.ts`, and use `IMAGES.x` (provider games only need a line in `providerGames.ts`). Use `PictureLink` for a banner with text drawn on it. Never write an image path in a component. `VITE_IMAGEKIT_URL` sets where they load from (`/images`, or an ImageKit address). The favicon is the one exception.
- An offer is one entry in `src/features/promotions/data/promotions.ts` plus its `title` and `text` under `promotions.items`. An open `Modal` covers toasts, so close it before showing one.
- List games with `GameGrid` / `GameCard` (`shape="square"` on game pages). A whole game page is `GameBrowser`: banner, pill buttons, sort, search, cards, page numbers. A new category is one entry in `src/constants/games.ts`, its text (`nav` and `browse` in the locale files) and an icon in `Footer.tsx`.
- Account building blocks: `ChoiceGroup` (radio tiles for payment logos, channels, amounts), `DataTable`, `DateSearch` with `inRange`, `CopyField`, `Tabs` (`look="plain"`), and `help` on `Input` / `Select`. A new history type is one entry in `src/features/account/data/history.ts`, its rows in `HistoryPage`, and text.
- Write money with `useMoney()` and coins with `useNumber()`.
- Validate forms with Zod through `zodResolver`.
- Use `useTranslation('site')` and add every new key to `en.json`, `hi.json` and `bn.json`.
- Commit messages follow Conventional Commits (`feat: ...`, `fix: ...`). Nothing enforces this yet.
- Never commit `.env`. Every `VITE_*` value ships to the browser, so never put secrets in one. Add new variables to `.env.example` and `src/vite-env.d.ts`.

## Gotchas

- `globals.css` must stay the first import in `src/main.tsx`; otherwise Tailwind's reset overrides the public site's component styles.
- `VITE_DEV_MOCK_API` only shows or hides the After-login view switch; auth is always mocked. `VITE_AUTH_*_STORAGE_KEY` has no effect (keys are hardcoded in `authSlice`).

## Tracker

**Workflow**

1. Pick a `Todo` task, or add one with the next free ID. Set it to `In progress` with your name in Owner.
2. Don't take a task someone else has in progress.
3. When finished and checked, set it to `Done` and add a line to the work log. If stuck, set `Blocked` and say why in Notes.
4. Update the sections above if your change makes them wrong.

Status values: `Todo`, `In progress`, `Blocked`, `Done`. No priorities have been set by the project owner yet.

| ID   | Task                                                                         | Status      | Owner  | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---- | ---------------------------------------------------------------------------- | ----------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T-01 | Fix logout                                                                   | Done        | Claude | `DashboardLayout`, which had the bug, was removed. Site logout clears the session                                                                                                                                                                                                                                                                                                                                                                                                              |
| T-02 | Fix ESLint config                                                            | Todo        |        | `.eslintrc.cjs` extends `@typescript-eslint/recommended`; it needs the `plugin:` prefix. Expect new errors once it runs. `scripts/quality-check.cjs` also fails to find the config                                                                                                                                                                                                                                                                                                             |
| T-03 | Set up Jest and first tests                                                  | Todo        |        | Packages installed; needs config (ts-jest, jsdom, `@/` alias)                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| T-04 | Resolve Prettier failures                                                    | Todo        |        | Prettier requires LF, but files are CRLF where Git's `autocrlf` is on. Consider a `.gitattributes`. Do it as a separate commit                                                                                                                                                                                                                                                                                                                                                                 |
| T-05 | Add Stylelint, commitlint and pre-commit config                              | Todo        |        | Packages installed, but no config or hooks exist                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| T-06 | Fix dead sidebar links                                                       | Done        | Claude | Sidebar removed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| T-07 | Connect real auth API                                                        | Todo        |        | Needs API docs and base URL. Replace `mockAuth` in `authApi.ts` and remove `PreviewSwitch`                                                                                                                                                                                                                                                                                                                                                                                                     |
| T-08 | Replace sample matches and games                                             | Todo        |        | Depends on the backend API. In `src/features/home/data` and `src/constants/providerGames.ts`. Provider games show but can't be played                                                                                                                                                                                                                                                                                                                                                          |
| T-09 | Build onboarding page                                                        | Done        | Claude | Dropped: placeholder removed with the template                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| T-10 | Remove unused code                                                           | Done        | Claude | Template pages, their components, hooks, slices and 16 packages                                                                                                                                                                                                                                                                                                                                                                                                                                |
| T-11 | Split the JS bundle                                                          | In progress |        | New pages load on demand. The main chunk still holds login, register and all three languages                                                                                                                                                                                                                                                                                                                                                                                                   |
| T-12 | Port home, login and register from `betinfinity-user`                        | Done        | Claude | Home data is sample data in `src/features/home/data`. Hindi and Bengali text needs a native speaker's check                                                                                                                                                                                                                                                                                                                                                                                    |
| T-13 | Match the look of babu88n.com                                                | Done        | Claude | Colours, layout and shapes only. Our own name, logo, art and text                                                                                                                                                                                                                                                                                                                                                                                                                              |
| T-14 | Add the reference's other register fields                                    | Done        | Claude | Username (replaces email), confirm password, currency, mobile number, verification code, referral code. The code is made in the browser, so it stops nobody: the server must check it (T-07)                                                                                                                                                                                                                                                                                                   |
| T-15 | Connect coins, promotions, wheel, lottery, vouchers and referrals to the API | Todo        |        | All local or sample now. Referral codes, tiers and the ৳500 bonus are samples and `?ref=` fills in the register form but is not checked. Lottery results are examples, tickets are never drawn, and the names in the moving ticket strip are invented: show real ones or remove it before launch                                                                                                                                                                                               |
| T-16 | Replace placeholders before launch                                           | Todo        |        | `SUPPORT_EMAIL` in `src/constants/site.ts`, draft terms and lottery rules, sample prices, bonuses and payment options. The notice promises 24/7 live chat, which doesn't exist. Footer: add the Facebook and YouTube addresses to `src/constants/footer.ts`, and confirm permission for the GamCare, team and payment logos                                                                                                                                                                    |
| T-17 | Deposit, withdrawal, bank details, password change and reset                 | In progress |        | Screens for deposit, withdrawal and password are built but send nothing and say so. Left: bank details design, OTP and second phone number, password reset, then a backend and payment provider. Needs the owner's decision on real money: the footer, FAQ and terms still say coins can't be bought or withdrawn                                                                                                                                                                              |
| T-18 | Match the full babu88n.com home page, hover popup and footer                 | Done        | Claude | Own art and text. Babu88 images added later, see T-19                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| T-19 | Settle Babu88 image rights and branding before launch                        | Todo        |        | Images were added on the owner's word that this is an internal Babu88 project. Needs written permission, including players, ambassador and game providers. The banners say Babu88 and offer deposits and rupee bonuses, but the site says coins have no cash value and has no deposits. Our own drawings (coins, ticket, VIP badges) still show the old infinity mark. The payment logos, referral banner and coin were cut from the owner's screenshots on 2026-12-31: get the original files |
| T-20 | Build the after-login pages from the owner's screenshots                     | Done        | Claude | Referral, lottery, profile, deposit, withdrawal, history, voucher, password, inbox, header and menu.                                                                                                                                                                                                                                                                                                                                                                                           |
| T-21 | Match the Rewards page to its screenshot                                     | Todo        |        | It has the account frame but still our own items and layout. Needs product pictures, the item list, and what Check-In does                                                                                                                                                                                                                                                                                                                                                                     |
| T-22 | Finish the Promotion page                                                    | In progress | Claude | Page and tabs match the screenshot. Left: the More Details design (its screenshot was a copy of the page, so the modal is our own), each offer's real terms and tabs, and banners for the 11 offers that use stand-in pictures                                                                                                                                                                                                                                                                 |
| T-23 | Betting Pass page and account frame at large screen sizes                    | In progress | Claude | Built. Left: the text says deposits raise the level, but levels still follow coins (T-15); its art was cut from a screenshot, so get the originals                                                                                                                                                                                                                                                                                                                                             |

### Open questions for the project owner

- What should this app do, and which features come first?
- Where are the backend API docs?

### Decisions

Record choices that others should not undo without discussion.

| Date       | Decision                                      | Why                                                             |
| ---------- | --------------------------------------------- | --------------------------------------------------------------- |
| 2026-12-27 | Organise code by feature in `src/features`    | Requested by the project owner; work is done feature by feature |
| 2026-12-31 | Only three languages: English, Hindi, Bengali | Requested by the project owner                                  |

### Work log

Newest first, one line each.

| Date       | Who    | What                                                                                                                                                                                                                                     |
| ---------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-31 | Claude | Team logos beside the header logo, changing every 2.5 seconds (`TeamLogos`, from `sponsorships` in `constants/footer.ts`)                                                                                                                |
| 2026-12-31 | Claude | Login and register pages matched to the reference (T-14); footer got the ambassador, team, payment and social images                                                                                                                     |
| 2026-12-31 | Claude | Language dropdown replaced by a flag button and dialog: English, Hindi, Bengali                                                                                                                                                          |
| 2026-12-31 | Claude | Betting Pass page matched to the screenshot; page width and side columns now grow with the screen (T-23)                                                                                                                                 |
| 2026-12-31 | Claude | Promotion page rebuilt from the owner's screenshot: 10 tabs, 24 offers, More Details modal (T-22)                                                                                                                                        |
| 2026-12-31 | Claude | After-login pages with a shared account frame (T-20), After-login view switch, new header for signed-in players, Hot icon and menu names as on the reference                                                                             |
| 2026-12-29 | Claude | Login and register rebuilt to the babu88n.com layout, with username, currency, mobile, verification and referral code. Footer gained ambassadors, sponsorships, payment methods and social links; login and register hide its page links |
| 2026-12-28 | Claude | Renamed the site from BetInfinity to Babu88 at the owner's request: logo, favicon, title, text and referral code prefix. Deleted 42 unused drawings                                                                                      |
| 2026-12-28 | Claude | Added the Babu88 images: 236 named games, category banners and icons, home slider, promotions, pass, referral and affiliate. Removed the 30 placeholder games                                                                            |
| 2026-12-28 | Claude | Drew 11 images: home slides, Games and Cricket banners, promotions cards. None share game art any more                                                                                                                                   |
| 2026-12-28 | Claude | Added `docs/IMAGE_SLOTS.md` and `docs/image-slots.csv`: a guide to every image slot. No app code changed                                                                                                                                 |
| 2026-12-28 | Claude | Category pages for slots, live casino, crash, cricket, table, fast and fishing. All but cricket hold 30 placeholder games with our own art (`IMAGES.sampleGames`); menu bar shows from 1280px, drawer below                              |
| 2026-12-28 | Claude | One reusable game page (`GameBrowser`) for `/games` and `/games/:category`; `ImageGrid` replaced by `GameGrid`                                                                                                                           |
| 2026-12-28 | Claude | Home page rebuilt to the reference layout; menu hover popup, new footer and floating buttons; wider page; "Call the next ball" is now only on Matches                                                                                    |
| 2026-12-27 | Claude | Added 19 pages (promotions, pass, referral, VIP, affiliate, rewards, wheel, lottery, info, account, games, matches), full header menu, phone drawer and local coins                                                                      |
| 2026-12-27 | Claude | Images moved to `public/images` and loaded through `src/constants/images.ts`, ready for ImageKit                                                                                                                                         |
| 2026-12-27 | Claude | New yellow, blue and charcoal theme in Tailwind; shared components, home, login and register restyled to match babu88n.com                                                                                                               |
| 2026-12-27 | Claude | Removed the admin template pages and everything only they used; new 404 page                                                                                                                                                             |
| 2026-12-27 | Claude | Ported home, login and register from `betinfinity-user`; `/` is now the public home page and `AuthLayout` was removed                                                                                                                    |
| 2026-12-27 | Claude | Moved pages and auth code into `src/features`; only import paths changed                                                                                                                                                                 |
| 2026-12-27 | Claude | Created this file from a review of the code; no app code changed                                                                                                                                                                         |
