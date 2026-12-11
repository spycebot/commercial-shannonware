# Shannonware — Image Post Publication Standard, Rev. B

Specification for social image posts (Instagram carousels) in the Shannonware visual
language. Self-contained: an agent with this file alone can produce conforming pages.

- **Supersedes:** Rev. A, on two counts only — the type scale is raised so no character
  falls below the 28 px floor, and the word budget per page is capped at sixty.
- **Issued:** 2026.09.11 · Operator: S. D. Ware · Station: Bantry, Co. Cork
- **Reference implementations in this project:** `Image Post Spec.dc.html` (this standard,
  set as a manual page) and `Serial Depth Carousel.dc.html` (a six-page conforming specimen).

---

## 1. Substrate & page

| Property | Value |
| --- | --- |
| Canvas | 1080 × 1350 px (4:5 portrait) |
| Safe margin | 96 px on all four sides — no ink crosses it |
| Measure | 18–28 characters per line (cap body prose at `max-width: 26ch`) |
| Background | The paper substrate (§ 3), never flat colour |
| Corner radius | `0` everywhere — this is print |
| Shadows | None on page content |

Page furniture, on every page:

- **Header rule** — `§ N. SECTION LABEL` left, folio `03 / 06` right, 1 px rule beneath.
- **Footer rule** — 1 px rule, `SHANNONWARE` wordmark left, a teletype mark (`▸`, `✕`) right.
- Body sits in a centred flex column between the two rules.

---

## 2. Type

Two families, single weight each, from Google Fonts:

```css
@import url('https://fonts.googleapis.com/css2?family=Special+Elite&family=Share+Tech+Mono&display=swap');

--sw-font-body: 'Special Elite', 'Courier New', serif;       /* prose, titles */
--sw-font-mono: 'Share Tech Mono', 'Courier New', monospace; /* data, labels */
```

### Type scale — absolute pixels on the 1080 px canvas

| Role | Size | Face | Notes |
| --- | --- | --- | --- |
| Title | 72 px | Special Elite | line-height 1.14; one line, two at most |
| Pull statement | 56 px | Special Elite | line-height 1.35; the page's single claim |
| Body prose | 44 px | Special Elite | line-height 1.55, `max-width: 26ch` |
| Mono data | 40 px | Share Tech Mono | equations, ledgers |
| Caption / FIG. | 32 px | Share Tech Mono | letter-spacing 2 px |
| Section label | 30 px | Share Tech Mono | caps, letter-spacing 6 px |
| Page chrome | 28 px | Share Tech Mono | folio, wordmark, footer marks |

**⚠ HARD FLOOR — 28 px. Nothing smaller is set, ever.**

Do **not** carry the website's screen scale (22/14/13/11/9/8 px) onto an image post; those
values are for the 660 px reading column only.

> Note on feed rendering: 28 px on a 1080 px canvas renders at roughly 10 px on a phone
> in-feed. It is adequate for folio and labels — the only roles that use it. If every
> character must be comfortable at feed size, raise the floor to 36 px and re-issue as Rev. C.

---

## 3. Colour — five inks, no more

Everything is dark enough to read as ink, never as light.

```css
--sw-ink:   #1a1208;  /* primary type — near-black warm brown */
--sw-ink-2: #3c2a10;  /* secondary prose, mono detail         */
--sw-fade:  #6b5438;  /* captions, folio, faded stamps        */
--sw-blue:  #18385a;  /* blueprint blue — ALL circuit elements */
--sw-amber: #7a5c0a;  /* annotation amber — marginalia only   */

--sw-paper:       #ede2bc;                  /* warm cream base     */
--sw-panel-fill:  rgba(244,234,204,0.5);    /* panel wash          */
--sw-rule:        rgba(26,18,8,0.16);       /* faint divider       */
--sw-rule-strong: rgba(26,18,8,0.28);       /* header/footer rule  */
--sw-blue-rule:   rgba(24,56,90,0.27);      /* circuit-tone hairline */
```

Blueprint blue is reserved for the circuit layer — diagrams, graphs, borders, mono labels.
Amber is for margin notes and nothing else.

### Paper substrate

CSS-only, no bitmap: ten overlapping radial gradients (four edge vignettes, six irregular
age-spot patches) plus a directional linear base over `#ede2bc`, producing *uneven*
yellowing. Apply via the `--sw-paper-image` variable or the `.sw-paper` class; set
`background-color: var(--sw-paper)` beneath it. Never parchment, never craft paper.

