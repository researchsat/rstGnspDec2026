# Handoff: ResearchSat Website (11 pages + References)

## Overview

A full marketing and evidence website for **ResearchSat Pty Ltd** — an Adelaide-based
microgravity CRO/CDMO that runs staged experiments for pharma, biotech and materials
teams. The site's job is to convert a sceptical CMC lead or CTO from "space is
interesting" to "gravity is a variable I can test", and get them to **book a
feasibility call**.

13 routes in total:

| # | Route | Job of the page | Primary CTA |
|---|-------|-----------------|-------------|
| 1 | `/` | Reframe gravity as a hidden variable | Book a feasibility call |
| 2 | `/why-space` | Five physical conditions and what each is worth | See the evidence |
| 3 | `/evidence` | 11 sourced case studies | Book a feasibility call |
| 4 | `/roi` | How a mission pays back, and when not to fly | Request a go/no-go assessment |
| 5 | `/magrise` | Ground magnetic-levitation screening | Request a MagRise quote |
| 6 | `/adi-lab` | Orbital experiments, sub-orbital to ISS | Reserve payload space |
| 7 | `/how-it-works` | Five stages, four gates | Start with a feasibility call |
| 8 | `/applications` | Four use-case families with fit criteria | Talk to a scientist |
| 9 | `/first-mission` | For first-time innovators | Plan my first mission |
| 10 | `/about`, `/contact` | Credibility and enquiry | Send enquiry |
| 11 | `/faq` | Objection handling | Book a feasibility call |
| — | `/references` | Claim register + 37 sources | — |

The copy is **final and verbatim** from a source build spec. Do not rewrite it.
Where the spec left a fact unverified it is rendered on screen as a red dashed
**TBC marker** (see §TBC Markers) — those must be resolved before launch.

---

## About the Design Files

**The files in this bundle are design references created in HTML** — a working
prototype that shows the intended look, layout and behaviour. They are **not
production code to copy directly**.

The prototype is React 18 + Babel-in-the-browser with a hand-rolled hash router,
all state in component-local hooks, no build step, no data layer. That was the
right tool for designing and iterating; it is the wrong tool for a production
marketing site that needs real routes, SEO, server-rendered schema markup and a
form endpoint.

**Your task is to recreate these designs in the target codebase's existing
environment**, using its established patterns, component library and routing. If
no environment exists yet, the recommended stack for this particular site is a
static-rendered framework — **Next.js (App Router) or Astro** — because:

- Each page needs its own real URL (`/evidence`, `/why-space`…), `<title>`, meta
  description and canonical — the prototype fakes these with a hash router and a
  `document.title` effect.
- The spec requires **JSON-LD schema** (Organization on all pages, Service on
  MagRise/ADI-Lab, FAQPage on FAQ, Article per case study). This needs to be in
  the rendered HTML, not injected by JS.
- Content is entirely static — no user accounts, no dynamic data. SSG is the
  correct rendering mode.
- The contact form needs a real endpoint (the prototype is client-side only).

Treat the JSX as **a specification of structure, class names and inline values**,
not as source you merge.

---

## Fidelity

**High-fidelity (hifi).** These are pixel-level comps with final colour,
typography, spacing, interactive states and real copy. Recreate the UI
pixel-perfectly using the codebase's existing libraries and patterns.

Two exceptions, called out so they aren't mistaken for finished work:

1. **Placeholder imagery.** The micrograph pair (`assets/img/micrograph-*.jpg`)
   is AI-generated and captioned "Illustrative render" on the page. The spec
   calls for licensed Merck / ISS National Lab imagery. Team portraits, partner
   logos and mission photos are drawn as empty labelled boxes — replace with real
   assets.
2. **Schematic diagrams.** The `EnvDiagram` component (Why Space) and the MagRise
   four-step figure are **vector schematics**, not hardware drawings. The spec
   asked for a magnet-bore cross-section; that was not available, so the design
   deliberately shows a labelled schematic with a visible "needs illustration"
   note rather than inventing a plausible-looking instrument.

---

## Design Direction

**Scientific editorial.** Not a SaaS site. The reference is a journal that
happens to sell well — generous white space, hairline rules, mono instrumentation
labels, numbered gutter columns, data tables as first-class content.

Three visual signatures worth preserving:

1. **The left gutter.** Nearly every section is a two-column grid: a narrow
   mono label column (`01 / THE PROBLEM`) sticky at 6.5rem, and the content
   column. This rhythm is the site's spine. See `.gutter`.
