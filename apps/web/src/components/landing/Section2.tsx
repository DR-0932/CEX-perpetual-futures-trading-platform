"use client";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

const SECTION = {
  heading: "Exchange features built end to end",
  subheading:
    "Core systems behind a perpetual futures platform built for speed and scalibility."
};

/* ---------- Card ---------- */
function Card({
  title, text, subtext, className = "", children,
}: {
  title: string; text: string; subtext?: string; className?: string; children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-[0_8px_30px_rgba(0,0,0,0.08)] ${className}`}
    >
      {/* dot grid */}
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(128,128,128,0.35)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      {/* hover glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-orange-500/25 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <h3 className="relative text-lg font-medium text-text">{title}</h3>
      <p className="relative mt-2 text-[15px] leading-relaxed text-text-muted">{text}</p>

      <div className="relative my-8 flex min-h-[200px] flex-1 items-center justify-center">
        {children}
      </div>

      {subtext && (
        <p className="relative border-t border-border pt-4 text-sm leading-relaxed text-text-muted">
          {subtext}
        </p>
      )}
    </motion.div>
  );
}

/* ---------- 1. Perps tickers ---------- */
function useTicker(base: number, step: number, ms: number) {
  const [price, setPrice] = useState(base);
  const [up, setUp] = useState(true);
  useEffect(() => {
    const id = setInterval(() => {
      const d = (Math.random() - 0.5) * step;
      setPrice((p) => +(p + d).toFixed(2));
      setUp(d >= 0);
    }, ms);
    return () => clearInterval(id);
  }, [step, ms]);
  return { price, up };
}

function Coin({
  symbol, base, step, side, lev, path, delay,
}: {
  symbol: string; base: number; step: number; side: "LONG" | "SHORT";
  lev: string; path: string; delay: number;
}) {
  const { price, up } = useTicker(base, step, 900 + delay * 300);
  const long = side === "LONG";
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
      className="w-full rounded-2xl border border-border bg-bg p-4 shadow-sm ring-1 ring-black/5"
    >
      <div className="flex items-center justify-between">
        <span className="font-medium text-text">{symbol}</span>
        <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${long ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"}`}>
          {side} {lev}
        </span>
      </div>
      <p className={`mt-2 font-mono text-xl transition-colors duration-300 ${up ? "text-green-400" : "text-red-400"}`}>
        {price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
      </p>
      <svg viewBox="0 0 100 30" className="mt-2 h-8 w-full">
        <motion.path
          d={path} fill="none" strokeWidth="2" strokeLinecap="round"
          stroke={long ? "#4ade80" : "#f87171"}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, delay }}
        />
      </svg>
    </motion.div>
  );
}

function Nodes() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
      <Coin symbol="BTC" base={67250} step={40} side="LONG" lev="10x" delay={0} path="M0 25 L20 20 L40 22 L60 10 L80 14 L100 3" />
      <Coin symbol="ETH" base={3480} step={6} side="SHORT" lev="5x" delay={0.4} path="M0 5 L20 10 L40 8 L60 18 L80 15 L100 26" />
      <Coin symbol="SOL" base={172} step={0.6} side="LONG" lev="20x" delay={0.8} path="M0 24 L25 18 L45 20 L70 8 L100 6" />
    </div>
  );
}

/* ---------- 2. Engine -> Snapshot -> R2 ---------- */
function Ring() {
  const steps = ["Engine", "Snapshot", "R2"];
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex w-full items-center">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <motion.div
              animate={{ borderColor: ["rgba(255,255,255,0.1)", "#f97316", "rgba(255,255,255,0.1)"] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 1 }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg text-[10px] font-semibold text-text shadow-sm ring-1 ring-black/5"
            >
              {s === "R2" ? "R2" : s === "Engine" ? "⚙" : "▣"}
            </motion.div>
            {i < steps.length - 1 && (
              <div className="relative mx-1 h-px flex-1 bg-text-muted/30">
                <motion.span
                  animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 1, repeatDelay: 1.5, ease: "easeInOut" }}
                  className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]"
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex w-full justify-between text-[11px] uppercase tracking-widest text-text-muted">
        <span>Engine</span><span>Snapshot</span><span>R2</span>
      </div>
      <motion.span
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="rounded-full border border-border px-3 py-1 text-xs text-text-muted"
      >
        ↺ restore on restart
      </motion.span>
    </div>
  );
}

/* ---------- 3. Funding dial ---------- */
function Styles() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative h-36 w-36">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
          {[0, 120, 240].map((a) => (
            <line key={a} x1="50" y1="5" x2="50" y2="15" stroke="#f97316" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
          ))}
        </svg>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <span className="absolute left-1/2 top-[5%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500 shadow-[0_0_12px_#f97316]" />
        </motion.div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl text-white">8h</span>
          <span className="text-[10px] uppercase tracking-widest text-white/40">cycle</span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <span className="rounded-md bg-green-500/15 px-2 py-1 text-green-400">Longs</span>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.1, 1, 0.1], x: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
              className="h-1.5 w-1.5 rounded-full bg-orange-500"
            />
          ))}
        </div>
        <span className="rounded-md bg-red-500/15 px-2 py-1 text-red-400">Shorts</span>
      </div>
    </div>
  );
}

