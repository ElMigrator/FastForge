import { useEffect, useRef, useState } from 'react';

interface Stage {
  /** Position along the dimension line, as a percentage of its length. */
  at: number;
  when: string;
  what: string;
  detail: string;
  decision?: boolean;
}

const STAGES: Stage[] = [
  {
    at: 0,
    when: 'DAY 0',
    what: 'Scoping call',
    detail:
      'We sit down with you, work out the one thing that has to be proven, and agree what "working" means — before any code gets written.',
  },
  {
    at: 33,
    when: 'WEEK 1',
    what: 'Build starts',
    detail:
      'We start building the real thing — not a slide deck, not a mockup — and we go at the riskiest part first. If it is a data pipeline, it moves real data. If it is an agent, it makes real decisions.',
  },
  {
    at: 66,
    when: 'WEEK 2–3',
    what: 'Working build',
    detail:
      'You get a working version to use yourself, not a demo video. What you send back goes straight into the build.',
  },
  {
    at: 100,
    when: 'WEEK 4',
    what: 'Decision point',
    detail:
      'You have a working proof of concept and a clear yes or no on feasibility. If it is a yes, your own engineers take it from here.',
    decision: true,
  },
];

/**
 * FIG. A — the engagement drawn as a dimension line.
 *
 * Each stage is a real <button> (keyboard-reachable, announced as a button)
 * that discloses a callout anchored to its tick. One open at a time; Escape or
 * a click outside the figure closes it. No hover dependency, so tap works.
 *
 * Rendered as an <ol> so the drawing is also a legible sequence for screen
 * readers. Position along the line comes from --at, which only the desktop
 * rules read — below 640px the same list becomes a vertical dimension line and
 * the callouts open inline beneath their stage (see .fig-* in index.css).
 */
export function BuildTimeline() {
  const [open, setOpen] = useState<number | null>(null);
  const figRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null);
        // Return focus to the stage that was open, rather than dropping it.
        figRef.current
          ?.querySelector<HTMLButtonElement>(`[data-stage="${open}"] .fig-btn`)
          ?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!figRef.current?.contains(e.target as Node)) setOpen(null);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <figure className="fig" ref={figRef}>
      <figcaption className="anno mb-5">
        Fig. A — Engagement timeline
        {/* No opacity dimming here: steel is 6.51:1, but at 70% it drops to
            3.3:1 and fails AA. */}
        <span className="ml-2 normal-case tracking-normal">
          (select a stage)
        </span>
      </figcaption>

      <ol className={`fig-track${open !== null ? ' is-open' : ''}`}>
        <div className="fig-line" aria-hidden="true" />

        {STAGES.map((s, i) => {
          const edge = s.at === 0 ? 'start' : s.at === 100 ? 'end' : undefined;
          const isOpen = open === i;
          const panelId = `fig-a-${i}`;

          return (
            <li
              key={s.when}
              className="fig-mark"
              data-stage={i}
              data-edge={edge}
              style={{ '--at': `${s.at}%`, '--i': i } as React.CSSProperties}
            >
              <span className="fig-stem" aria-hidden="true" />
              {s.decision && <span className="fig-dot" aria-hidden="true" />}

              <button
                type="button"
                className="fig-btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="fig-when">{s.when}</span>
                <span className="fig-what">{s.what}</span>
              </button>

              {s.decision && <span className="fig-badge">DECISION POINT</span>}

              <div id={panelId} className="fig-panel" hidden={!isOpen}>
                <div className="fig-panel-head">
                  <span className="anno">
                    Fig. A.{i + 1} — {s.when}
                  </span>
                  <button
                    type="button"
                    className="fig-close"
                    onClick={() => {
                      setOpen(null);
                      figRef.current
                        ?.querySelector<HTMLButtonElement>(
                          `[data-stage="${i}"] .fig-btn`,
                        )
                        ?.focus();
                    }}
                  >
                    <span aria-hidden="true">×</span>
                    <span className="sr-only">Close {s.when} callout</span>
                  </button>
                </div>
                <p className="fig-panel-body">{s.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
