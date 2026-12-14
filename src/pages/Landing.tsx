import { Link } from "react-router-dom";
import {
  FileText, GitBranch, MessagesSquare, ClipboardCheck, GitCompare, Workflow,
  ArrowRight, ArrowUpRight, Check, Linkedin, Mail, CircuitBoard,
  Layers, Truck, ShoppingCart,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const DEMO_URL = "https://cal.com/spectir/demo";

/* ---------- content ---------- */

const problems = [
  { title: "Lost engineering hours", desc: "374 hours per engineer per year go to manual documentation, gate review prep and traceability work." },
  { title: "Broken traceability", desc: "Requirements, design decisions, test results and supplier data sit in separate tools. Gate reviews stall." },
  { title: "Knowledge walks out the door", desc: "When an engineer leaves, their supplier decisions, failure history and design rationale leave with them." },
  { title: "Change blind spots", desc: "A component changes. Nobody knows which documents, specs and sign-offs are now invalid." },
  { title: "Gate review chaos", desc: "Every gate package is assembled by hand, from scratch, under deadline pressure." },
  { title: "$150B at stake", desc: "NPI delays cost hard tech companies an estimated $150B a year in delayed revenue and lost market windows." },
];

const gates = [
  {
    gate: "EVT", name: "Engineering validation",
    items: ["Requirements baselined from PRDs and notes", "Spec drafts generated and linked", "First supplier datasheets ingested"],
  },
  {
    gate: "DVT", name: "Design validation",
    items: ["Test reports linked to every requirement", "Supplier qualification packages assembled", "Change orders tracked to closure"],
  },
  {
    gate: "PVT", name: "Production validation",
    items: ["Full gate package exported on demand", "Open risks and blockers surfaced early", "Sign-offs routed with complete evidence"],
  },
];

const impact = [
  { value: "~60%", label: "reduction in gate review prep time" },
  { value: "374 hrs", label: "saved per engineer, per year" },
  { value: "$65B", label: "of engineering productivity unlocked across hard tech" },
];

const verticals = [
  { name: "Semiconductor", pain: "Tape-out gate sign-off across 50+ specs" },
  { name: "Aerospace & Defense", pain: "AS9100 traceability and certification packages" },
  { name: "Medical Devices", pain: "FDA 21 CFR 820 design history files" },
  { name: "Automotive & EV", pain: "IATF 16949 PPAP and APQP documentation" },
  { name: "Industrial Robotics", pain: "Functional safety and IEC 62061 evidence" },
  { name: "Consumer Electronics", pain: "Compressed NPI cycles, global supplier coordination" },
  { name: "Energy & Cleantech", pain: "Long validation cycles, regulatory complexity" },
  { name: "Biotech Hardware", pain: "ISO 13485 design controls and risk files" },
];

const modules = [
  {
    icon: Layers, name: "BOM Intel", route: "/bom",
    desc: "Bill of materials intelligence and component risk monitoring.",
    bullets: [
      "Live BOM versioning with full change history",
      "EOL and single-source risk detection with suggested alternates",
      "Every component linked to its requirement",
    ],
  },
  {
    icon: Truck, name: "Supply Intel", route: "/supply",
    desc: "Supplier qualification and supply chain risk monitoring.",
    bullets: [
      "Qualification packages generated from datasheets",
      "Lead times tracked against NPI milestones",
      "Financial, geopolitical and capacity risk signals",
    ],
  },
  {
    icon: ShoppingCart, name: "Procure Intel", route: "/procurement",
    desc: "Procurement from purchase requisition to PO confirmation.",
    bullets: [
      "Requisitions generated from the BOM and program timeline",
      "RFQ drafting and supplier communication in seconds",
      "PO tracking against gate milestones with live spend",
    ],
  },
];

const testimonials = [
  { quote: "This is legitimately the tool we've needed for 10 years.", author: "NPI Engineer", company: "Semiconductor Company" },
  { quote: "Gate review prep used to take us two days. This changes everything.", author: "Technical Program Manager", company: "Aerospace" },
];

/* ---------- shared bits ---------- */

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">{children}</div>
);