/* ---------- 4. Live market data ---------- */
function Cursors() {
  const { price, up } = useTicker(67250, 30, 700);
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/50">
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="h-2 w-2 rounded-full bg-green-400"
        />
        Binance · WebSocket
      </div>
      <p className={`font-mono text-4xl transition-colors duration-300 ${up ? "text-green-400" : "text-red-400"}`}>
        {price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
      </p>
      <span className="text-xs text-white/40">Mark Price</span>
      <div className="flex h-14 w-full items-end justify-center gap-1">
        {Array.from({ length: 24 }).map((_, i) => {
          const h = 20 + ((i * 37) % 70);
          return (
            <motion.span
              key={i}
              animate={{ height: [`${h}%`, `${100 - h / 2}%`, `${h}%`] }}
              transition={{ duration: 2 + (i % 5) * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.05 }}
              className="w-1.5 rounded-full bg-orange-500/60"
            />
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 5. Security ---------- */
function Task() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex h-24 w-24 items-center justify-center">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            animate={{ scale: [0.6, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 1.2, ease: "easeOut" }}
            className="absolute h-full w-full rounded-full border border-orange-500"
          />
        ))}
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/50 bg-orange-500/10">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        </div>
      </div>
      <div className="flex items-center gap-1 font-mono text-[11px]">
        {[
          ["header", "text-red-400 border-red-400/30"],
          ["payload", "text-purple-400 border-purple-400/30"],
          ["signature", "text-sky-400 border-sky-400/30"],
        ].map(([t, c], i) => (
          <div key={t} className="flex items-center gap-1">
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
              className={`rounded border px-2 py-1 ${c}`}
            >
              {t}
            </motion.span>
            {i < 2 && <span className="text-white/30">.</span>}
          </div>
        ))}
      </div>
      <span className="text-xs text-white/40">Argon2 · JWT</span>
    </div>
  );
}

/* ---------- 6. Order book + matching ---------- */
function Prompt() {
  const rows = [78, 62, 48, 36, 24];
  return (
    <div className="flex w-full items-center gap-4">
      {/* bids */}
      <div className="flex flex-1 flex-col gap-1.5">
        {rows.map((w, i) => (
          <div key={i} className="flex justify-end">
            <motion.div
              animate={{ width: [`${w}%`, `${w - 18}%`, `${w}%`] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              className="h-5 rounded-l bg-green-500/25"
            />
          </div>
        ))}
      </div>

      {/* match point */}
      <div className="relative flex w-28 flex-col items-center gap-1 text-center">
        <motion.span
          animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="absolute top-2 h-6 w-6 rounded-full bg-orange-500"
        />
        <span className="relative mt-1 text-2xl font-semibold text-white">200k</span>
        <span className="text-[10px] uppercase tracking-widest text-white/40">orders/sec</span>
        <span className="mt-2 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[11px] text-orange-400">
          p99 ~ 40µs
        </span>
      </div>

      {/* asks */}
      <div className="flex flex-1 flex-col gap-1.5">
        {rows.map((w, i) => (
          <motion.div
            key={i}
            animate={{ width: [`${w}%`, `${w - 18}%`, `${w}%`] }}
            transition={{ duration: 2.2 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="h-5 rounded-r bg-red-500/25"
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Grid ---------- */
export function Bento() {
  return (
    
    <section className="mx-auto max-w-6xl px-6 py-24">
            {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-14 max-w-6xl text-center"
      >
        <h2 className="text-balance text-4xl font-semibold tracking-tight text-text md:text-6xl">
          {SECTION.heading}
        </h2>
        <p className="mt-4 text-balance text-base leading-relaxed text-text-muted md:text-lg">
          {SECTION.subheading}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <Card
          className="md:col-span-2"
          title="Trade Perpetual Futures on Crypto."
          text="Orders match in microseconds."
          subtext="Traders can profit from rising (long) or falling (short) prices without owning the underlying asset, often using leverage to control a larger position with less capital"
        >
          <Nodes />
        </Card>

        <Card title="Engine Snapshot & Recovery." text="Stored In Cloudflare R2.">
          <Ring />
        </Card>

        <Card
          title="Funding Rate Settlement."
          text="Funding payments between long and short positions are settled every 8 hours: 00:00, 08:00, and 16:00 UTC."
        >
          <Styles />
        </Card>

        <Card
          title="Live Market Data."
          text="Mark Price sourced from Binance, updated through websocket. Speed competing with $1B exchanges."
        >
          <Cursors />
        </Card>

        <Card title="User Data Security" text="Argon2 and JWT authentication for end-to-end security">
          <Task />
        </Card>

        <Card
          className="md:col-span-2"
          title="High-speed Matching Engine."
          text="Processes orders sequentially against the order book, keeping matching deterministic and trading state consistent."
        >
          <Prompt />
        </Card>
      </div>
    </section>
  );
}
