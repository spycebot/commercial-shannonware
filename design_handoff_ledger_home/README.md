# Handoff: shannonware.com — Home Page, Direction "1a · The Ledger"

## Overview
A scroll-driven home page for **shannonware.com** (the personal promotion site of Shannon
Douglas Ware — software engineer, Bantry, Co. Cork, Ireland). Direction **1a "The Ledger"** is a
**single vertical-scroll document** where each section brings **one focal element** into the
centre of the viewport as you scroll. The page is quiet and deliberate: only the element in
focus animates at any moment — never a screen full of things moving at once.

The whole surface reads as a **yellowed 1950s–60s computer-manual page** (typewriter body,
blueprint-blue schematics, warm cream paper) animated with the **feel of a heads-up display**:
sections grow from a printed rule, a schematic draws itself, and a paper/circuit parallax sits
behind the masthead.

## About the Design Files
The file in this bundle (`Home Scroll Wireframe.dc.html`) is a **design reference created in
HTML** — a working prototype showing the intended layout, scroll behaviour, and Shannonware
styling. It is **not production code to copy directly**. The task is to **recreate this design
in the target codebase's environment** using its established patterns and libraries.

The real site is **Next.js 14 + React 18** (`spycebot/commercial-shannonware`) and already ships
the exact primitives this design leans on — `Appear` (grow-from-line), `BlockDiagram`
(self-drawing schematic), `InkPanel`, `LogEntry`, the paper `T` tokens, and the two Google
fonts. **Prefer reusing those existing components** over re-implementing the animations from
scratch. The prototype file contains *two* directions side by side; **only `#1a` (the left
frame, "THE LEDGER") is in scope** — ignore `#1b`.

## Fidelity
**Low-fidelity (structural wireframe) for layout + flow; high-fidelity for styling.**
- Treat section **order, composition, and scroll behaviour** as the spec — that's what to build.
- Body copy is shown as **placeholder grey bars**; real prose still needs to be written (pull
  from `shannonware-content.md` in the source repo). Headings/labels shown ARE the intended copy.
- **Styling is exact** — use the Shannonware design tokens listed under *Design Tokens* below.
  Nothing is rounded (`radius: 0`), nothing glows, everything reads as ink on paper.

## Screens / Views
Single continuous page. One scroll container, sections stacked top → bottom. Reading column is
**~660px, centred, 28–34px side padding**. Sections in order:

### 1. Masthead (full viewport height)
- **Purpose:** brand entry. Establish the paper/circuit world before any content.
- **Layout:** full-height, flex column, centred both axes, text-align centre.
- **Components:**
  - **Parallax circuit layer** (behind, `z:0`): a faint blueprint grid
    (`repeating-linear-gradient` 40px cells at `rgba(24,56,90,.10)`) plus 1–2 solid blue
    trace lines. Moves **slower** than content — `translateY(scrollTop * 0.16)`.
  - Eyebrow, mono 9px, `--sw-blue`, letter-spacing 2px: `PERSONAL PROMOTION SITE · REV 2026.07`
  - **Wordmark** `SHANNONWARE` — Special Elite, ~38px, letter-spacing 6–7px, `--sw-ink`
    (this IS the logo; there is no graphic mark — set it in type).
  - Mono separator rule: `* * * * * * * * *`, `--sw-fade`.
  - Subtitle, mono 9px, `--sw-ink-2`: `SOFTWARE ENGINEER · BANTRY · CO. CORK · IE`
  - Blinking `▾ SCROLL` cue pinned near the bottom (blink keyframe, 1.4s steps).

### 2. § 0 · Premise (grows from its rule)
- **Purpose:** the thesis line — the one idea the site is about.
- **Layout:** ~70px vertical padding; a mono section label, a **2px solid blue rule**, then the
  growing content block beneath it.
