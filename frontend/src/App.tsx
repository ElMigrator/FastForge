import { useState, type FormEvent } from 'react';
import { BuildTimeline } from './components/BuildTimeline';

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormStatus {
  type: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}

/**
 * FastAPI returns 422 validation errors as a list of objects, and other errors
 * as a plain string. Flatten both to a sentence — rendering the raw list would
 * throw ("objects are not valid as a React child").
 */
function readError(detail: unknown): string | null {
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) {
    const fields = detail
      .map((d) => (Array.isArray(d?.loc) ? d.loc[d.loc.length - 1] : null))
      .filter(Boolean);
    if (fields.length) {
      return `Check these fields and send again: ${fields.join(', ')}.`;
    }
  }
  return null;
}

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

function App() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<FormStatus>({ type: 'idle' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormStatus({ type: 'loading' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus({
          type: 'success',
          message:
            'Received. You will get a reply within one business day with times for a 30-minute call.',
        });
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        const body = await response.json().catch(() => null);
        setFormStatus({
          type: 'error',
          message:
            readError(body?.detail) ??
            `The server rejected that (${response.status}). Send it again, or write to hello@fastforge.dev.`,
        });
      }
    } catch {
      setFormStatus({
        type: 'error',
        message:
          'That did not reach the server. Check your connection and send again — nothing was saved.',
      });
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Masthead, set like a drawing sheet's title block */}
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between px-6 py-5">
          <span className="font-mono text-body font-bold tracking-[0.18em]">
            FASTFORGE
          </span>
          <a
            href="#contact"
            className="anno underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            Start a scoping call
          </a>
        </div>
      </header>

      <main>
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
            weeks you know whether it holds — before you commit a year and a
            team to it.
          </p>

          <div className="mt-8">
            <a
              href="#contact"
              className="btn-signal inline-block px-7 py-4 text-body"
            >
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
            </div>
            <div className="space-y-6 text-body text-steel">
              <p>
                The usual path is a long contract, a large budget, and a
                feasibility answer that arrives after both are spent. By then
                the honest answer is unwelcome, so it tends not to get said.
              </p>
              <p>
                A four-week timebox changes the incentive. It is cheap enough to
                be wrong. That is the entire point: we would rather hand you a
                no in week four than a yes you cannot use in month six.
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
        <section
          id="contact"
          className="sheet border-t border-line bg-paper"
        >
          <div className="mx-auto max-w-2xl px-6 py-20 md:py-24">
            <p className="anno mb-8">§04 — Scoping call</p>
            <h2 className="font-mono text-title font-bold tracking-[-0.02em] md:text-head">
              Tell us what has to work.
            </h2>
            <p className="mt-5 text-body text-steel">
              One paragraph is plenty. The more precisely you can state the
              thing you are unsure about, the more useful the call will be.
            </p>

            <form onSubmit={handleSubmit} className="mt-12 space-y-7" noValidate>
              <div>
                <label htmlFor="name" className="anno mb-2 block">
                  Name <span className="text-ink">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="email" className="anno mb-2 block">
                  Email <span className="text-ink">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="company" className="anno mb-2 block">
                  Company <span className="normal-case">(optional)</span>
                </label>
                <input
                  type="text"
                  id="company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="message" className="anno mb-2 block">
                  What has to work <span className="text-ink">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="field resize-none"
                />
              </div>

              {/* Status is announced, not just shown. */}
              <div aria-live="polite">
                {formStatus.type === 'success' && (
                  <p className="border-l-2 border-signal bg-paper py-2 pl-4 text-body text-ink">
                    {formStatus.message}
                  </p>
                )}
                {formStatus.type === 'error' && (
                  <p className="border-l-2 border-ink bg-paper py-2 pl-4 text-body text-ink">
                    {formStatus.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={formStatus.type === 'loading'}
                className="btn-signal w-full px-7 py-4 text-body sm:w-auto"
              >
                {formStatus.type === 'loading'
                  ? 'Sending…'
                  : 'Send and book a call'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="anno">Fastforge — Prototyping consultancy</span>
          <span className="anno">© 2026 — Rev. A</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