2. **Serif display against sans body against mono labels.** Three voices, never
   mixed. Headlines are serif at weight 300 with tight negative tracking
   (`-0.028em`) — light type at large size, not bold.
3. **Red discipline.** Signal red `#FF3241` appears on primary buttons and as
   **one highlighted phrase per screen** (an editorial underline via `.hl::after`).
   Never on body text, never two highlights in a viewport.

---

## Screens / Views

### Shared chrome

#### `Nav` (sticky header)

- Height **4.5rem (72px)**. Background `rgba(255,254,246,0.9)` with
  `backdrop-filter: blur(14px) saturate(1.2)`. Bottom border
  `1px rgba(23,36,45,0.09)`, deepening to `rgba(23,36,45,0.16)` after 8px scroll
  (class `nav--scrolled`).
- Max width `1340px`, horizontal padding `clamp(1.25rem, 4vw, 4rem)`.
- **Left:** logo (26px SVG orb + wordmark). Wordmark is serif, 1.22rem, weight
  500, `letter-spacing: -0.02em`; "Sat" portion in teal `#107E7D`.
- **Centre links** (hidden below 1080px): Why Space · Evidence · Services ▾ ·
  How It Works · Applications · About. Font: Public Sans 0.845rem / weight 500,
  colour `rgba(23,36,45,0.70)`, padding `0.5rem 0.7rem`, hover background
  `rgba(23,36,45,0.04)` and colour to full navy. Active link inherits hover colour.
- **Services** is a hover/focus-within dropdown: 260px panel, paper background,
  1px rule border, `box-shadow: 0 18px 40px -20px rgba(23,36,45,0.3)`, items
  showing name + mono descriptor (`Ground screening · available now`).
- **Right:** "First Mission" text link (teal, shown ≥1240px) + primary CTA
  "Book a feasibility call" (hidden below 760px) + hamburger (shown <1080px).
- **Hamburger** is 44×44px with a 1px rule border.
- **Mobile sheet:** full-screen paper overlay, z-index 120, `sheetIn` 220ms
  animation (opacity + translateY(-8px) → 0). Links set in **serif 1.9rem weight
  300**, each row `display: flex; justify-content: space-between` with a mono
  index (`01`…`09`) on the right, separated by 1px rules. Body scroll locks while
  open. Sheet closes on route change.

#### `Footer`

- Background navy `#17242D`, text `rgba(255,254,246,0.72)`, padding `3.5rem 0 2rem`.
- 4-column grid (`1.6fr 1fr 1fr 1fr` at ≥760px, 1 column below):
  brand block (logo + italic serif tagline in mint + two-line description) and
  three link lists — **Science**, **Services**, **Company**.
- Link list headings: mono 0.6rem, `letter-spacing: 0.12em`, uppercase, at 45%
  opacity. Links 0.875rem, hover to full cream.
- **Bottom line** (separated by a 1px `rgba(255,254,246,0.14)` rule):
  `ResearchSat Pty Ltd · Adelaide, South Australia · ABN [TBC]` on the left,
  `© 2026 ResearchSat Pty Ltd` right. 0.78rem at 50% opacity.
- The footer renders on every page **except `/contact`**, where the form is the
  full-page focus.

#### `CTABand` (bottom of every page)

- Full-bleed navy band, padding `clamp(3rem, 6vw, 5.5rem) 0`.
- Two-column grid at ≥900px: `minmax(0, 1.6fr) auto`, `align-items: end`, 3rem gap.
- Left: eyebrow "Next step" (mono, 60% cream) + `h2` in cream, max 26ch,
  `clamp(1.7rem, 3vw, 2.7rem)`.
- Right: primary red button, `btn--lg`.

#### `SourceChip`

Inline superscript citation. Mono, `0.6em`, `vertical-align: super`,
teal `#107E7D` with a `1px rgba(16,126,125,0.4)` bottom border. Clicking it
navigates to `/references?s=N`, which scrolls to and highlights that source row
(`rgba(188,216,213,0.4)` background). **This is the site's trust mechanism** —
do not strip it when recreating.

---

### 1. Home (`/`)

Two hero variants, switchable via the Tweaks panel. **Variant A is the default.**

#### Hero A — side-by-side comparison slider

- `.heroA` grid: at ≥1000px `minmax(0,1.02fr) minmax(0,1fr)`, 3.5rem gap,
  `align-items: center`. Below: single column.
- **Eyebrow:** `APAC's first microgravity CRO/CDMO` — mono 0.7rem,
  `letter-spacing: 0.14em`, uppercase, slate, with a 1.6rem leading rule and a
  5px teal dot.