- **Components:**
  - Label mono 9px `--sw-blue`: `§ 0 · PREMISE`
  - Focal sentence, Special Elite **~25px**, line-height 1.42, `--sw-ink`:
    *"Working circuits, printed on paper. Interfaces that move across the page as living ink."*
  - 3 placeholder body-copy bars (real prose TBD).

### 3. § 1 · Synthesis — FIG. 1 (pinned, self-drawing schematic)
- **Purpose:** the signature moment. The section **pins** (sticky) and the blueprint schematic
  **assembles itself step-by-step** as the user scrolls through the section's scroll range.
- **Layout:** a tall wrapper (~1500px) with a `position: sticky; top: 34px` inner stage. The
  stage holds the caption, the diagram on a **dot-matrix grid** (`radial-gradient` dots, 14px),
  and a scrub progress bar + percent readout at the bottom.
- **Diagram (BlockDiagram):** blueprint-blue boxes + arrowheads, drawn on a loop —
  `PAPER → CIRCUIT → INTERFACE → LIVING INK` (last box in amber). 7 reveal steps
  (4 boxes, 3 arrows). Steps fade in discretely as scroll progress crosses `i/7`.
- **Scrub:** progress `p = clamp((scrollTop − (sectionTop − vh*0.12)) / (sectionHeight − vh*0.62), 0, 1)`.
  Progress bar width = `p*100%`; readout = `pad(round(p*100),3)+'%'`.

### 4. § 2 · Capability (three panels, each grows in turn)
- **Purpose:** capability areas, revealed one at a time so focus stays singular.
- **Layout:** label + amber behaviour note, then a flex column of 3 `InkPanel`s, gap 26px.
- **Each panel:** 1px `--sw-blue` border, `--sw-panel-fill` wash, titled bar with a solid
  blue tick square + `SNAKE_CASE_CAPS` mono title (`SERVICE_DELIVERY`, `SYSTEMS_ARCHITECTURE`,
  `OPTIMISATION`), body = placeholder bars. Each panel **grows from its top edge** as it enters
  view (staggered naturally by scroll position — one at a time).

### 5. § 3 · Field Record (duty-log, grows in)
- **Purpose:** work history as a ship's-log.
- **Layout:** label, 2px blue rule, then a block that grows from the rule containing duty-log rows.
- **Each row:** mono 9px date-range + role/employer line (`2024.05 — PRESENT · SERVICE ARCHITECT
  · TERZO`), then placeholder summary bars.

### 6. § 4 · Telex (contact card + footer)
- **Purpose:** contact routing + sign-off.
- **Layout:** label, 2px blue rule, then a **2×2 telex card** (1px blue border, blue hairline
  dividers) with cells `OPERATOR / STATION / VOICE / MAIL`. Below: centred `SHANNONWARE`
  wordmark and a mono status line `SYSTEM NOMINAL · INTERFACE ACTIVE`.

## Interactions & Behavior
Everything is **scroll-driven**; there are no click interactions in this page (nav chrome —
hamburger/gear drawers — is out of scope for 1a). Use one throttled scroll handler
(`requestAnimationFrame`) on the scroll container.

- **Grow-from-rule (Appear):** each `[data-grow]` block starts at `scaleY(0.05); opacity:0;
  transform-origin: top center`. On entering view (IntersectionObserver, root = scroll
  container, threshold ~0.3) it springs to `scaleY(1); opacity:1`.
  - Transition: `transform .55–.6s cubic-bezier(.22,1,.36,1), opacity .5s ease`.
  - Reveal is **one-shot** (unobserve after firing). Content unfolds *downward* from its rule.
- **Self-drawing schematic (BlockDiagram):** driven by scrub progress `p` (see §3). Reveal step
  `i` of `n` when `p ≥ (i + 0.6)/n`. Each step: `opacity 0→1`, `transition: opacity .3s ease`.
- **Parallax:** `[data-parallax="f"]` → `translateY(scrollTop * f)`. Masthead circuit layer
  `f = 0.16` (drifts slower than the wordmark). Keep factors small and subtle.
