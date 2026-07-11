# Follow-up prompt for Claude Code — elevate the frontend

The current site works but looks like a generic startup template. Rebuild the visual design with a specific, deliberate direction — not a "modern SaaS landing page" default. Follow this design system exactly rather than improvising a different one.

## Concept

Fastforge's whole pitch is: we build the real, working thing fast, so you know if it works before you bet the farm. The visual language should come from the world of engineering drafts and fabrication, not generic "startup gradient" design — think technical drawings, machine shop markings, blueprint annotation, not sci-fi/neon "AI product" clichés.

## Design tokens

**Color** (use these exact hex values, don't substitute a "similar" palette):
- `--ink: #1A1D1F` — near-black, primary text and backgrounds in dark sections
- `--paper: #F6F4EF` — warm off-white, NOT the common AI-cliché cream (#F4F1EA) — keep this slightly cooler/greyer
- `--steel: #4B5A61` — muted blue-grey, secondary text and borders
- `--signal: #FF5A1F` — the one accent color, a hot safety-orange (like a machine-shop hazard marking, not a soft terracotta and not a neon accent). Use sparingly: one CTA, one underline, one highlight per screen.
- `--line: #C9C2B4` — hairline rule color for the blueprint-style grid/annotations

**Typography:**
- Display face: a monospace or semi-mono technical face (e.g. "JetBrains Mono," "IBM Plex Mono," or "Space Mono") for headlines — reinforces "engineering," not decoration. Used at large size with tight tracking.
- Body face: a clean grotesque sans (e.g. "Inter" or "IBM Plex Sans") for readability — don't set body copy in mono, it hurts legibility at length.
- Set a real type scale (e.g. 14/16/20/28/44/72px) and use it consistently — no ad hoc font sizes.

**Layout:**
- Groun​d the page in a visible technical-drawing motif: thin hairline rules (`--line`) marking section boundaries, small corner tick-marks or crop-marks at section edges, coordinate-style labels (e.g. small mono-set annotations like `§01`, `FIG. A`) used only where they carry real meaning — don't force numbering onto content that isn't sequential.
- Generous whitespace between sections; don't cram.

**Signature element (the one memorable thing on this page):**
Build a small interactive "build timeline" component in the hero or "how it works" section — a horizontal ruler/timeline (styled like a technical drawing's dimension line, with tick marks) showing the actual claim: Day 0 → Week 4, with the PoC decision point marked. This is the one place to spend visual boldness. Keep everything else quiet and disciplined around it.

## Motion

- One deliberate entrance sequence on page load for the hero (e.g. the timeline "drawing itself" in, ruler ticks appearing left to right) — not scattered fade-ins on every element.
- Subtle hover states on the CTA and nav only. No parallax, no scroll-jacking, no decorative floating shapes.
- Respect `prefers-reduced-motion` — disable the entrance animation for users who have it set.

## Copy direction

Write real copy grounded in the positioning below, not filler:
- Headline should state the actual claim (weeks not months, working PoC not a deck) rather than a vague "innovate faster" tagline.
- Section on "how it works" should describe 2–3 real steps in plain, active language (what the client does, what Fastforge does) — no jargon like "leverage synergies."
- Button labels are literal actions ("Start a scoping call," not "Get started" or "Learn more").
- Error/empty/success states on the contact form should be written in the interface's voice — direct, no apology, tells the person what happened and what to do next.

## Accessibility and quality floor (non-negotiable, don't skip even though it's a prototype)

- Visible keyboard focus states on every interactive element (don't just suppress the default outline without replacing it).
- Color contrast: verify `--signal` on `--paper` and `--ink` on `--paper` both pass WCAG AA for body text size.
- Fully responsive down to a 375px-wide mobile viewport — the hero timeline component especially needs a mobile layout, not just a squeezed desktop version.

## Process

Before writing code: briefly restate the token system above in your own words to confirm you're not drifting back toward a generic template, then build. Take a screenshot of the result and self-critique it against this brief — specifically check you haven't reintroduced a cream-background/serif/terracotta look or a plain neon-on-black look, since those are the default failure modes here.