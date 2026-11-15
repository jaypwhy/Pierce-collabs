import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Pierce Collabs — Project Home Key" }] }),
  component: Home,
});

const nav = [
  { to: "/art", label: "Art studio" },
  { to: "/sip-drip", label: "Sip Drip" },
  { to: "/press-pay", label: "Press Pay Btn" },
  { to: "/balance", label: "Balance" },
  { to: "/network", label: "Network" },
] as const;

const cards = [
  {
    status: "Live",
    title: "Resource Navigator",
    body: "29 verified free-resource entries for unsheltered and housing-insecure San Diegans — housing, health, food & hygiene, income, transit — sources and check dates on every entry.",
  },
  {
    status: "Live",
    title: "Studies & Case Studies",
    body: "Cited evidence base — housing-first results, cash-transfer pilots, fidelity anchors — plus \u201Cseven ways to live\u201D case studies with honest strengths and limits.",
  },
  {
    status: "Live",
    title: "An Open Door",
    body: "The public front door: seven doors, a paths calculator, safety resources with check dates, and \u201CAsk about a grant\u201D in plain language.",
  },
  {
    status: "Live",
    title: "Living Developments & Opportunities",
    body: "Homes that grow around you: fixed phase order, inspection checkpoints, protections in the construction checklist, five transparent funding channels, and three ways to live — tenant, family, cohousing.",
  },
  {
    status: "R&D",
    title: "Seed Program",
    body: "Phase 0 design: 12 starter seed cohorts (5\u201325 participants) in three gated waves, six-pillar system, wellness animals built in, partner-first rollout.",
  },
  {
    status: "R&D",
    title: "Private-Path Pathways",
    body: "Four candidate structures (P1\u2013P4) for holding the mission-critical flows — participant relief, the Future Fund, sacred protections — with counsel review and nothing formed.",
  },
];

const standing = [
  "Site live in development with 10 pages; all resources verified with sources and check dates.",
  "Operating system filed: cohort charter, household framework, amendments, vehicle & mobility, mobile health lab, master framework, entity architecture roadmap.",
  "Private path named as the working direction — still research and development; counsel review pending; nothing formed, filed, or signed.",
  "Phase 0: no funds raised, no outreach sent, no participants housed — reported honestly as data exists.",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">{children}</h2>
  );
}

function Home() {
  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <header className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-6">
        <Link to="/" className="text-sm font-semibold tracking-tight">
          Pierce Collabs
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24">
        <section className="border-b-4 border-emerald-600 pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            Pierce Collabs · One-Pager
          </p>
          <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Pierce Collabs
          </h1>
          <p className="mt-3 text-lg italic text-slate-600 sm:text-xl">
            Everyone deserves a place to call home.
          </p>
        </section>

        <section className="mt-10">
          <SectionLabel>What Pierce Collabs is</SectionLabel>
          <p className="mt-3 leading-relaxed text-slate-700">
            Pierce Collabs is a collaboration network — a growing set of projects
            (&ldquo;nodes&rdquo;) connected by named, written agreements (&ldquo;plugs&rdquo;), each
            one plain-language, legally grounded, and severable by design. The first project is{" "}
            <strong className="font-semibold text-slate-900">Project Home Key</strong>: a
            &ldquo;Soft Landing&rdquo; initiative and a new-norm movement — free housing, free
            health, free food &amp; hygiene resources, free regenerative personal income, and free
            zero-entropy travel, delivered as one navigable system (RUHBI), starting in San Diego,
            California, and built as a model meant to be replicated everywhere.
          </p>
        </section>

        <section className="mt-12">
          <SectionLabel>Project Home Key — the first node</SectionLabel>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {cards.map((card) => (
              <div key={card.title} className="rounded-xl border border-slate-200 p-5">
                <span
                  className={
                    card.status === "Live"
                      ? "inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-700"
                      : "inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-indigo-600"
                  }
                >
                  {card.status}
                </span>
                <h3 className="mt-2 text-base font-semibold">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <SectionLabel>How the network works — nodes and plugs</SectionLabel>
          <div className="mt-4 space-y-3 rounded-xl border border-slate-200 border-l-4 border-l-indigo-400 p-5">
            <p className="text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">Nodes</strong> are the containers and
              projects: a website, a development, a program, a small business engine. Each node
              stands on its own — no home depends on a business decision.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">Plugs</strong> are the connections
              between nodes: every one is a named, written valve with a legal basis and a
              plain-language explanation — never an unmarked pipe, and every bridge severable.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">Design law:</strong> flexibility over
              rigidity — rules are defaults with add-only mix-ins, never walls. Cleaning and
              connectivity are rights. Wellness animals are requirements. Every figure is quadrupled
              for generational padding against verified real costs. Philanthropic privacy by
              default.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <SectionLabel>Where things stand</SectionLabel>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            {standing.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <div className="mt-10 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-slate-700">
          <strong className="font-semibold text-amber-800">
            Phase 0 — framework, not a promise.
          </strong>{" "}
          Nothing described here is funded, active, or open today, and a web page enrolls no one.
          What we can promise: honesty, verified resources, and a framework that adapts. What we
          cannot: funding, timelines, or a unit.
        </div>

        <footer className="mt-12 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-500">
          <p>
            <strong className="font-semibold text-slate-700">Contact:</strong>{" "}
            <a
              href="mailto:piercesandiego@gmail.com"
              className="font-semibold text-emerald-800 underline-offset-4 hover:underline"
            >
              piercesandiego@gmail.com
            </a>{" "}
            · (619) 356-0164
          </p>
          <p className="mt-2">
            Pierce Collabs · named for Jonathan Pierce Youngberg · Project Home Key:{" "}
            <em>Everyone deserves a place to call home.</em>
          </p>
        </footer>
      </main>
    </div>
  );
}
