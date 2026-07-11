import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Entry {
  q: string;
  a: React.ReactNode;
}

const ENTRIES: Entry[] = [
  {
    q: 'How is this different from hiring a normal software agency?',
    a: (
      <>
        An agency quotes you a project and a timeline measured in months. We
        commit to one thing: proving whether your idea works, in about a month,
        with a real working build. What you get at the end is running code and
        an answer — not a proposal for the next phase.
      </>
    ),
  },
  {
    q: 'What happens after the four weeks?',
    a: (
      <>
        You get the working proof of concept and everything behind it — the
        repository, the decisions, the things that did not work and why. If it
        is a go, your own team or another vendor takes it forward. We are not
        trying to lock you into a long contract, and the handover is not a
        negotiation.
      </>
    ),
  },
  {
    q: 'What if the answer is "no, this does not work"?',
    a: (
      <>
        That is a real outcome, not a failure. Finding out in a month — before
        the budget, the hires, and the roadmap are committed — is the entire
        value of the exercise. We would rather tell you no in week four than
        sell you a yes you cannot use in month six.
      </>
    ),
  },
  {
    q: 'Do you only work with certain industries?',
    a: (
      <>
        No. The approach is industry-agnostic. What matters is whether there is
        one specific, testable question about feasibility — something that can
        be answered by building the risky part and looking at the result. If the
        question is really about market appetite rather than feasibility, a
        prototype is the wrong instrument and we will say so.
      </>
    ),
  },
  {
    q: 'What do you need from us to start?',
    a: (
      <>
        A clear problem statement, and access to whoever can answer questions
        quickly. The biggest risk to a four-week timebox is a slow feedback
        loop, not the build itself — a question that waits five days for an
        answer costs more than any technical obstacle we are likely to hit.
      </>
    ),
  },
  {
    q: 'Who actually builds it?',
    a: (
      <>
        Named engineers, not a black-box team. Cem Kalender builds; Ganesh
        Manniesing is the first point of contact for scoping. You can see both
        on the{' '}
        <Link
          to="/professionals"
          className="underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          Professionals page
        </Link>
        .
      </>
    ),
  },
];

export function Faq() {
  // Multiple rows may be open at once — no forced exclusivity.
  const [open, setOpen] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });

  return (
    <section className="sheet mx-auto max-w-4xl px-6 py-16 md:py-20">
      <p className="anno mb-6">§05 — Questions</p>

      <h1 className="font-mono text-head font-bold tracking-[-0.03em]">
        Frequently asked.
      </h1>
      <p className="mt-5 max-w-xl text-lead text-steel">
        If the thing you want to know is not here, ask it on the scoping call —
        it is a conversation, not a sales pitch.
      </p>

      <div className="acc mt-14">
        {ENTRIES.map((e, i) => {
          const isOpen = open.has(i);
          const panelId = `faq-panel-${i}`;
          const btnId = `faq-btn-${i}`;

          return (
            <div key={e.q} className="acc-item">
              <h2>
                <button
                  type="button"
                  id={btnId}
                  className="acc-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                >
                  <span className="acc-q">{e.q}</span>
                  <span className="acc-sign" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h2>

              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="acc-panel"
                hidden={!isOpen}
              >
                {e.a}
              </div>
            </div>
          );
        })}
      </div>

      {/* No top rule here: the accordion already closes with one, and a second
          reads as an empty question row. */}
      <div className="mt-12">
        <a href="/#contact" className="btn-signal inline-block px-7 py-4 text-body">
          Start a scoping call
        </a>
      </div>
    </section>
  );
}
