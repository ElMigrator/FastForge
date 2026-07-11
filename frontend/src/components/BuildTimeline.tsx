interface Milestone {
  /** Position along the dimension line, as a percentage of its length. */
  at: number;
  when: string;
  what: string;
  decision?: boolean;
}

const MILESTONES: Milestone[] = [
  { at: 0, when: 'DAY 0', what: 'Scoping call' },
  { at: 33, when: 'WEEK 1', what: 'Riskiest part first' },
  { at: 66, when: 'WEEK 3', what: 'Working build' },
  { at: 100, when: 'WEEK 4', what: 'Go / no-go', decision: true },
];

/**
 * FIG. A — the engagement drawn as a dimension line.
 *
 * Rendered as an ordered list so the drawing is also a legible sequence for
 * screen readers; visual placement is layered on top in CSS. Position along the
 * line comes from --at, which only the desktop rules read — below 640px the
 * same list becomes a vertical dimension line (see .fig-* in index.css).
 */
export function BuildTimeline() {
  return (
    <figure className="fig">
      <figcaption className="anno mb-5">Fig. A — Engagement timeline</figcaption>

      <ol className="fig-track">
        <div className="fig-line" aria-hidden="true" />

        {MILESTONES.map((m, i) => {
          const edge = m.at === 0 ? 'start' : m.at === 100 ? 'end' : undefined;
          return (
            <li
              key={m.when}
              className="fig-mark"
              data-edge={edge}
              style={
                {
                  '--at': `${m.at}%`,
                  '--i': i,
                } as React.CSSProperties
              }
            >
              <span className="fig-stem" aria-hidden="true" />
              {m.decision && <span className="fig-dot" aria-hidden="true" />}
              <div className="fig-when">{m.when}</div>
              <div className="fig-what">{m.what}</div>
              {m.decision && <span className="fig-badge">DECISION POINT</span>}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