- **H1:** `Gravity is hiding something in your process.` — `clamp(2.6rem, 6.1vw, 5.5rem)`,
  line-height **0.98**, `letter-spacing: -0.028em`, weight 300, max 15ch.
- **Sub-head:** serif, `clamp(1.0625rem, 1.42vw, 1.36rem)`, line-height 1.48,
  colour `rgba(23,36,45,0.70)`, max 44ch. Text: *ResearchSat removes gravity as a
  variable, first on the ground, then in orbit, so you can see how your molecules,
  particles and cells really behave and make a go/no-go call on evidence.*
- **CTAs:** primary red `Book a feasibility call` (padding `1.15rem 2rem`) +
  ghost `See the evidence →`.
- **Proof line:** 0.83rem, slate, max 52ch, left-bordered 1px rule at 0.9rem
  padding. *The approach behind results from Merck, Amgen, Procter & Gamble, JAXA
  and ESA. Sources on every claim.*
- **Comparison figure:** `aspect-ratio: 4/3.1`, two absolutely-positioned images,
  the orbit image clipped with `clip-path: inset(0 0 0 N%)`. Vertical 1px paper
  divider with a 46px circular knob (paper fill, `0 6px 18px -6px
  rgba(23,36,45,0.4)` shadow) that is draggable **and keyboard-operable**
  (`role="slider"`, arrow keys ±4%). Two corner tags: `1 g · ground control`
  (left), `µg · orbit` (right) — paper background, mono 0.6rem.
  Caption below: `Fig. 01 — Same material, same scale, same analytics. Ground-grown
  crystals sort themselves by size; in orbit they do not.` plus an "Illustrative
  render" TBC chip.

#### Hero B — full-bleed headline over paired strip

- Headline sits left at max 16ch; sub-head + CTAs sit right, `align-items: end`.
  Grid `minmax(0, 1.5fr) minmax(0, 1fr)` at ≥1000px.
- Below: a 2-cell strip, each image `aspect-ratio: 16/7`, `object-fit: cover`,
  separated by 1px rule, each with a paper label chip in the top-left corner.
- Caption row beneath, then the proof line as plain slate text.

#### Remaining Home sections (in order)

| § | Label | Content |
|---|-------|---------|
| 01 | The problem | H2 + 3-column card strip (Sedimentation / Convection / Container contact), each with mono index, serif title, one-line body. Top border on the strip is 1px **ink** (`--navy`), not the soft rule. |
| 02 | Five conditions | H2 + 5-row hairline list, each row a 3-column grid `2.2rem 1fr auto`: index, title + description, arrow. Whole row is clickable to `/why-space`. |
| 03 | Evidence | Band background. H2 + horizontally-scrolling 4-card strip (`proof-scroll`). Cards are `role="link"` divs, **not anchors** — nesting the SourceChip `<a>` inside a card-level `<a>` is invalid HTML (this was a real console error during the build). |
| 04 | Deliverable | Value triad: Decision / Data / Asset in 3 columns, 1px ink top border. |
| 05 | Programme | Horizontal `timeline--h`: 4 stages with numbered dots, connected by hairlines, each with a teal diamond gate label. |
| 06 | Who it's for | 2×2 hairline list of team types. |
| — | Honesty | Teal-topped bordered callout, "When we will tell you not to fly". |
| — | About strip | Two-column: prose + a 3×2 grey logo placeholder grid. |
| — | CTA band | *Have a process where gravity might be the problem? Let's find out in 30 minutes.* |

---

### 2. Why Space (`/why-space`)

