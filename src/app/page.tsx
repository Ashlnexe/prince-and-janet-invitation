import Image from "next/image";
import { HeroCanvas, MobileMenu, Reveal, SmoothScroll, TerminalCard } from "@/components/Client";

const CONTACT_EMAIL = "hello@n8labs.com";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#automation", label: "Automation" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const marquee = ["Web Apps", "Workflow Automation", "AI Agents", "Cloud & DevOps", "Networking", "APIs & Integrations"];

const services = [
  { title: "Product Engineering", body: "Web platforms, dashboards and mobile apps on React, Next.js and Node — built to scale from day one.", tags: ["Next.js", "MERN", "Mobile"] },
  { title: "Workflow Automation", body: "CRM, finance, email and internal tools wired into reliable pipelines that remove manual work.", tags: ["n8n", "Make", "Zapier"] },
  { title: "Applied AI", body: "AI agents, assistants and document pipelines grounded in your own data and processes.", tags: ["LLMs", "RAG", "Agents"] },
  { title: "Cloud & DevOps", body: "Secure infrastructure, CI/CD and monitoring so releases are routine and uptime is predictable.", tags: ["AWS", "Vercel", "Docker"] },
  { title: "Network & IT", body: "Office networks, VPNs, firewalls and managed support for teams that cannot afford downtime.", tags: ["VPN", "Firewall", "Support"] },
  { title: "Integrations & APIs", body: "Custom APIs and third-party integrations that give your systems one source of truth.", tags: ["REST", "Webhooks", "Payments"] },
];

const useCases = [
  { trigger: "New lead on website", steps: ["Enrich company data", "Score & route", "Create CRM deal", "Notify sales"] },
  { trigger: "Invoice received by email", steps: ["Extract fields with AI", "Match purchase order", "Post to accounting", "Flag exceptions"] },
  { trigger: "Support ticket opened", steps: ["Classify intent", "Draft AI reply", "Human approval", "Update help desk"] },
];

const steps = [
  { n: "01", title: "Discover", body: "We audit your workflows, systems and goals, and define measurable outcomes." },
  { n: "02", title: "Architect", body: "A clear technical plan, timeline and fixed scope before development starts." },
  { n: "03", title: "Build", body: "Weekly releases to a live preview, with direct access to the engineers." },
  { n: "04", title: "Scale", body: "Monitoring, maintenance and continuous improvement after launch." },
];

const reasons = [
  { k: "Fixed scope", v: "Clear deliverables and pricing agreed before work starts." },
  { k: "One team", v: "Software, automation, AI and infrastructure under one roof." },
  { k: "You own it", v: "Full source code, workflows, docs and credentials handed over." },
  { k: "Built to last", v: "Proven tools, documented systems, monitoring from day one." },
];

const faqs = [
  { q: "How long does a typical project take?", a: "Automations usually go live in 1–3 weeks. Web platforms and AI products typically take 4–12 weeks, depending on scope." },
  { q: "How is pricing structured?", a: "Most projects are fixed-price against an agreed scope. Ongoing support is available as a monthly retainer." },
  { q: "Can you work with our existing tools?", a: "Yes. We integrate with your current CRM, ERP, databases and SaaS tools rather than forcing a replacement." },
  { q: "Is our data secure?", a: "We follow least-privilege access, keep secrets out of code, and can deploy into your own cloud account." },
];

/* Minimal 24px stroke glyphs, one per service / reason, kept inline to avoid an icon dependency. */
const glyphs: Record<string, string> = {
  code: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  flow: "M5 6h5v5H5zM14 13h5v5h-5zM10 8.5h3.5a2 2 0 012 2V13",
  ai: "M12 3v3M12 18v3M3 12h3M18 12h3M7 7h10v10H7zM10 10h4v4h-4z",
  cloud: "M7 18h10a4 4 0 00.6-7.95A6 6 0 006.1 9.5 4.25 4.25 0 007 18z",
  network: "M12 4v5M12 9l-6 6M12 9l6 6M4 15h4v4H4zM16 15h4v4h-4zM10 2h4v4h-4z",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4",
  scope: "M4 12h16M12 4v16M7 7l10 10",
  team: "M8 11a3 3 0 100-6 3 3 0 000 6zM16 11a3 3 0 100-6 3 3 0 000 6zM3 20a5 5 0 0110 0M11 20a5 5 0 0110 0",
  key: "M15 9a4 4 0 11-3.2 6.4L5 20H3v-2l1-1h2v-2h2l1.8-1.8A4 4 0 0115 9z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z M9 12l2 2 4-4",
};

function Glyph({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={glyphs[name]} />
    </svg>
  );
}

const serviceGlyphs = ["code", "flow", "ai", "cloud", "network", "plug"];
const reasonGlyphs = ["scope", "team", "key", "shield"];
const toolStack = ["React", "Next.js", "Node.js", "MongoDB", "PostgreSQL", "Python", "n8n", "OpenAI", "Claude", "AWS", "Docker", "Vercel", "Stripe", "Zapier"];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mono flex items-center gap-3 text-lime"><span className="h-px w-8 bg-lime" />{children}</p>;
}

