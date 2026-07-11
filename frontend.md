# Follow-up prompt for Claude Code — interactive timeline, FAQ, Professionals page

Three additions to the existing Fastforge site. Keep the established design tokens (ink/paper/steel/signal/line palette, mono display + grotesque body, blueprint/technical-drawing motif) consistent across all new pages — don't introduce a different visual language for the new pages.

## 1. Interactive timeline stage pop-ups

The hero/how-it-works timeline (Day 0 → Week 4 ruler component) needs each stage marker to be clickable:

- Each tick/stage on the timeline is a real interactive element (button or equivalent, not a div with an onClick — must be keyboard-reachable and screen-reader announced as a button).
- Clicking (or pressing Enter/Space when focused) opens a popup/tooltip-style panel anchored near that stage, containing a short explanation of what happens at that stage.
- Content per stage (write real copy, adjust stage count/timing to match whatever timeline currently exists, this is the substance not exact wording):
  - **Day 0 — Scoping call**: We sit down with you, figure out the one thing that needs proving, and agree what "working" looks like before any code gets written.
  - **Week 1 — Build starts**: We start building the real thing — not a slide deck, not a mockup. If it's a data pipeline, it moves real data. If it's an AI agent, it makes real decisions.
  - **Week 2-3 — Working build**: You get a working version to actually use, not a demo video. Feedback goes straight back into the build.
  - **Week 4 — Decision point**: You have a working proof-of-concept and a clear yes/no on feasibility. If it's a yes, your own engineers take it from here.
- Only one popup open at a time — opening a new one closes the previous.
- Clicking outside the popup, or pressing Escape, closes it.
- On mobile, this should not rely on hover at all — tap to open, tap elsewhere or an explicit close button to dismiss.
- Popup styling should extend the blueprint motif (e.g. styled like a callout/annotation leader-line pointing to the stage it belongs to, hairline border, `§` or `FIG.`-style label if that fits how the rest of the site uses those marks) — not a generic rounded card with a drop shadow.

## 2. FAQ page

New route: `/faq`. Same nav-accessible as other pages. Use an accordion pattern (question rows that expand on click, one or multiple open at once — multiple-open is fine, don't force accordion-exclusivity that isn't asked for). Keyboard-operable, visible focus states.

Write real FAQ content (adjust/expand as fits, this is a starting set):

- **How is this different from hiring a normal software agency?** A normal agency quotes a project and a timeline measured in months. We commit to one thing: proving whether your idea works, in about a month, with a real working build — not a proposal.
- **What happens after the four weeks?** You get the working proof-of-concept and everything behind it. If it's a go, your own team (or another vendor) takes it forward — we're not trying to lock you into a long contract.
- **What if the answer is "no, this doesn't work"?** That's a real outcome, not a failure. Finding out in a month, before a bigger commitment, is the entire value.
- **Do you only work with certain industries?** No — the approach is industry-agnostic; what matters is whether there's one specific, testable question about feasibility.
- **What do you need from us to start?** A clear problem statement and access to whoever can answer questions fast — the biggest risk to the timeline is slow feedback loops, not the build itself.
- **Who actually builds it?** [Adjust to reality] — named engineers, not a black-box team; see the Professionals page.

## 3. Professionals page

New route: `/professionals` (or `/team`, pick one and keep nav wording consistent with the route). Two profiles, same visual card/module style, consistent with the rest of the design system (not a generic "team grid with circular headshots" — treat these as more like technical spec sheets/dossiers than social-media-style bios, in keeping with the blueprint aesthetic).

**Cem Kalender**
Role: Founder / Engineer.
Bio content to include (write in the site's established voice — direct, no fluff):
- DevOps engineer background in financial institutions — comfortable with the compliance, reliability, and security bar that regulated environments demand, which is a different discipline from typical startup speed.
- Consultancy experience — has sat on the client side of exactly the "six-month, expensive, uncertain outcome" problem this company exists to fix.
- AI engineer — hands-on building with modern AI tooling and agentic systems, not just prompting a chatbot.
- Tie these three together explicitly: the combination is what makes a fast, working prototype possible without cutting corners on reliability.

**Ganesh Manniesing**
Role: Sales Executive / point of contact for new engagements.
Bio content: write a short, professional pitch — direct and credible, not over-the-top marketing language. Cover: he's the first point of contact for scoping a project, understanding what a prospective client actually needs proven, and getting a scoping call on the calendar. Keep it two to three sentences, plain language, no superlative-stacking ("world-class," "unparalleled," etc. — the site's whole voice rejects that kind of language, so his bio shouldn't either).
Include a visible contact method (email placeholder, e.g. `ganesh@fastforge.[tld]`, or a "Book a scoping call" CTA reusing the same button component as the homepage).

## Consistency checks before finishing

- Nav updates to include FAQ and Professionals on all pages, not just new ones.
- Confirm color contrast and keyboard focus states carry over to the new interactive popups and accordion (this was a stated requirement earlier — don't regress it).
- Take a screenshot of the timeline pop-up open, the FAQ page, and the Professionals page, and self-check each against the established design tokens before calling this done.