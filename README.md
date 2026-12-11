# commercial-shannonware

Personal professional promotion site for Shannon Douglas Ware — [shannonware.com](https://shannonware.com).

A scroll-driven "living HUD" landing page (resume → capability sections → dispatches)
with an articles archive, a markdown-backed content editor behind Google auth, and
an aged-paper/blueprint visual theme. See `CLAUDE.md` for the full design brief and
`shannonware-content.md` for the landing-page copy source.

## Tech stack

- **Framework:** Next.js 14 (App Router), TypeScript, React 18
- **Database:** PostgreSQL via Prisma ORM
- **Auth:** NextAuth with Google OAuth (single-admin allowlist, beta)
- **Hosting:** OVH VPS, Ubuntu 24.04, served by pm2 (process name `shannonware`, port 3000)

## Local development

```
npm install
npm run dev      # start dev server
npm run build    # production build
npm run start    # run the production build
npm run lint      # eslint
```

Environment variables (see `.env.local`, gitignored): `GOOGLE_CLIENT_ID`,
`GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_EMAIL`, `DATABASE_URL`.

## Deployment

Production serves directly from this working directory's build output. Deploying is:
pull → `npm run build` → `pm2 restart shannonware`.

## Sprint history

### Sprint 1 — Initial scaffold (2026-05-18)
- Repository created; Next.js 14 app built out from the `shannonware.jsx` reference
  design (paper background, typewriter/mono type system, block-diagram component).

### Sprint 2 — Auth and standard pages (2026-05-24)
- Added Google authentication via NextAuth, gated to a single admin account.
- Added Contact, Terms of Use, and Privacy Policy pages and their content.

### Sprint 3 — Database and content editor (2026-05-25)
- Added PostgreSQL + Prisma, and the authenticated `/edit` page for writing
  Markdown articles and stories into the database.

### Sprint 4 — Scroll-driven Ledger redesign (2026-07-09)
- Rebuilt the home page around the scroll-driven "Ledger" layout (design 1a):
  grow-from-rule section reveals, typed-in text, ink panels, pinned diagrams.
- Introduced the shared `FS` type scale and migrated all font sizes onto it.

### Sprint 5 — Public post wiring and polish (2026-07-10)
- Wired published articles/stories from the database into the public home page
  and articles archive.
- Fixed the capability (`InkPanel`) text disappearing after its type-in animation
  completed.

### Sprint 6 — Hardening and housekeeping (2026-12-11)
- **Security:** moved the hardcoded admin email out of `lib/auth.ts` into the
  `ADMIN_EMAIL` environment variable, matching how the Google OAuth credentials
  are already handled.
- **Repo hygiene:** stopped tracking the generated `tsconfig.tsbuildinfo` build
  artifact; committed previously-untracked `public/design/` reference docs and
  `design_handoff_ledger_home/` wireframe hand-off.
- **Tooling:** installed ESLint (`eslint@8` + `eslint-config-next@14.2.29`, matched
  to Next 14's legacy lint CLI) so `npm run lint` runs cleanly; applied the
  non-breaking `npm audit fix` updates.
- **SEO:** added `app/robots.ts`, `app/sitemap.ts` (sitemap includes published
  articles from the database), and a `metadataBase` in `app/layout.tsx`.
- **Branding:** added an SVG browser-tab icon (`app/icon.svg`) — a blueprint-blue/
  amber "SW" nameplate mark — and reused it as a graphical logo
  (`components/Logo.tsx`) in the masthead, footer, and static-page header.
- **Removed the Impressum page** and all links to it (gear menu, home footer,
  static-page footer), per updated requirements.

#### Known open items (deferred, not yet actioned)
- `next@14.2.29` and `next-auth@4.24.14` have known advisories whose fix requires
  a major-version upgrade (Next 14 → 16); deferred to its own sprint given the
  scope of that migration.
- No automated test suite yet, despite the "best practice" test-framework goal
  in `CLAUDE.md`.