---

## 4. Word budget

Sixty words per page, **counting labels, captions and footer chrome**. The budget is a
ceiling, not a target — a page of twelve words is in good standing. Where a passage will not
fit, it becomes the next page; it never becomes a smaller size.

| Role | Max words | Notes |
| --- | --- | --- |
| Page total | ≤ 60 | everything visible on the page |
| Title | ≤ 8 | no clause breaks |
| Body | ≤ 40 | two sentences |
| Caption | ≤ 12 | includes the `FIG. N ·` line |
| Label | ≤ 5 | `§` marker plus name |

Every page in a conforming set carries an audit line in the working file (not in the
exported image): `AUDIT · TEMPLATE · NN WORDS · SMALLEST 28 PX`.

---

## 5. Page templates

| Template | Composition | Budget |
| --- | --- | --- |
| **HOOK** | Term centred at 72 px, question beneath at 44 px, `* * *` rule between. No figure, no caption. | ≤ 30 words |
| **STATEMENT** | One pull statement at 56 px, 1 px rule, supporting note at 44 px in `--sw-ink-2`. | ≤ 45 words |
| **FIGURE** | Title, body, then a bordered panel (`--sw-panel-fill`, 1 px `--sw-blue`) holding a blueprint schematic; `FIG. N ·` caption at 32 px anchors the panel foot. | ≤ 40 words |
| **DERIVATION** | Mono equation stacked across the measure at 40 px, 2 px blue rule above the result line, one line of prose below. | ≤ 25 words |
| **CHANNEL** | Wordmark at 72 px (letter-spacing 12 px), `* * *` rule, one line of prose, then `STATION ·` / `CHANNEL ·` in mono. Argues nothing. | ≤ 15 words |

---

## 6. Carousel order

```
HOOK ×1  ▸  BODY ×3–6  ▸  CHANNEL ×1
```

Five to eight pages. The hook carries the term and the question it answers, and nothing
else. Each body page advances exactly one claim — provenance, derivation, definition,
consequence, in that order where all four apply. The channel page sets the wordmark, the
address and the handle.

---

## 7. Voice

Copy is written as a technical manual from a divergent-timeline research division: precise,
understated, quietly confident. It never sells; it specifies.

- **Person:** third-person and impersonal. The author is "the operator". First person only
  inside a quoted testimonial.
- **Register:** formal, British/Irish spelling (*optimisation, artefact, licence*), full
  em-dashes, occasional archaism ("Whereas these have until now remained distinct…").
- **Casing:** mono labels UPPERCASE and letter-spaced; panel titles `SNAKE_CASE_CAPS`; prose
  sentence case; status lines all-caps.
- **Structure:** numbered sections (`§ 1.`), captioned figures (`FIG. 1 · …`).
- **Marginalia:** sparing bilingual notation, set verbatim then glossed in English —
  e.g. （読みやすさ第一 — legibility before density.） Never primary content.
- **Tone test:** if a line could appear in a 1960s equipment manual *and* on a HUD, it fits.

---

## 8. Iconography — prohibitions

- **No emoji. Ever.** Marks are teletype glyphs only: `▸ ⚠ § · «» ✕ ⚙`, `=` rules, `* * *`
  separators.
- **No logo mark.** The identity is the wordmark `SHANNONWARE` set in Special Elite with wide
  letter-spacing. Do not invent a graphic mark.
- **No icon libraries, icon fonts, or raster imagery.** Illustration is schematic only:
  blueprint-blue boxes and arrows, drawn with borders or SVG.
- **No gradients as decoration** (the paper substrate is the only gradient), no blur, no
  frosted glass, no rounded corners, no drop shadows on page content.

---

## 9. Conformance checklist

Before export, confirm each page:

1. 1080 × 1350 px, nothing outside the 96 px safe margin.
2. No text element below 28 px computed size.
3. Total word count ≤ 60, and each role within its own cap.
4. Body prose ≤ 26ch measure; title on one or two lines.
5. Only the five inks; blue confined to the circuit layer, amber to marginalia.
6. Paper substrate present; radius 0; no shadows.
7. Header rule with `§` label + folio, footer rule with wordmark.
8. No emoji; marks are teletype glyphs.
9. Audit overlays and safe-margin guides switched **off** in the export.
