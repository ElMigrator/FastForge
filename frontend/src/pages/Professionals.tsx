interface Spec {
  label: string;
  value: React.ReactNode;
}

interface Person {
  plate: string;
  name: string;
  role: string;
  specs: Spec[];
}

const PEOPLE: Person[] = [
  {
    plate: 'Plate 01',
    name: 'Cem Kalender',
    role: 'Founder / Engineer',
    specs: [
      {
        label: 'Reliability',
        value:
          'DevOps engineer in financial institutions. Regulated environments set a compliance, reliability, and security bar that has to be met whether or not the deadline is close — a different discipline from startup speed, and one that does not unlearn itself.',
      },
      {
        label: 'Consultancy',
        value:
          'Has sat on the client side of the six-month contract with the expensive, uncertain outcome. Fastforge exists because that experience is worth not repeating — the problem is familiar from the buyer’s chair, not just the vendor’s.',
      },
      {
        label: 'AI engineering',
        value:
          'Hands-on with modern AI tooling and agentic systems — building them, not prompting a chatbot and calling it a product. That means knowing where these systems actually break, which is usually not where the demo suggests.',
      },
      {
        label: 'The combination',
        value:
          'Speed on its own is easy to sell and easy to regret. The point of these three together is that a prototype can be built fast and still be honest about reliability: built quickly, judged against the bar a regulated system would have to clear.',
      },
    ],
  },
  {
    plate: 'Plate 02',
    name: 'Ganesh Manniesing',
    role: 'Sales Executive',
    specs: [
      {
        label: 'First contact',
        value:
          'Ganesh is who you talk to first. His job on that call is to work out what you actually need proven — and to say so plainly if a four-week prototype is the wrong tool for it.',
      },
      {
        label: 'What he does',
        value:
          'He scopes the engagement, agrees what "working" will mean before anything is built, and gets the scoping call on the calendar. No pipeline theatre, no follow-up sequence.',
      },
      {
        label: 'Reach him',
        value: (
          <a
            href="mailto:ganesh@fastforge.dev"
            className="font-mono underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            ganesh@fastforge.dev
          </a>
        ),
      },
    ],
  },
];

export function Professionals() {
  return (
    <section className="sheet mx-auto max-w-4xl px-6 py-16 md:py-20">
      <p className="anno mb-6">§06 — Professionals</p>

      <h1 className="font-mono text-head font-bold tracking-[-0.03em]">
        Who you actually get.
      </h1>
      <p className="mt-5 max-w-xl text-lead text-steel">
        Two people, named. Not a resourcing pool, and not a pitch team who hand
        you off to someone else once the contract is signed.
      </p>

      <div className="mt-14 space-y-12">
        {PEOPLE.map((p) => (
          <article key={p.name} className="dossier">
            <header className="dossier-head">
              <div>
                <p className="anno text-line">{p.plate}</p>
                <h2 className="mt-1 font-mono text-title font-bold tracking-[-0.02em]">
                  {p.name}
                </h2>
              </div>
              <p className="anno text-line">{p.role}</p>
            </header>

            <dl className="dossier-body">
              {p.specs.map((s) => (
                <div key={s.label} className="spec-row">
                  <dt className="anno">{s.label}</dt>
                  <dd className="spec-val">{s.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-10">
        <a href="/#contact" className="btn-signal inline-block px-7 py-4 text-body">
          Book a scoping call
        </a>
      </div>
    </section>
  );
}