const PrimaryCta = ({ children = "Book a Demo" }: { children?: React.ReactNode }) => (
  <a
    href={DEMO_URL}
    target="_blank"
    rel="noreferrer"
    className="group inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-white transition-all hover:bg-navy"
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
  </a>
);

/* ---------- hero visual: traceability graph ---------- */

type NodeState = "ok" | "warn";
const nodeColor: Record<NodeState, string> = { ok: "#0D9488", warn: "#D97706" };

const TraceGraph = () => {
  const cols = [
    { x: 14, label: "REQUIREMENT" },
    { x: 154, label: "DESIGN" },
    { x: 294, label: "TEST" },
    { x: 434, label: "SUPPLIER" },
  ];
  const rows: { id: string; y: number; chain: { text: string; state: NodeState }[] }[] = [
    { id: "r1", y: 52, chain: [{ text: "REQ-014 Flow rate", state: "ok" }, { text: "DD-07 Impeller", state: "ok" }, { text: "TR-221 Pass", state: "ok" }, { text: "Acme Pumps", state: "ok" }] },
    { id: "r2", y: 108, chain: [{ text: "REQ-022 Thermal", state: "ok" }, { text: "DD-11 Heatsink", state: "ok" }, { text: "TR-230 Pass", state: "ok" }, { text: "Nordic Alloy", state: "warn" }] },
    { id: "r3", y: 164, chain: [{ text: "REQ-031 Noise", state: "warn" }, { text: "DD-15 Housing", state: "ok" }, { text: "TR-244 Pending", state: "warn" }, { text: "Kessler GmbH", state: "warn" }] },
    { id: "r4", y: 220, chain: [{ text: "REQ-040 Ingress", state: "ok" }, { text: "DD-18 Gasket", state: "ok" }, { text: "TR-251 Pass", state: "ok" }, { text: "Seal Works", state: "ok" }] },
  ];
  return (
    <svg viewBox="0 0 580 270" className="w-full" role="img" aria-label="Requirements traced to design, test and supplier records">
      {cols.map(c => (
        <text key={c.label} x={c.x} y="18" fill="#64748B" fontSize="8" letterSpacing="1.5" fontFamily="JetBrains Mono, monospace">
          {c.label}
        </text>
      ))}
      {rows.map(r =>
        r.chain.map((n, i) => (
          <g key={r.id + i}>
            {i < 3 && (
              <line
                x1={cols[i].x + 112} y1={r.y + 14}
                x2={cols[i + 1].x} y2={r.y + 14}
                stroke={n.state === "warn" || r.chain[i + 1].state === "warn" ? "#D9770666" : "#0D948866"}
                strokeWidth="1.2" strokeDasharray="3 3"
              />
            )}
            <rect x={cols[i].x} y={r.y} width="112" height="28" rx="5" fill="#F8FAFC" stroke={nodeColor[n.state]} strokeOpacity="0.45" />
            <circle cx={cols[i].x + 10} cy={r.y + 14} r="2.6" fill={nodeColor[n.state]} />
            <text x={cols[i].x + 19} y={r.y + 17.5} fill="#0F172A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
              {n.text}
            </text>
          </g>
        ))
      )}
    </svg>
  );
};

