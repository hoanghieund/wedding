# Wedding Photo-Editorial Mockups Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to execute this plan task-by-task.

**Goal:** Present three photo-led editorial invitation mockups for desktop and mobile, then collect visual feedback and an independent score before any product UI changes.

**Architecture:** One isolated, static HTML/CSS decision board in `.impeccable/mocks/`; no app components, scripts, dependencies, API changes, or edits to production UI. Use factual event copy from `EVENT_DATA`; the hero image is a replaceable placeholder and must not determine the palette.

**Tech Stack:** HTML, CSS, local browser screenshots, OMP `judge_batch` with screenshot inputs.

**Spec:** `docs/superpowers/specs/2026-11-25-wedding-photo-editorial-design.md`

## Global Constraints

- Guests are family/friends using mobile to check schedule, addresses/routes, and RSVP.
- Keep all event facts exact; use the two confirmed Ninh Bình addresses, ceremony times, and real RSVP/map labels.
- The current hero photo is only a placeholder. Do not use it as a visual or palette reference; show a neutral, explicitly replaceable photo slot.
- Preserve the user-pinned photo-led editorial direction; do not add motion in the mockup round.
- Do not modify production source, dependencies, RSVP behavior, API, or deployment.
- Target independent visual score: **at least 90/100**. Mockup/judge timebox: **60 minutes**.
## Direction Contract

- **Product mechanism:** one mobile wedding invitation connects the couple's real story to ceremony timing, two home venues, routes, and RSVP.
- **Audience scene:** family and friends check the event on a phone before the wedding, then use schedule and directions on the day.
- **Cultural home:** Vietnamese wedding copy and confirmed ceremony terms only; no invented regional motifs. The real hero photo is not available yet.
- **World:** user-pinned photo-led editorial, with the sequence of a ceremony program booklet and wayfinding clarity. Placeholder image stays neutral; palette is independent.
- **First viewport:** names, 6 December 2026 date, invitation line, RSVP action, and a large replaceable photo area; photo must not sit under a heavy text overlay.
- **Visitor path:** invitation → schedule → both homes and map links → story/gallery → RSVP and remaining details.
- **Signature interaction:** RSVP CTA jumps to the existing RSVP section; no new interaction or motion in this mockup round.
- **Cross-surface reach:** use the same editorial grid and section labels across schedule, venues, routes, and RSVP.
- **Honest risk:** without real photos, final crop and image/text balance remain unverified; do not claim the mockup settles them.
Category rut excluded from the seven candidates: a dark full-screen couple photo with centered script names/countdown and repeated cards. Predictable opposite also excluded: pastel bento tiles with generic cursive.


Grounded candidates, ordered by resonance: (1) family photo-essay spread, using real couple images when provided; (2) travel-journal sequence, grounded in the confirmed Japan/long-distance story; (3) ceremony program booklet, making the actual event order and two venues easy to follow; (4) wayfinding/map signage; (5) family correspondence; (6) banquet menu/place-setting system; (7) wedding stationery suite. These span photography, publishing, wayfinding, correspondence, and hospitality.

Seed challenge decisions use only audience identification and product clarity. The roll's third grounded candidate is the ceremony-program booklet; the user's photo-editorial choice takes precedence, so the booklet supplies sequence, not a replacement visual identity. Acetate manual (low identification, high clarity), boarding-pass board (low identification, high clarity), metro diagram (low identification, high clarity), and Crouwel grid (lower identification, higher clarity) are competitive. Darkroom exposure record and dense event-catalog grid lose on both axes and are declined.
Raised — Darkroom exposure record: separate text from imagery and enforce contrast-first reading.
Raised — Event-catalog grid: group the small gallery consistently without turning it into a dense catalog.
No challenger changes the pinned visual identity or invents event data.


## Review Focus

- Vietnamese couple names and long copy at 390px: inspect for clipping and broken wrapping.
- Two venues and distinct schedules: verify labels, times, and addresses against `EVENT_DATA`.
- Photo slot: verify it cannot be mistaken for real wedding imagery.
- RSVP and map actions: verify they are visible, understandable, and keyboard-focusable.
- Text on every palette: verify at least 4.5:1 contrast; no motion in this round.

---

### Task 1: Build the isolated comparison board

**Files:**
- Create: `.impeccable/mocks/wedding-photo-editorial/comparison.html`

**Interfaces:**
- Consumes: approved photo-led editorial spec and confirmed values in `src/lib/constants/event-data.ts`.
- Produces: one standalone comparison page with three distinct editorial compositions, each including a replaceable photo slot, names/date/RSVP, schedule, both venues and map actions.

- [ ] Create three equal-salience options: split editorial spread; invitation-cover with an ordered ceremony program; and route-led photo folio. Vary layout/type/palette as coherent concepts; none may derive color from the placeholder.
- [ ] Show all three concepts side-by-side at 1440px. Add fragment links `#option-a`, `#option-b`, `#option-c` that expand one concept to full viewport for standalone desktop/mobile inspection.
- [ ] At 390px, stack the comparison cards and keep each option reachable and legible without horizontal clipping.
- [ ] Serve locally with `rtk python3 -m http.server 4173 --directory .impeccable/mocks` and open `/wedding-photo-editorial/comparison.html` in a new browser tab.

### Task 2: Inspect and capture evidence

**Files:**
- Create: `.impeccable/mocks/wedding-photo-editorial/evidence/` screenshots for each option at 1440px and 390px.

- [ ] Capture each option at desktop 1440px and mobile 390px; verify each capture shows the named option, correct facts, and no clipping or loading state.
- [ ] Record any visible defect against the relevant screenshot; do not change product code.

### Task 3: Independent visual judgment and user approval

**Files:**
- No production files. Keep screenshots beside the mockup.

- [ ] Submit the six screenshots and a zero-context brief to `judge_batch`; score visual distinction, information clarity, mobile usability, and placeholder honesty on a 0–100 scale. Require at least 90/100; revise once if below target, within the 60-minute timebox.
- [ ] Present the three screenshots, judge evidence, and reference links; collect the user's chosen option and specific visual annotation.
- [ ] Update the spec with the chosen screenshot, annotation, score, and acceptance. Stop before source changes until the user approves the chosen mockup.
