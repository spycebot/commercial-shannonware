# commercial-shannonware

Personal professional promotion site for Shannon Douglas Ware — [shannonware.com](https://shannonware.com).

A scroll-driven "living HUD" landing page (resume → capability sections → dispatches)
with an articles archive, a markdown-backed content editor behind Google auth, and
an aged-paper/blueprint visual theme. See `CLAUDE.md` for the full design brief and
`shannonware-content.md` for the landing-page copy source.

Initial implementation of the [digital-paper](https://github.com/spycebot/digital-paper) design language system.

## Visuals

### Landing Page

Scroll and the narrative unfolds.

![Landing Page](https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:gtlodux7dmvmo4xkiypm5b3q/bafkreidvocejcry4pvyypdlc2p64awcyxe7ft3ong4kfbktfvne2godvya)

### Sample Post

Ye olde blog.

![Sample Post](https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:gtlodux7dmvmo4xkiypm5b3q/bafkreihejxox6muotgy7t3ayv5kz7dng34uwsdwgmr5mjsgqxapbpss5hu)

### Content Interface

Markdown as the language of choice.

![Content Interface](https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:gtlodux7dmvmo4xkiypm5b3q/bafkreialni4xvdqqrmopcfvlfalg5r4yc2lncu7dfdqkzdbxztnshxqw4e)

### Library of Posts

View, edit, and delete prior posts.

![Library of Posts](https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:gtlodux7dmvmo4xkiypm5b3q/bafkreidy4pvb5erbb6a23spdygzn4yqsre7iwmia2lnkz7vksl5kxtdu6a)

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

### Sprint 7 — Next.js 14 → 16 + Auth.js v5 migration (planned, not started)

`next@14.2.29` and `next-auth@4.24.14` carry known advisories (RCE/DoS/SSRF in
Next.js; OAuth state-binding and email-normalization issues in Auth.js) whose
only fix is a major-version jump. `npm audit fix --force` would blindly take
this to `next@16.5.1` with no verification, so it's scoped as its own sprint
instead.

**Why bundled with an auth migration, not just a framework bump:** Next 15+'s
App Router requires React 19, and `next-auth@4`'s `SessionProvider` has a
documented crash under React 19 (reads `null` from a hook). v4's compatibility
with Next 16 specifically is unconfirmed upstream. Upgrading the framework
without also moving off `next-auth@4` risks trading today's CVEs for a broken
sign-in flow.

**Steps:**
1. **Isolate the work.** Do the whole upgrade in a git worktree/branch, built
   and run on a spare port (e.g. 3001) — never build mid-upgrade in the live
   working directory pm2 is serving from.
2. **Framework upgrade.**
   - Run `npx @next/codemod@canary upgrade latest` (or two explicit hops,
     14→15 then 15→16, if the single-shot codemod misbehaves).
   - Bump `react`/`react-dom` to 19 and `@types/react`/`@types/react-dom` to
     match.
   - Fix the two call sites still using synchronous `params`/`searchParams`
     (removed in 15, enforced in 16):
     - `app/articles/[slug]/page.tsx` (`generateMetadata` and the page
       component)
     - `app/edit/page.tsx` (`searchParams.edit`)
   - Confirm the VPS's Node.js ≥ 20.9 (Next 16's minimum) — bundle this check
     into the pending Ubuntu 24.04 upgrade noted elsewhere in this doc.
   - Check for any assumptions tied to the `middleware.ts` → `proxy.ts` rename
     (none in use today, but verify after upgrading) and Next 16's new
     `next/image` defaults.
3. **Auth migration (`next-auth` v4 → Auth.js v5).** Migrate `lib/auth.ts`,
   `app/api/auth/[...nextauth]/route.ts`, `components/SessionProvider.tsx`,
   and every `useSession`/`signIn`/`signOut`/`getServerSession` call site
   (`components/GearMenu.tsx`, `app/edit/page.tsx`, `app/actions/posts.ts`) to
   the v5 API (root `auth.ts`, `auth()` replacing `getServerSession`). Re-verify
   the Google-allowlist `signIn` callback and `ADMIN_EMAIL` check still work
   under v5's callback shape.
4. **Tooling.** `next lint` is deprecated/removed by Next 16 — move the `lint`
   script to the ESLint CLI directly, with an `eslint-config-next` version
   matched to Next 16. Re-run `npm audit`; the Next/postcss advisories from
   Sprint 6 should clear.
5. **Verify before merging:** full manual pass (scroll/animations, hamburger +
   gear menus, sign-in/out, `/edit` create/update/delete, `/articles/[slug]`,
   contact/terms/privacy, `/robots.txt`, `/sitemap.xml`, favicon), plus clean
   `npm run build` and lint, on the worktree's spare port.
6. **Deploy** only after that verification, via the existing pull → build →
   `pm2 restart shannonware` procedure, with the pre-upgrade commit hash kept
   on hand for rollback.

**Known risks:** the Auth.js v5 migration is the biggest unknown (no prior
precedent in this codebase); budget real manual testing time specifically for
sign-in. Next.js 16 is a very recent release, so spot-check `react-markdown`
and `@prisma/client` compatibility once the worktree is up.

**Not in scope for this sprint:** adding a test framework — tracked as its
own separate backlog item below.

#### Known open items (deferred, not yet actioned)
- No automated test suite yet, despite the "best practice" test-framework goal
  in `CLAUDE.md`.