const HeroPanel = () => (
  <div className="relative">
    <div className="absolute -inset-6 rounded-[2rem] bg-primary-glow/10 blur-3xl" />
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-300/50 backdrop-blur">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-3 font-mono text-[11px] text-slate-500">Pump Rev B / Gate DVT Review</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-glow/10 px-2.5 py-1 font-mono text-[10px] font-medium text-primary">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-glow" /> DVT · 87% ready
        </span>
      </div>
      <div className="p-5">
        <TraceGraph />
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
          {[
            { k: "Open issues", v: "7", sub: "3 blocking gate", warn: true },
            { k: "Docs generated", v: "142", sub: "this sprint", warn: false },
            { k: "Ready for DVT", v: "4 days", sub: "3 supplier docs auto-requested", warn: false },
          ].map(s => (
            <div key={s.k}>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{s.k}</div>
              <div className="mt-1 text-xl font-semibold text-slate-900">{s.v}</div>
              <div className={`text-[11px] ${s.warn ? "text-amber-600" : "text-slate-500"}`}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* ---------- page ---------- */

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white text-slate-700 selection:bg-primary-glow/30">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-glow/15 ring-1 ring-primary-glow/40">
              <CircuitBoard className="h-4 w-4 text-primary" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">Spectir</span>
          </Link>
          <nav className="hidden items-center gap-9 text-sm text-slate-600 md:flex">
            <a href="#problem" className="transition-colors hover:text-slate-900">Problem</a>
            <a href="#features" className="transition-colors hover:text-slate-900">Features</a>
            <a href="#products" className="transition-colors hover:text-slate-900">Products</a>
            <a href="#contact" className="transition-colors hover:text-slate-900">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            {user && (
              <Link to="/dashboard" className="hidden text-sm text-slate-700 transition-colors hover:text-slate-900 sm:inline">
                Open app
              </Link>
            )}
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center rounded-md bg-navy px-4 text-sm font-semibold text-white transition-colors hover:bg-primary"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(100,116,139,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.14) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black, transparent)",
          }}
        />
        <div className="pointer-events-none absolute -top-40 left-1/4 h-[480px] w-[720px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-32 lg:pt-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 font-mono text-[11px] text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-glow" />
              AI for physical product development
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-slate-900 md:text-6xl lg:text-[4.25rem]">
              Hardware ships when the <span className="text-primary">paperwork</span> keeps up.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600">
              Spectir owns the documentation layer of NPI: gate packages, traceability, change impact,
              supplier qualification and procurement. Your engineers go back to building.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <PrimaryCta />
              <a href="#features" className="inline-flex h-11 items-center gap-2 rounded-md border border-slate-300 px-5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50">
                See how it works
              </a>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200 pt-6">
              {[
                { v: "374 hrs", l: "saved per engineer / yr" },
                { v: "~60%", l: "faster gate prep" },
                { v: "EVT → PVT", l: "one connected record" },
              ].map(s => (
                <div key={s.l}>
                  <dt className="text-xl font-semibold text-slate-900">{s.v}</dt>
                  <dd className="mt-1 text-xs leading-snug text-slate-500">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroPanel />
        </div>
      </section>

      {/* Industries strip */}
      <section className="border-b border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 lg:flex-row lg:justify-between lg:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            Built for teams making physical things
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3 text-sm font-medium text-slate-600">
            {["Semiconductor", "Aerospace", "Medical Devices", "Automotive", "Industrial"].map(l => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="border-b border-slate-200 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Manual documentation is killing your NPI cycle.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
              Hardware engineers spend 30–40% of their time documenting, not building. Every gate review, component
              change and supplier qualification is done by hand, in Word docs and emails.
            </p>
            <div className="mt-10 inline-flex items-baseline gap-3 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4">
              <span className="text-4xl font-semibold text-primary">374</span>
              <span className="text-sm text-slate-600">hours per engineer, per year</span>
            </div>
          </div>
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {problems.map((p, i) => (
              <li key={p.title} className="group grid grid-cols-[3rem_1fr] gap-4 py-7 transition-colors hover:bg-slate-50 sm:grid-cols-[4rem_1fr]">
                <span className="font-mono text-sm text-slate-400 transition-colors group-hover:text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gates timeline */}
      <section className="border-b border-slate-200 bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>What Spectir brings to your NPI team</Eyebrow>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Gate packages that generate themselves, not at midnight before the review.
            </h2>
          </div>
          <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
            <div className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-primary-glow/60 via-primary-glow/30 to-transparent lg:block" />
            {gates.map((g, i) => (
              <div key={g.gate} className="relative">
                <div className="relative z-10 mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-glow/50 bg-white font-mono text-xs font-semibold text-primary">
                    {g.gate}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Gate 0{i + 1}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{g.name}</h3>
                  <ul className="mt-5 space-y-3">
                    {g.items.map(item => (
                      <li key={item} className="flex gap-3 text-[15px] leading-snug text-slate-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features bento */}
      <section id="features" className="border-b border-slate-200 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>Features</Eyebrow>
            <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              One connected workflow, from requirements to sign-off.
            </h2>
            <p className="mt-5 text-lg text-slate-600">All connected, all traceable, all automated.</p>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-6">
            {/* Auto-documentation */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7 lg:col-span-4">
              <div className="flex items-center gap-3 text-primary"><FileText className="h-5 w-5" /><span className="font-mono text-[11px] uppercase tracking-[0.18em]">01</span></div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Auto-Documentation</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
                AI generates living specs, test reports and gate review packages from structured and unstructured
                inputs: PRDs, meeting notes, test CSVs and supplier emails.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  { f: "PRD_v3.docx", t: "Requirements baseline", p: 92 },
                  { f: "thermal_run_14.csv", t: "Test report TR-230", p: 78 },
                  { f: "kessler_email.eml", t: "Supplier qualification", p: 64 },
                  { f: "design_review_notes.md", t: "Design decision log", p: 85 },
                ].map(d => (
                  <div key={d.f} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                      <span>{d.f}</span><span className="text-primary">{d.p}%</span>
                    </div>
                    <div className="mt-1 text-sm text-slate-800">→ {d.t}</div>
                    <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-primary-glow" style={{ width: `${d.p}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Traceability */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7 lg:col-span-2">
              <div className="flex items-center gap-3 text-primary"><GitBranch className="h-5 w-5" /><span className="font-mono text-[11px] uppercase tracking-[0.18em]">02</span></div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Full Requirements Traceability</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Every requirement linked to a design decision, a test result and a supplier qualification. Red, amber
                and green gate status. No broken links at review time.
              </p>
              <div className="mt-6 flex items-center gap-2 font-mono text-[10px] text-slate-500">
                {["REQ", "DESIGN", "TEST", "SUPPLIER"].map((s, i) => (
                  <span key={s} className="flex items-center gap-2">
                    <span className="rounded border border-primary-glow/40 px-1.5 py-0.5 text-primary">{s}</span>
                    {i < 3 && <span>→</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Research */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7 lg:col-span-2">
              <div className="flex items-center gap-3 text-primary"><MessagesSquare className="h-5 w-5" /><span className="font-mono text-[11px] uppercase tracking-[0.18em]">03</span></div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Research Synthesis</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Upload datasheets, papers and past project reports. Ask in plain English and get cited,
                source-linked answers.
              </p>
              <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm">
                <div className="text-slate-700">Which supplier meets our thermal spec?</div>
                <div className="mt-2 text-xs text-slate-500">Nordic Alloy, 85°C rated. <span className="text-primary">[datasheet p.4]</span></div>
              </div>
            </div>

            {/* Change propagation */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7 lg:col-span-4">
              <div className="flex items-center gap-3 text-primary"><GitCompare className="h-5 w-5" /><span className="font-mono text-[11px] uppercase tracking-[0.18em]">04</span></div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Change Propagation</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
                Log a component change. Spectir maps every downstream document, traceability link and sign-off that
                needs updating. Assign tasks. Close the loop.
              </p>
              <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs">
                <div className="text-amber-600">ECO-0192 · Heatsink DD-11 changed to Al 6063</div>
                <div className="mt-3 space-y-1.5 text-slate-600">
                  {["Thermal spec SP-022 needs revision", "Test report TR-230 needs re-run", "DVT sign-off S-3 invalidated"].map(x => (
                    <div key={x} className="flex items-center gap-2"><span className="text-slate-400">└</span>{x}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gate review */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7 lg:col-span-3">
              <div className="flex items-center gap-3 text-primary"><ClipboardCheck className="h-5 w-5" /><span className="font-mono text-[11px] uppercase tracking-[0.18em]">05</span></div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">Gate Review Assistant</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Pick your gate: EVT, DVT, PVT, PDR or CDR. AI builds the checklist for your product and regulatory
                standard. Track completion and export the full package.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["EVT", "DVT", "PVT", "PDR", "CDR"].map((g, i) => (
                  <span key={g} className={`rounded-md border px-3 py-1.5 font-mono text-xs ${i === 1 ? "border-primary-glow bg-primary-glow/10 text-primary" : "border-slate-200 text-slate-600"}`}>{g}</span>
                ))}
              </div>
            </div>

            {/* Workflow builder */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7 lg:col-span-3">
              <div className="flex items-center gap-3 text-primary"><Workflow className="h-5 w-5" /><span className="font-mono text-[11px] uppercase tracking-[0.18em]">06</span></div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">NPI Workflow Builder</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Build your program phase by phase, from requirements to pilot production. AI tailors tasks, outputs
                and gate criteria to your product and industry.
              </p>
              <div className="mt-6 flex items-center gap-1.5">
                {["Define", "Design", "Validate", "Qualify", "Pilot"].map((p, i) => (
                  <div key={p} className="flex-1">
                    <div className={`h-1.5 rounded-full ${i < 3 ? "bg-primary-glow" : "bg-slate-200"}`} />
                    <div className="mt-2 font-mono text-[10px] text-slate-500">{p}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-primary/10 to-transparent py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Eyebrow>Impact</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            We're here to make a real impact in physical product development.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-3">
            {impact.map(s => (
              <div key={s.label} className="bg-white p-8">
                <div className="text-5xl font-semibold tracking-tight text-primary md:text-6xl">{s.value}</div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products + verticals */}
      <section id="products" className="border-b border-slate-200 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Products</Eyebrow>
              <h2 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
                Spectir NPI Intel, plus the modules around it.
              </h2>
              <p className="mt-5 text-lg text-slate-600">
                The AI agent for physical product development. It automates documentation, traceability and knowledge
                work from concept to production.
              </p>
            </div>
            <Link
              to={user ? "/dashboard" : "/auth"}
              className="inline-flex h-11 items-center gap-2 self-start rounded-md border border-slate-300 px-5 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 lg:self-auto"
            >
              {user ? "Open NPI Intel" : "Try NPI Intel"} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {modules.map(m => (
              <Link
                key={m.name}
                to={m.route}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white shadow-sm p-7 transition-colors hover:border-primary-glow/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-glow/10 text-primary">
                    <m.icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition-colors group-hover:text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{m.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{m.desc}</p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-slate-600">
                  {m.bullets.map(b => (
                    <li key={b} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{b}</span></li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>

          <div className="mt-24">
            <Eyebrow>Industries</Eyebrow>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              One platform. Eight industries. The same NPI pain, solved.
            </h3>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {verticals.map(v => (
                <div key={v.name} className="bg-white p-6 transition-colors hover:bg-slate-50">
                  <h4 className="text-sm font-semibold text-slate-900">{v.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{v.pain}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-slate-200 bg-slate-50 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Eyebrow>What engineers say</Eyebrow>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {testimonials.map(t => (
              <figure key={t.author} className="rounded-xl border border-slate-200 bg-white shadow-sm p-8">
                <blockquote className="text-2xl font-medium leading-snug tracking-tight text-slate-900">“{t.quote}”</blockquote>
                <figcaption className="mt-8 border-t border-slate-200 pt-5">
                  <div className="text-sm font-semibold text-slate-900">{t.author}</div>
                  <div className="text-sm text-slate-500">{t.company}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative overflow-hidden py-28 lg:py-36">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-primary/25 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
            Put your NPI documentation on autopilot.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
            Take 30 minutes to see what Spectir would take off your team's plate.
          </p>
          <div className="mt-10 flex justify-center">
            <PrimaryCta>Book a call</PrimaryCta>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-glow/15 ring-1 ring-primary-glow/40">
              <CircuitBoard className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="font-semibold tracking-tight text-slate-900">Spectir</span>
            <span className="ml-3 text-xs text-slate-400">© Spectir 2026</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href="mailto:contact@spectir.ai" className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900">
              <Mail className="h-4 w-4" /> contact@spectir.ai
            </a>
            <a href="#" className="transition-colors hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-slate-900">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