- **Blink cue:** `▾ SCROLL` uses a 1.4s `steps(1)` opacity blink.
- **Reduced motion:** honour `prefers-reduced-motion: reduce` — snap every grow to
  `scaleY(1)/opacity:1`, force schematic progress to `p = 1`, freeze parallax. No typing, no
  grow, no drift.

*Optional enhancement matching the design system:* the premise/heading lines can **type
themselves in** (Special Elite, blinking block cursor, ~22–32ms/char for prose) via the
existing `Typed` component, triggered when the section reveals.

## State Management
Minimal — presentation only. Per animated element: a `revealed` boolean (grow sections) and a
`progress` float 0–1 (scrubbed schematic). Derive scrub progress from the scroll container's
`scrollTop` against each pinned section's `offsetTop` / `offsetHeight`. No data fetching for the
page shell; real prose/log/credential content comes from the site's content source
(`shannonware-content.md`).

## Design Tokens
From the Shannonware design system (`_ds/.../tokens/*.css`). Use these verbatim.

**Colour (five inks, nothing lighter than ink):**
- `--sw-ink #1a1208` — primary type
- `--sw-ink-2 #3c2a10` — mono / secondary detail
- `--sw-fade #6b5438` — captions, notes, faded stamps
- `--sw-blue #18385a` — **all circuit-layer**: diagrams, graphs, borders, mono labels, chrome
- `--sw-amber #7a5c0a` — marginalia / annotations only
- Paper: `--sw-paper #ede2bc` base; `--sw-paper-hi #f6edd2`; `--sw-paper-lo #e8ddb4`
- Fills: `--sw-panel-fill rgba(244,234,204,.5)`; `--sw-chrome-fill rgba(237,226,188,.97)`
- Rules: `--sw-blue-rule rgba(24,56,90,.27)`; `--sw-rule rgba(26,18,8,.16)`
- Paper substrate: `--sw-paper-image` (ten radial gradients) or the `.sw-paper` class — CSS
  only, no bitmap.

**Type (two Google fonts, single weight each):**
- Body/titles: **Special Elite** — `--sw-font-body`
- Data/labels: **Share Tech Mono** — `--sw-font-mono`
- Scale (set small): masthead ~38px · focal sentence ~25px · prose 13px · detail 11px ·
  labels 9px · chrome 8px. Line-height 1.7–1.82 for prose. Mono letter-spacing 2px on labels,
  4–7px on the wordmark.

**Spacing (manuscript rhythm, not 8pt):** 3, 6, 10, 14, 18, 22, 26, 44. Column 660px,
side padding 28px.

**Borders / radius / shadow:** hairline 1px, emphasis 2px, **radius 0 everywhere**. No shadows
on document content (shadow only on floating chrome, out of scope here).

**Motion:** entrance ease `cubic-bezier(0.22,1,0.36,1)`; exit `cubic-bezier(0.55,0,1,0.45)`;
grow ~0.45–0.6s, fade ~0.4s.

## Assets
**None.** By design, Shannonware has no image/icon assets and no logo file. Icons are teletype
glyphs (`▸ ⚠ § · «» ✕ ⚙`), separators are `* * *` and `=` rules, the schematic is drawn in SVG
(rects + arrowheads), and the wordmark is set in type. Both fonts load from Google Fonts via
`@import` (`tokens/fonts.css`) — no binaries to bundle.

## Files
- `Home Scroll Wireframe.dc.html` — the design reference. **Option `#1a` (left frame) is this
  handoff's scope.** Open it and scroll each frame to see the behaviour live. The scroll engine
  (grow / scrub / parallax) is the `class Component` logic at the bottom of the file — a concise
  reference implementation of every animation described above.
- Source repo for the real components/tokens/copy: `spycebot/commercial-shannonware`
  (`components/Appear.tsx`, `BlockDiagram`, `InkPanel`, `LogEntry`, `Typed`, `tokens.ts`,
  `shannonware-content.md`).