- Hero H1: `Why space? Because some variables can only be switched off in orbit.`
- Intro: two-column split — serif H2 left ("Gravity acts on density, not on
  molecules."), prose right.
- **Five environment sections**, each `id` = anchor (`#convection`,
  `#sedimentation`, `#containerless`, `#vacuum`, `#unloading`), each:
  - `01 / Condition` in the gutter.
  - Two-column split: left is H2 + three labelled blocks (**On Earth**,
    **In orbit**, **What it's worth**) each with a mono `.case-field-k` label and
    0.95rem body; right is a bordered band-filled panel holding the `EnvDiagram`
    SVG, then **Ground alternatives**, **Best evidence** (teal chips linking to
    `/evidence#anchor`) and **Availability** (may carry a TBC chip).
  - Separated by a soft hairline.
- **`EnvDiagram`:** a 2-panel SVG (132×108 per panel, 22px gutter), left "ON
  EARTH", right "IN ORBIT", each a hairline-bordered panel. Deliberately
  schematic: shapes, arrows and one-word annotation per panel. Max width 320px.
- **Summary table:** 4 columns — Condition / What it fixes / Typical client
  outcome / ResearchSat route. Route cells use tabular mono.
- Honesty callout: "What space does not do".

---

### 3. Evidence (`/evidence`)

The most interactive page.

- Hero + count line (`11 case studies · 37 sources`).
- **`FilterBar`** — sticky at `top: 4.5rem`, paper at 96% with blur, 1px rules top
  and bottom. Two filter groups plus a right-aligned live count.
  - **Environment:** All · Convection · Sedimentation · Containerless · Vacuum · Unloading
  - **Industry:** All · Biologics · Small molecule · Cell & tissue · Materials ·
    Consumer · Medical device · Semiconductors
  - Filter buttons (`.fbtn`): mono 0.625rem uppercase, 1px rule border, padding
    `0.32rem 0.55rem`. Active state = navy fill, paper text.
  - A **Reset** button appears only when a filter is active.
- **Case index table** — 5 columns, rows clickable (collapse to that case).
- **Case cards** (`CaseCard`), one per case, each with `id` = its anchor slug
  (`merck-pembrolizumab`, `jaxa-hpgds`, `varda-ritonavir`, `amgen-bone`,
  `pg-colloids`, `lambdavision`, `zblan-fibre`, `esa-eml`, `esa-cetsol`,
  `stem-cells`, `wake-shield`):
  - Top border 1px **ink**; `scroll-margin-top: 8.5rem`.
  - Header row: org + year in mono teal, environment teal chips, industry ghost
    chip, and a **Copy link** button on the right.
  - Title in serif 1.35rem.
  - Collapsed: result text only. Expanded: 2×2 grid of **Problem / What space
    removed / Result / Carried back to Earth**.
  - Every case ends with a **Caveat** block: 2px mint left border, 0.845rem,
    at `rgba(23,36,45,0.55)`. **Caveats are mandatory** — the spec's whole
    credibility argument rests on keeping them.
  - A `.casemore` button toggles expansion (mono uppercase teal, underlined).
  - Default: the first 4 are shown, with "Show all 11 case notes".
  - **Deep linking:** `/evidence?id=merck-pembrolizumab` expands that case,
    reveals the full list, and smooth-scrolls to it offset by 150px.
- Closing: "Three patterns across 30 years of results" numbered list.

---

### 4. ROI & Go/No-Go (`/roi`)

- Three-source returns table; a typeset equation block; the estimator; the four
  gates table; the "A 'no' is a deliverable" split with the due-diligence card;
  and a six-item "where space is the wrong tool" callout.
- **`ROIEquation`** — a serif equation row, `clamp(1.15rem, 2.4vw, 1.85rem)`,
  centred, hairline rules above and below. Variables italic, subscripts in mono
  at `0.52em`. Operators in mono at `0.7em`, slate. Renders as:

  `E[V] = P_signal × V_go + (1 − P_signal) × V_no-go − C_program`

  Carry an `aria-label` spelling the whole equation out; it is not decorative.
- **`ROIEstimator`** — the one genuinely computed component.
  - Band-filled bordered panel, 2 columns at ≥900px (`1.15fr 1fr`, 3rem gap).
  - **Left:** four `roi-field` rows — probability slider (0–100%), value if go
    (slider 0–20M + text input), value of a no-go (0–5M + input), programme cost
    (0–3M + input). Each row: label, mono value, range input with a 2px track and
    15px navy thumb, and a helper line.
  - **Right:** the expected value in **serif `clamp(2.2rem, 4.2vw, 3.4rem)`**
    with a progress bar (teal when positive, red `#C41724` when negative), the
    break-even probability in mono, and a disclaimer line.
  - **Maths (must match exactly):**
    ```
    EV = (p/100) * vGo + (1 - p/100) * vNo - cost
    breakEven = (cost - vNo) / (vGo - vNo) * 100
    ```
    Verified: p=45, vGo=4,000,000, vNo=600,000, cost=450,000 → **EV $1.7M**,
    break-even **11%**. With vNo=0 → **EV $1.4M**.
  - Money formatting: `$4M`, `$600k`, `−$250k` — the minus is a true minus sign
    (`−`, U+2212), not a hyphen.
  - Inputs accept typing and reformat to `toLocaleString('en-AU')`.
  - **Defaults are not blank** (the spec suggested blank defaults; the design uses
    illustrative figures so the output is never `$0` on load). Label the panel
    "Illustrative tool. Your proposal uses figures agreed with you."

---

### 5. MagRise (`/magrise`)

- Hero with eyebrow `Ground stage · Available now`.
- Principle split (one-paragraph explanation + two sources).
- A 4-cell schematic strip (`Field gradient` → `Measured against 1 g`) with a
  visible "Cross-section illustration needed" TBC note.
- Four material classes as a numbered list.
- **Specifications** — `SpecTable`: label/value rows, ink top border, 1px soft
  rules between, two columns from 620px. **Six of seven values are `<TBC>`** —
  render them as the red marker, not as invented numbers.
- Deliverable grid, programme options table (all durations TBC), MagRise honesty
  callout citing the Astrobiology 2014 finding, and a ground-first rationale.

---

### 6. ADI-Lab (`/adi-lab`)

- Eyebrow `Orbital stage` + a teal chip `ISS mission 2027 [TBC]`.
- **Two ways to fly** table — blank first header cell, Sub-orbital vs ISS columns,
  with TBC markers inside several cells.
- Five capability rows, each with a TBC marker where the spec was unconfirmed.
- Seven-row spec table, entirely TBC.
- **Mission timeline** — six numbered rows (Design review → Analysis).
- **Flight heritage** table (2026 / 2024 / 2022 sub-orbital + 2027 ISS) + three
  grey mission-photo placeholders. Caption: *One real photograph per mission. No
  2024 ISS mission is shown, because none flew.*
- ISS-2027 booking panel with a TBC booking-terms note.

---

### 7. How It Works (`/how-it-works`)

- **Programme map:** `timeline--h`, 5 stages. Each stage = a numbered dot
  (2.2rem circle, 1px rule-strong border) + connecting hairline + `stage-name`
  eyebrow + serif title. Beneath stages 1–4 sits a **gate**: a 9px teal diamond
  (`transform: rotate(45deg)`) + mono uppercase gate question.
- **Stage detail accordion** — one open at a time (default: stage 1). Each open
  panel shows What happens / You receive / Typical duration (TBC where unknown)
  and, where applicable, a gate block with explicit **Yes →** (teal) and
  **No →** (slate) outcomes.
- Closing split: "How we work with you" (numbered) vs "What we need from you"
  (checklist card).

---

### 8. Applications (`/applications`)

- Tab bar (`filterbar` styling) with four options, default **01 · Biologics
  formulation**.
- Each of four panels has anchor ids (`#biologics`, `#small-molecule`,
  `#cell-tissue`, `#materials`) and renders:
  - Serif H2 + serif lede containing inline source chips.
  - Two-column split: left = four numbered questions, "What we measure"
    (with TBC where the analytics split is unknown), evidence chips, and
    optionally a mint-bordered "Ground stage note"; right = a stacked
    **Good fit** (check icon, teal) / **Poor fit** (cross icon, slate) card pair.
- Panel swap uses the `page-enter` animation keyed to the panel id.

---

### 9. First Mission (`/first-mission`)

- Hero + the pull-quote **"Fly for the data. The story follows."** in italic serif
  teal, 1.35rem.
- "Why most first missions disappoint" — 3-item numbered list.
- **Five questions** — 5-cell stacked grid, each cell numbered teal index + serif
  question + one-line answer. Header carries a "One-page PDF [TBC asset]" chip.
- **Checklist card** — 6 items with teal tick SVGs, all shown complete
  (a visual metaphor, **not** interactive checkboxes).
- Typical path table, communications + funding split, and a 5-item first-timer
  accordion.

---

### 10. About (`/about`) and Contact (`/contact`)

**About:** story split, three belief columns, team cards (grey portrait
placeholders — 4:3, labelled "Portrait [TBC asset]"), advisor logo row, and a
"Why Adelaide" split with a milestones table (first year is TBC, then 2022 /
2024 / 2026 / 2027).

**Contact:** two-column — form left (`1.45fr`), aside right (`1fr`) — at ≥960px.

Form fields, in order (2-column grid at ≥700px, `.span2` for full-width):

| Field | Type | Required | Notes |
|---|---|---|---|
| Name | text | **yes** | autocomplete `name` |
| Organisation | text | **yes** | autocomplete `organization` |
| Role | text | no | autocomplete `organization-title` |
| Email | email | **yes** | autocomplete `email` |
| What are you trying to decide? | textarea | **yes** (`span2`) | helper text until errored, then error replaces it |
| Material type | select | no | Antibody or protein · Small molecule · Cells or tissue · Alloy or glass · Colloid or formulation · Not sure |
| Timeline | select | no | Exploring · Within 6 months · Within 12 months · Tied to a funding round or grant |
| Interested in | checkbox group (`span2`) | no | MagRise · ADI-Lab sub-orbital · ADI-Lab ISS 2027 · Not sure yet |
| Consent | single checkbox | **yes** | links "Privacy policy" |

- **Validation** fires on submit (not on blur). Error copy, verbatim:
  `Please add your name.` / `Please add your organisation.` /
  `Please check this email address.` / `One or two sentences is plenty.` /
  `We need this to reply to you.`
- Errored inputs get `aria-invalid="true"`, a red border and a
  `0 0 0 3px rgba(255,50,65,0.09)` ring. Focus moves to the first invalid field.
- Email regex: `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`
- **Success state** replaces the whole page: teal-bordered confirmation panel,
  H2 "Thanks. Your message is with our science team.", the two-day promise, and
  two buttons (`See the evidence`, `Send another enquiry` — the latter resets
  all state).
- Right aside: company/address block with TBC email/ABN/LinkedIn, a 4-step
  "What happens next" list, and a mint card offering the ROI and Evidence pages
  as a lower-pressure path.
- **No footer on this page.** The success state also omits it.

---

### 11. FAQ (`/faq`)

- Four groups (The science · The process · The data · The commercials), each an
  `ObjectionAccordion` under its own H2 in the gutter.
- A **search field** filters across question + answer text. With ≥2 characters,
  the grouped view is replaced by a flat match list showing "Group — answer"
  (default first item open); zero matches shows a recovery line suggesting
  `cost`, `GMP`, `MagRise`, `timeline`.

---

### References (`/references`)

- **A. Claim register** — 18 rows: `R1`–`R18`, claim as used, pages, phrasing
  limit. Phrasing limits are the important column — they constrain future copy
  (e.g. R7: *"Contributed to", not "led to", approvals*).
- **B. Sources** — 37 numbered entries, each with outbound links. Arriving via
  `?s=N` highlights and scrolls to that row.
- **C. Before launch** — the nine-item confirmation checklist.

---

## Interactions & Behavior

| Interaction | Behaviour |
|---|---|
| Route change | Hash router (`#/evidence`) → page swap with `page-enter`: 340ms `cubic-bezier(0.22, 1, 0.36, 1)`, opacity 0→1 + translateY(10px)→0. Scrolls to top unless a query param targets an anchor. `document.title` updates from a route-title map. |
| Comparison slider | Pointer down + move drags the divider (clamped 2–98%). Arrow keys move ±4%. `role="slider"` with aria values. |
| Case expand | Toggles the 2×2 detail grid; button `aria-expanded` flips. |
| Copy link | Writes `origin + pathname + #/evidence?id=slug` to clipboard; label becomes "Copied" for 1.6s. |
| Filters | Set state, filter the array, show live count, reveal Reset. Combines with AND. |
| ROI sliders | Recompute on every input event; no debounce (cheap maths). |
| Accordions | Single-open per group; CSS grid-rows 0fr→1fr 260ms. Icon's vertical bar scales to 0. |
| Tabs (Applications) | Swap panel; animation re-keys on id. |
| Nav dropdown | Hover **and** focus-within (keyboard reachable). |
| Mobile sheet | Locks body scroll; closes on route change and on link tap. |
| Hover states | Buttons darken (`#FF3241` → `#E51F2E`). Ghost borders darken to ink. Links get an underline. Rows get `rgba(188,216,213,0.22)`. **No colour shifts, no scale transforms, no shadow growth.** |
| Transitions | 140–220ms, ease. Nothing exceeds 340ms except the section scroll. |
| Reduced motion | `prefers-reduced-motion: reduce` disables `page-enter` and collapses all transition durations to 0.01ms. |

**There are no loading states** — all content is static. The form has no async
state; add one (submitting/disabled/error) when wiring a real endpoint.

---

## State Management

All local; no global store, no data fetching.

| Component | State |
|---|---|
| `App` | Tweaks (`heroVariant`, `typePairing`, `accent`, `density`) — persisted by the host, not by the app |
| `Nav` | `sheet` (mobile open), `scrolled` |
| `CompareSlider` | `pos` (2–98), `dragging` ref |
| `Evidence` | `envFilter`, `indFilter`, `expanded`, `showAll` — seeded from `?id=` |
| `CaseCard` | `copied` |
| `Accordion` | `open` index |
| `ROIEstimator` | `p`, `vGo`, `vNo`, `cost` |
| `Applications` | `active` panel id |
| `About`/`Contact` | `values` object, `errors` object, `sent` |
| `FAQ` | `query` |

**Route model:** `RS` is a small module holding `route`, `params`, and a
subscriber set; `useRoute()` force-renders on change. In a real framework this
becomes the router — do not port `RS`.

---

## Design Tokens

### Colour

| Token | Hex | Use |
|---|---|---|
| `--navy` | `#17242D` | Text, nav, CTA bands, footer |
| `--slate` | `#687E7C` | Secondary text, labels, rules |
| `--red` | `#FF3241` | Primary buttons; one highlight per screen |
| `--teal` | `#107E7D` | Links, chips, honesty rule, focus rings |
| `--mint` | `#BCD8D5` | Caveat rule, selection, soft fills |
| `--paper` | `#FFFEF6` | Page background |
| `--band` | `#F4F7F3` | Alternating section background |
| `--band-deep` | `#EDF3EF` | Second band tint |
| `--ink-70` | `rgba(23,36,45,0.70)` | Body text |
| `--ink-55` | `rgba(23,36,45,0.55)` | Caveats, muted |
| `--rule` | `rgba(23,36,45,0.16)` | Hairlines |
| `--rule-soft` | `rgba(23,36,45,0.09)` | Table rows |
| `--rule-strong` | `rgba(23,36,45,0.34)` | Ghost button borders |
| red text | `#C41724` | Error text, negative figures (for contrast — `#FF3241` fails AA on paper) |

`::selection` is mint on navy.

### Typography

| Role | Family | Weights | Tracking |
|---|---|---|---|
| Display / headings | **Source Serif 4** (self-hosted TTF) | 300, 400, 500, 600 + italic 400 | `-0.028em` at H1, `-0.018em` at H2, `-0.01em` at H3 |
| Body / UI | **Public Sans** | 400, 500, 600 | `0.005em` |
| Labels / data | **IBM Plex Mono** | 400, 500 | `0.09em`–`0.14em`, uppercase, tabular numerals |

```css
--t-h1: clamp(2.6rem, 6.1vw, 5.5rem);
--t-h2: clamp(1.9rem, 3.3vw, 3rem);
--t-h3: clamp(1.3rem, 1.9vw, 1.72rem);
--t-body: 1.0625rem;      /* 17px */
--t-lede: clamp(1.0625rem, 1.42vw, 1.36rem);
```

`h1` line-height **0.98**, `h2` **1.06**, `h3` **1.18**, body **1.6–1.68**.
Headings and paragraphs both carry `text-wrap: balance` / `pretty`.

Two alternative pairings are available via Tweaks (`Journal`, `Broadsheet` —
the latter raises the H1 clamp to `7.2vw`/`6.6rem`). Ship **Journal**.

### Spacing

- Page wrap: max **1340px**, horizontal padding `clamp(1.25rem, 4vw, 4rem)`.
- Narrow column: max 860px.
- Section padding: `calc(6.5rem * var(--density))` — density 0.72 / 1 / 1.28.
- Section tight: `calc(4rem * var(--density))`.
- Gutter label column: **9.5rem**, 2.5rem gap.
- Measures: body `62ch`, lede `44–52ch`.

### Radii

Almost all `0` or `1px`–`2px`. Cards `0`; buttons **2px**; chips **1px**;
inputs **1px**; the comparison knob and stage dots `50%`.

### Shadows

Only three:
- nav dropdown `0 18px 40px -20px rgba(23,36,45,0.3)`
- comparison knob `0 6px 18px -6px rgba(23,36,45,0.4)`
- cards **none** — depth is hairline + tint.

Focus ring: `0 0 0 3px rgba(16,126,125,0.12)` with a teal border.

---

## TBC Markers

Any value the build spec left as `[CONFIRM]` or `[ASSET]` renders as `.tbc`:

> a mono 0.6rem uppercase pill, `#A8121F` text on `rgba(255,50,65,0.07)`,
> 1px **dashed** `rgba(255,50,65,0.55)` border, preceded by a `◆` glyph

They are deliberately conspicuous so nothing ships unresolved. **Implement them
as a real component** (e.g. `<Tbc label="…" />`) with a single source of truth,
so that resolving them is a data change rather than a grep. The full list of
nine open items is on `/references` and in §Open Items below.

---

## Assets

| File | Origin | Status |
|---|---|---|
| `assets/img/micrograph-ground.jpg` | **AI-generated** (Seedream 5.0 Pro) | Placeholder. Replace with licensed Merck / ISS National Lab comparison imagery. Captioned "Illustrative render" on screen. |
| `assets/img/micrograph-orbit.jpg` | **AI-generated** (same prompt family, matched framing) | Placeholder — must be replaced as a **pair** at identical scale/crop, or the entire hero argument breaks. |
| `assets/fonts/SourceSerif-{300,400,500,600,400i}.ttf` | Google Fonts, self-hosted | Production-ready. |
| `assets/fonts/PublicSans-{400,500,600}.ttf` | Google Fonts, self-hosted | Production-ready. |
| `assets/fonts/PlexMono-{400,500}.ttf` | Google Fonts, self-hosted | Production-ready. |
| Logo orb | Inline SVG in `Brand` | Vector, colour-accurate — tighten if brand supplies a master file. |
| `EnvDiagram` schematics | Hand-drawn SVG in JSX | Schematic only. Needs an illustrator for production. |
| Team portraits, partner logos, mission photos | Labelled empty boxes | **To be supplied.** 2 portraits (4:3), 5 advisor logos, ~6 partner logos, 3 mission photos (4:3). |

Do not hotlink stock photography. The spec explicitly bans stock astronauts,
rendered planets and glowing DNA.

---

## Open Items (blocking launch)

1. ADI-Lab flight years, mission types and outcomes (2022, 2024, 2026) and the
   2027 ISS mission name and date
2. MagRise and ADI-Lab specifications tables (13 values across both)
3. Typical durations for MagRise options and orbital missions
4. Analytics in-house vs. partner; partner and provider names and logos
5. RPM ground service status (affects Why Space and Applications)
6. Container-free and vacuum availability through partners, or remove those chips
7. Team bios, founding year, address, ABN, email, response-time promise
8. IP terms, booking terms, announcement policy, whether to publish starting prices
9. Image licences for NASA, ISS National Lab and Merck images

Beyond content, before this is a real site:

- **SEO:** per-page `<title>`, meta description, canonical, OG/Twitter cards.
  Title strings already exist in `js/data.js` (`ROUTE_TITLES`).
- **Schema (not yet implemented):** Organization (all pages), Service
  (MagRise, ADI-Lab), FAQPage (FAQ), Article (each case study). The FAQ page
  contains a `FAQ_GROUPS` array that maps directly to FAQPage `mainEntity`.
- **Forms:** wire the enquiry form to a real endpoint; keep validation and the
  success copy. Do not accept confidential data — the microcopy says so.
- **Analytics:** CTA clicks, form starts, filter usage, ROI estimator
  interactions are all worth instrumenting.

---

## Files

```
design_handoff_researchsat_website/
├─ index.html                 # entry point; head, font/script tags, TWEAK_DEFAULTS
├─ css/site.css               # the entire design system (≈920 lines) — start here
├─ js/
│  ├─ data.js                 # 11 case studies, 18 claims, 37 sources, nav, titles
│  ├─ ui.jsx                  # RS router, Nav, Footer, Section, SourceChip, TBC,
│  │                          #   Accordion, CaseCard, Honesty, CTABand, FigureNote
│  ├─ app.jsx                 # App shell, route map, tweaks wiring, mount
│  ├─ pages-home.jsx          # Home + CompareSlider + both hero variants
│  ├─ pages-whyspace.jsx      # Why Space + EnvDiagram schematics
│  ├─ pages-evidence.jsx      # Evidence + FilterBar + deep linking
│  ├─ pages-services.jsx      # MagRise, ADI-Lab, How It Works, SpecTable
│  ├─ pages-roi.jsx           # ROI + ROIEquation + ROIEstimator
│  ├─ pages-applications.jsx  # Applications tabs + First Mission
│  ├─ pages-about.jsx         # About + Contact (form, validation, success)
│  └─ pages-faq.jsx           # FAQ (+ search), References, NotFound
├─ tweaks_panel.jsx           # design-time tweaks shell — DROP for production
└─ assets/{fonts,img}/
```

**Recommended reading order for the developer:** `css/site.css` first (it is the
system — tokens, then layout primitives, then components), then `js/ui.jsx`
(shared components), then one page file as a worked example of composition,
then `js/data.js` to see the content shape.

**What to drop when recreating:** `tweaks_panel.jsx`, the `RS` router, the
`TWEAK_DEFAULTS` script block and all `data-cc-id` / `data-screen-label`
attributes (design-tooling affordances). Nothing else in the bundle is
prototype-only.
