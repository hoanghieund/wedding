# Chart

Stack: Next.js 16.2.4 (App Router), React 19.2.4, Tailwind CSS v4, TypeScript
Platforms: web (mobile-first, light theme only)
Visits: on

## Top tasks
1. Check wedding schedule, two-house venue details, and Google Maps directions — starts on / (Hero -> QuickFactsBand -> #schedule / #venue)
2. Submit wedding RSVP (name, status, guest count, message) — starts on / (#hero CTA or FloatingControls -> #rsvp)

## Users and context
Family, friends, and relatives of Hoàng Hiếu & Kim Liên, mostly on phones before the wedding to plan travel and RSVP, and on the wedding day for schedule and directions.

## Brand
- Color: #f7f8f3 (paper bg), #26352e (ink), #58645d (muted), #65744f (olive accent), #d9ded5 (photo-slot), #d3d9d1 (border) — from DESIGN.md ("Ceremony Folio") and src/app/globals.css
- Type: Palatino Linotype / Palatino / Georgia (display headings, names) and Arial / Helvetica (body copy), system fonts only — from DESIGN.md and src/app/globals.css
- Keep: Light-paper Ceremony Folio editorial layout with 0px sharp corners, 1px hairline dividers, no glow/glassmorphism/card bloat, and the H&K monogram panel on HeroSection until an official portrait is approved
- Style: none (custom Ceremony Folio defined in DESIGN.md)

## Accepted
- Hero monogram panel (HeroSection.tsx): flat #d9ded5 H&K panel stays until an approved wedding portrait replaces it (DESIGN.md & user, 2026-12-15)
- Light-only theme (globals.css): single `color-scheme: light` paper surface kept with no dark theme (DESIGN.md & user, 2026-12-15)
- System fonts (Palatino / Arial): intentional local font stack without external font requests (DESIGN.md, 2026-11-12)

## Off limits
- src/lib/constants/event-data.ts (event facts): confirmed names, dates, schedule, venue addresses/coordinates, bank details, and FAQ/travel facts must stay unchanged
- src/app/api/rsvp/route.ts & src/lib/google-sheets.ts: RSVP API endpoint and Google Sheets persistence logic
- src/lib/rsvp.ts: RSVP payload validation and Google Sheet row formatting
