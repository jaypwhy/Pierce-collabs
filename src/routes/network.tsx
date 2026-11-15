import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/network")({
  head: () => ({ meta: [{ title: "Network — Pierce Collabs" }] }),
  component: Network,
});

const nav = [
  { to: "/art", label: "Art studio" },
  { to: "/sip-drip", label: "Sip Drip" },
  { to: "/press-pay", label: "Press Pay Btn" },
  { to: "/balance", label: "Balance" },
  { to: "/network", label: "Network" },
] as const;

type Business = {
  name: string;
  line: string;
  founded: string;
  status: "Live" | "Needs approval";
};

const businesses: Business[] = [
  {
    name: "Pierce Collabs",
    line: "The collaboration network itself — this business.",
    founded: "Oct 2026",
    status: "Live",
  },
  {
    name: "Pierce Collabs: Project Home Key",
    line: "First node: free housing, health, food and hygiene, regenerative income, zero-entropy travel — San Diego first.",
    founded: "Sep 2026",
    status: "Live",
  },
  {
    name: "RUHBI-RUBII-RUBHI-RUBI",
    line: "The payroll engine and the append-only ledger every point settles into.",
    founded: "Nov 2026",
    status: "Live",
  },
  {
    name: "Piierce",
    line: "Shared client library, pc command line and integration docs.",
    founded: "—",
    status: "Live",
  },
  {
    name: "WorldVolume",
    line: "Python toolkit for field equations on D-brane worldvolumes.",
    founded: "Nov 2026",
    status: "Live",
  },
  {
    name: "Morbraii",
    line: "Identity and onboarding — who a payment is going to.",
    founded: "Sep 2026",
    status: "Live",
  },
  {
    name: "Pierce Collabs: The Tap and Gaming Layer",
    line: "The small apps that earn points into the same account — Sip Drip, Press Pay Btn.",
    founded: "Sep 2026",
    status: "Live",
  },
  {
    name: "Pierce Collabs: Piierce: Geo-Journal",
    line: "No description yet.",
    founded: "Oct 2026",
    status: "Live",
  },
  {
    name: "Pierce Collabs: Evolving Natural Biome and Microclimate Moving Water Treatment Concepts",
    line: "No description yet.",
    founded: "Oct 2026",
    status: "Live",
  },
  { name: "Mailmouth", line: "No description yet.", founded: "Nov 2026", status: "Live" },
  { name: "Mailgraft", line: "No description yet.", founded: "Nov 2026", status: "Live" },
  { name: "Let's Art Together", line: "No description yet.", founded: "Nov 2026", status: "Live" },
  { name: "Let's Dine Together", line: "No description yet.", founded: "Nov 2026", status: "Live" },
  {
    name: "Market Mentor and Vendor Hub",
    line: "No description yet.",
    founded: "Oct 2026",
    status: "Live",
  },
  { name: "Local In", line: "No description yet.", founded: "Oct 2026", status: "Live" },
  {
    name: "TBD — Bart & Trad — Barter and Trade Networks",
    line: "No description yet.",
    founded: "Oct 2026",
    status: "Live",
  },
  { name: "Verda Processing", line: "No description yet.", founded: "Oct 2026", status: "Live" },
  { name: "Verda Botanicals", line: "No description yet.", founded: "Sep 2026", status: "Needs approval" },
  { name: "LoopWell Commons", line: "No description yet.", founded: "Sep 2026", status: "Live" },
  { name: "Naked Knowledge Base", line: "No description yet.", founded: "Sep 2026", status: "Live" },
  {
    name: "HempShield Insulation Systems",
    line: "No description yet.",
    founded: "Sep 2026",
    status: "Needs approval",
  },
  { name: "Sea Silk Commons", line: "No description yet.", founded: "Sep 2026", status: "Live" },
];

const running = businesses.filter((b) => b.status === "Live");
const waiting = businesses.filter((b) => b.status === "Needs approval");

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">{children}</h2>
  );
}

function Pill({ status }: { status: Business["status"] }) {
  return (
    <span
      className={
        status === "Live"
          ? "inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-700"
          : "inline-block rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-700"
      }
    >
      {status}
    </span>
  );
}

function Card({ business }: { business: Business }) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <Pill status={business.status} />
        <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          Founded {business.founded}
        </span>
      </div>
      <h3 className="mt-2 text-base font-semibold leading-snug">{business.name}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{business.line}</p>
      <a
        href="#"
        aria-disabled="true"
        tabIndex={-1}
        className="mt-4 inline-block w-fit cursor-not-allowed rounded-full border border-slate-200 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-slate-400 no-underline"
      >
        Launch — not open yet
      </a>
    </div>
  );
}

function Network() {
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
            Pierce Collabs · The network
          </p>
          <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            The network
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            These are the nodes of the network. Each one stands on its own, and none of them is open
            to the public yet.
          </p>
        </section>

        <section className="mt-10">
          <SectionLabel>Running today — {running.length}</SectionLabel>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {running.map((business) => (
              <Card key={business.name} business={business} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <SectionLabel>Waiting — {waiting.length}</SectionLabel>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {waiting.map((business) => (
              <Card key={business.name} business={business} />
            ))}
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-500">
          <p>
            Every launch link stays closed until that business is launched — nothing here points
            anywhere yet.
          </p>
        </footer>
      </main>
    </div>
  );
}
