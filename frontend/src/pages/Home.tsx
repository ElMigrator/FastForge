import { Link } from 'react-router-dom';
import { BuildTimeline } from '../components/BuildTimeline';
import { ContactForm } from '../components/ContactForm';

const STEPS = [
  {
    n: '01',
    title: 'You bring the question',
    lede: 'Not a spec — the thing you need to know.',
    body: 'On a 30-minute call we find the one question that decides whether this is worth building. Usually it is technical: can it hit that latency, can it read those documents, will it hold at that volume.',
  },
  {
    n: '02',
    title: 'We build the risky part first',
    lede: 'Four weeks, fixed. No change orders.',
    body: 'We go straight at whatever is most likely to fail, because a prototype that dodges the hard part tells you nothing. You see it running each week — not a status deck.',
  },
  {
    n: '03',
    title: 'You get a verdict and the code',
    lede: 'Including the verdict you did not want.',
    body: 'At week four you have a working proof of concept, an honest read on feasibility, and the repository. If the answer is no, you have spent four weeks instead of six months finding out.',
  },
];

export function Home() {
  return (
    <>
      {/* §01 — Hero */}
      <section className="sheet mx-auto max-w-6xl px-6 py-14 md:py-16">
        <p className="anno mb-6">§01 — Proposition</p>

        <h1 className="max-w-4xl font-mono text-head font-bold tracking-[-0.03em] md:text-display">
          A working prototype in four weeks.
        </h1>
        <p className="mt-3 font-mono text-title font-bold tracking-[-0.02em] text-steel md:text-head">
          Not a deck in six months.
        </p>

        <p className="mt-7 max-w-xl text-lead text-steel">
          We build the part of your idea most likely to fail, first. In four
          weeks you know whether it holds — before you commit a year and a team
          to it.
        </p>

        <div className="mt-8">
          <a href="#contact" className="btn-signal inline-block px-7 py-4 text-body">
            Start a scoping call
          </a>
        </div>

        {/* The one place to spend boldness */}
        <div className="mt-16">
          <BuildTimeline />
        </div>
      </section>

      {/* §02 — Method, on the dark ground */}
      <section className="sheet sheet-dark border-y border-line bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <p className="anno mb-8 text-line">§02 — Method</p>
          <h2 className="max-w-3xl font-mono text-title font-bold tracking-[-0.02em] md:text-head">
            Three steps. No discovery phase.
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            {STEPS.map((s) => (
              <div key={s.n} className="border-t border-steel pt-5">
                {/* Deliberately not signal: the accent is spent on the CTA
                    and the decision point. Line on ink is 9.46:1. */}
                <div className="anno text-line">{s.n}</div>
                <h3 className="mt-4 font-mono text-lead font-bold tracking-[-0.01em]">
                  {s.title}
                </h3>
                <p className="mt-2 text-body font-medium">{s.lede}</p>
                {/* steel on ink is 2.37:1 — too low for text, so body copy
                    stays paper at a reduced weight rather than going grey. */}
                <p className="mt-4 text-note text-paper/75">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §03 — The arithmetic */}
      <section className="sheet mx-auto max-w-6xl px-6 py-20 md:py-24">
        <p className="anno mb-8">§03 — The arithmetic</p>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-mono text-title font-bold tracking-[-0.02em] md:text-head">
              Six months of build is an expensive way to ask a question.
            </h2>
            <p className="mt-8 text-body text-steel">
              Still deciding whether this fits?{' '}
              <Link
                to="/faq"
                className="underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                Read the FAQ
              </Link>
              , or see{' '}
              <Link
                to="/professionals"
                className="underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                who actually builds it
              </Link>
              .
            </p>
          </div>
          <div className="space-y-6 text-body text-steel">
            <p>
              The usual path is a long contract, a large budget, and a
              feasibility answer that arrives after both are spent. By then the
              honest answer is unwelcome, so it tends not to get said.
            </p>
            <p>
              A four-week timebox changes the incentive. It is cheap enough to
              be wrong. That is the entire point: we would rather hand you a no
              in week four than a yes you cannot use in month six.
            </p>
            <dl className="grid grid-cols-2 gap-px border border-line bg-line">
              <div className="bg-paper p-5">
                <dt className="anno">Timebox</dt>
                <dd className="mt-2 font-mono text-title font-bold text-ink">
                  4 weeks
                </dd>
              </div>
              <div className="bg-paper p-5">
                <dt className="anno">Deliverable</dt>
                <dd className="mt-2 font-mono text-title font-bold text-ink">
                  Running code
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* §04 — Contact */}
      <section id="contact" className="sheet border-t border-line bg-paper">
        <div className="mx-auto max-w-2xl px-6 py-20 md:py-24">
          <p className="anno mb-8">§04 — Scoping call</p>
          <h2 className="font-mono text-title font-bold tracking-[-0.02em] md:text-head">
            Tell us what has to work.
          </h2>
          <p className="mt-5 text-body text-steel">
            One paragraph is plenty. The more precisely you can state the thing
            you are unsure about, the more useful the call will be.
          </p>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
