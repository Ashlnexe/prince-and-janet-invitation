"use client";

import dynamic from "next/dynamic";
import Lenis from "lenis";
import { motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function useMotionAllowed() {
  return useSyncExternalStore(
    subscribeReduced,
    () => !window.matchMedia(REDUCED).matches,
    () => false,
  );
}

export function HeroCanvas() {
  return useMotionAllowed() ? <Scene /> : null;
}

export function SmoothScroll() {
  const allowed = useMotionAllowed();
  useEffect(() => {
    if (!allowed) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, [allowed]);
  return null;
}

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-white/15"
      >
        <span className={`h-px w-4 bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
        <span className={`h-px w-4 bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
      </button>
      {open && (
        <div className="absolute inset-x-4 top-20 rounded-xl border border-white/10 bg-ink/95 p-4 backdrop-blur-xl">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="mono block py-3 text-white/70 hover:text-lime">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

const RUN_LOG = [
  { t: "00.00s", msg: "webhook.received", detail: "lead · website form", ok: true },
  { t: "00.84s", msg: "enrich.company", detail: "logistics · 48 staff", ok: true },
  { t: "01.37s", msg: "ai.score", detail: "82 / 100 → priority", ok: true },
  { t: "02.10s", msg: "crm.deal.create", detail: "pipeline: inbound", ok: true },
  { t: "02.61s", msg: "email.send", detail: "welcome sequence", ok: true },
  { t: "03.05s", msg: "slack.notify", detail: "#sales-inbound", ok: true },
];

/* Looping mock of an automation run: lines appear one by one, then restart. */
export function TerminalCard() {
  const allowed = useMotionAllowed();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!allowed) return;
    const id = setInterval(() => setShown((n) => (n >= RUN_LOG.length + 3 ? 0 : n + 1)), 650);
    return () => clearInterval(id);
  }, [allowed]);

  const visible = allowed ? Math.min(shown, RUN_LOG.length) : RUN_LOG.length;
  const done = visible === RUN_LOG.length;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink/80 shadow-[0_30px_80px_-20px_rgba(255,45,122,0.25)] backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="mono text-[0.65rem] text-muted">lead-intake.flow</span>
        <span className={`mono flex items-center gap-2 text-[0.65rem] ${done ? "text-lime" : "text-flame"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${done ? "bg-lime" : "animate-pulse bg-flame"}`} />
          {done ? "Completed" : "Running"}
        </span>
      </div>
      <ul className="space-y-1 p-5 font-mono text-[13px]">
        {RUN_LOG.map((l, i) => (
          <li
            key={l.msg}
            className={`grid grid-cols-[64px_18px_1fr] items-baseline gap-2 rounded-md px-2 py-1.5 transition-all duration-300 ${
              i < visible ? "opacity-100" : "translate-y-1 opacity-0"
            } ${i === visible - 1 && !done ? "bg-white/[0.04]" : ""}`}
          >
            <span className="text-white/30">{l.t}</span>
            <span className="text-lime">✓</span>
            <span className="truncate">
              <span className="text-white/90">{l.msg}</span> <span className="text-white/40">{l.detail}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-3 border-t border-white/[0.08] text-center">
        {[
          { k: "3.05s", v: "Total run" },
          { k: "6 / 6", v: "Steps" },
          { k: "0", v: "Manual clicks" },
        ].map((s) => (
          <div key={s.v} className="border-r border-white/[0.08] px-3 py-4 last:border-r-0">
            <p className="font-display text-lg font-bold">{s.k}</p>
            <p className="mono mt-0.5 text-[0.6rem] text-muted">{s.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