export default function Home() {
  return (
    <main className="relative">
      <SmoothScroll />

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-2.5 rounded-md bg-white py-1.5 pl-1.5 pr-4 text-ink">
            <Image src="/logo.png" alt="N8 Labs logo" width={30} height={30} priority />
            <span className="mono text-[0.8rem] font-bold">Labs</span>
          </a>
          <div className="hidden items-center gap-10 rounded-full border border-white/[0.06] bg-ink/60 px-8 py-3 backdrop-blur-xl lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="mono text-muted transition hover:text-lime">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" className="mono rounded-md bg-lime px-5 py-3.5 font-semibold text-ink transition hover:shadow-[0_0_30px_-4px_#a8ff00]">
              Start a project
            </a>
            <MobileMenu links={navLinks} />
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-16">
        <div className="absolute inset-0">
          <HeroCanvas />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(8,8,16,0.85),transparent_60%)]" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28">
          <Reveal>
            <p className="mono inline-flex items-center gap-2.5 rounded-full border border-flame/40 px-5 py-2 text-flame">
              <span className="h-2 w-2 rounded-full bg-flame" /> N8 Labs — Software & Automation
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display mt-7 text-[clamp(3.25rem,8.5vw,6.25rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
              Automated
            </h1>
            <p className="mt-4 font-mono text-[clamp(1.25rem,2.6vw,2.1rem)] uppercase tracking-[0.35em] text-white/60">For scale.</p>
          </Reveal>
          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_440px]">
            <div>
              <Reveal delay={0.2}>
                <p className="max-w-xl text-lg leading-relaxed text-white/60">
                  We replace manual work with software that runs itself — web platforms, workflow automations, AI agents and the infrastructure underneath. <span className="text-white">Built by one senior team, owned entirely by you.</span>
                </p>
              </Reveal>
              <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#contact" className="mono brand-gradient rounded-full px-10 py-5 font-semibold text-white transition hover:shadow-[0_0_40px_-6px_#ff2d7a]">
                  Book a free audit →
                </a>
                <a href="#automation" className="mono rounded-full border border-white/15 px-10 py-5 text-white/70 transition hover:border-lime hover:text-lime">
                  See it in action
                </a>
              </Reveal>
              <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
                {[
                  { k: "1–3wk", v: "Automation go-live" },
                  { k: "100%", v: "Code ownership" },
                  { k: "24/7", v: "Monitoring" },
                ].map((s) => (
                  <div key={s.v}>
                    <p className="font-display brand-gradient-text text-3xl font-extrabold md:text-4xl">{s.k}</p>
                    <p className="mono mt-2 text-muted">{s.v}</p>
                  </div>
                ))}
              </Reveal>
            </div>
            <Reveal delay={0.45}>
              <TerminalCard />
            </Reveal>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-white/[0.06] bg-panel py-5">
        <div className="marquee flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex" aria-hidden={k === 1}>
              {marquee.map((w, i) => (
                <span key={w} className={`flex items-center gap-8 pr-8 font-mono text-3xl font-bold uppercase tracking-[0.1em] ${i % 2 ? "text-white/70" : "text-lime"}`}>
                  {w} <span className="text-xl text-white/25">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-36">
        <Reveal>
          <Eyebrow>About</Eyebrow>
          <h2 className="font-display mt-8 max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
            We don&apos;t just write code.<br />
            <span className="text-white/35">We build systems that run your business.</span>
          </h2>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-white/55">
            N8 Labs is the engineering arm of N8 — a small senior team that designs, builds and maintains software, automations and infrastructure. Fewer manual steps, fewer errors, more time for the work that matters.
          </p>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-6 pb-36">
        <Reveal>
          <Eyebrow>Services</Eyebrow>
          <h2 className="font-display mt-8 text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold tracking-[-0.03em]">What we build.</h2>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.05}
              className={`glow-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-panel p-9 transition-colors hover:border-flame/40 ${
                ["lg:col-span-3 lg:row-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"][i]
              }`}
            >
              <span className="brand-gradient absolute left-0 top-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-ink text-flame transition group-hover:border-flame/50 group-hover:text-lime">
                  <Glyph name={serviceGlyphs[i]} className="h-6 w-6" />
                </span>
                <p className="mono text-muted">{String(i + 1).padStart(2, "0")}</p>
              </div>
              {i === 0 && (
                <pre className="mt-10 hidden overflow-hidden rounded-xl border border-white/[0.08] bg-ink p-5 font-mono text-[12.5px] leading-relaxed text-white/55 lg:block">
                  <span className="text-pink">export default</span> <span className="text-lime">async function</span> Dashboard() {"{\n"}
                  {"  "}<span className="text-pink">const</span> orders = <span className="text-lime">await</span> db.orders.recent();{"\n"}
                  {"  "}<span className="text-pink">return</span> {"<"}<span className="text-flame">Revenue</span> data={"{"}orders{"}"} live {"/>;\n"}
                  {"}"}
                </pre>
              )}
              <h3 className={`font-display font-bold tracking-[-0.01em] ${i === 0 ? "mt-10 text-3xl" : "mt-8 text-2xl"}`}>{s.title}</h3>
              <p className="mt-4 leading-relaxed text-white/55">{s.body}</p>
              <div className="mt-8 flex items-center justify-between">
                <p className="mono text-white/35">{s.tags.join(" / ")}</p>
                <span className="mono text-white/30 transition group-hover:translate-x-1 group-hover:text-lime">→</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AUTOMATION */}
      <section id="automation" className="border-y border-white/[0.06] bg-panel">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-36 lg:grid-cols-[2fr_3fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Automation</Eyebrow>
            <h2 className="font-display mt-8 text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">Work that runs itself.</h2>
            <p className="mt-6 leading-relaxed text-white/55">
              Typical workflows we build. Each replaces hours of copy-paste with a pipeline that runs in seconds, logs every step, and alerts a human only when needed.
            </p>
          </Reveal>
          <div className="space-y-4">
            {useCases.map((u, i) => (
              <Reveal key={u.trigger} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/[0.08] bg-ink p-7">
                  <p className="mono flex items-center gap-3 text-white">
                    <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_#a8ff00]" /> Trigger: {u.trigger}
                  </p>
                  <ol className="relative mt-6 grid gap-3 sm:grid-cols-4">
                    <span className="flow-track hidden sm:block" aria-hidden />
                    {u.steps.map((s, j) => (
                      <li key={s} className="relative rounded-lg border border-white/[0.08] bg-panel px-4 py-4 text-sm text-white/70">
                        <span className="mono mb-2 block text-flame">{String(j + 1).padStart(2, "0")}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="mx-auto max-w-6xl px-6 py-36">
        <Reveal>
          <Eyebrow>Process</Eyebrow>
          <h2 className="font-display mt-8 text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold tracking-[-0.03em]">Our process.</h2>
        </Reveal>
        <div className="relative mt-16 border-l border-lime/40 pl-10">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[45px] top-1.5 h-2.5 w-2.5 rounded-full bg-lime shadow-[0_0_14px_#a8ff00]" />
              <span className="font-display outline-num pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 text-[7rem] font-extrabold leading-none md:block">{s.n}</span>
              <div className="relative grid gap-4 md:grid-cols-[120px_1fr_2fr] md:items-baseline md:pr-40">
                <p className="mono text-lime">Step {s.n}</p>
                <h3 className="font-display text-3xl font-bold">{s.title}</h3>
                <p className="leading-relaxed text-white/55">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-6xl px-6 pb-36">
        <Reveal>
          <Eyebrow>Why N8 Labs</Eyebrow>
          <h2 className="font-display mt-8 text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold tracking-[-0.03em]">Why N8 Labs.</h2>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.k} delay={i * 0.06} className="glow-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-panel p-8 transition hover:border-flame/50">
              <span className="brand-gradient absolute inset-x-0 top-0 h-px opacity-60" />
              <Glyph name={reasonGlyphs[i]} className="h-7 w-7 text-lime" />
              <p className="font-display mt-8 text-xl font-bold">{r.k}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{r.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section className="border-y border-white/[0.06] bg-panel py-14">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mono text-center text-muted">Built with tools that last</p>
          <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {toolStack.map((t) => (
              <span key={t} className="font-display text-lg font-bold text-white/35 transition hover:text-white">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-6 py-36">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr]">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-display mt-8 text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold tracking-[-0.03em]">Questions.</h2>
          </Reveal>
          <Reveal className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="font-mono text-2xl text-white/40 transition group-open:rotate-45 group-open:text-lime">+</span>
                </summary>
                <p className="mt-4 max-w-xl leading-relaxed text-white/55">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] py-40">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame/15 blur-[160px]" />
        <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mono text-lime">Let&apos;s build</p>
          <h2 className="font-display mt-8 text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Ready to <span className="brand-gradient-text">automate?</span>
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-lg text-white/55">
            Share your goals and current setup. We reply within two business days with a proposed approach and estimate.
          </p>
          <div className="mt-12 flex flex-col items-center gap-5">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Project%20enquiry`} className="mono brand-gradient rounded-full px-12 py-6 text-sm font-semibold text-white transition hover:shadow-[0_0_50px_-6px_#ff2d7a]">
              Start a project →
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mono text-muted hover:text-lime">{CONTACT_EMAIL}</a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em]">N8 LABS</p>
            <p className="mono mt-4 text-muted">{"// Software & automation, engineered"}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="mono rounded-md border border-white/10 px-5 py-3 text-white/70 transition hover:border-lime hover:text-lime">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <p className="mono mx-auto max-w-6xl px-6 pb-10 text-white/30">© 2026 N8 Labs. All rights reserved.</p>
      </footer>
    </main>
  );
}
