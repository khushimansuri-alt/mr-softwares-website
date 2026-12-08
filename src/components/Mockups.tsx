import type { ReactNode } from "react";
import {
  IndianRupee,
  Bus,
  CalendarCheck,
  Bell,
  Search,
  Scale,
  Users,
  Wallet,
  CalendarDays,
  Star,
  ShieldCheck,
  Check,
  Send,
  Clock,
  ImageIcon,
  BarChart3,
  Cloud,
  Smartphone,
  Cpu,
  Network,
} from "lucide-react";
import { Pic } from "@/components/ui";
import { cn } from "@/utils/cn";

/* Illustrative UI mock-ups – built with HTML/CSS. They contain no real data. */

function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative w-[186px] sm:w-[202px] rounded-[2rem] border-[6px] border-navy-900 bg-white shadow-[0_32px_68px_-20px_rgba(7,11,34,0.65)] ring-1 ring-white/20",
        className,
      )}
    >
      <div className="absolute top-1.5 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-navy-900" />
      <div className="aspect-[9/17.5] overflow-hidden rounded-[1.55rem] bg-white">{children}</div>
    </div>
  );
}

function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate grid h-[420px] w-full place-items-center overflow-hidden rounded-[24px] border border-navy-700 bg-navy-900 p-6 shadow-card sm:h-[450px] sm:p-8",
        className,
      )}
      role="img"
      aria-label="Illustrative product interface preview"
    >
      <div className="bg-grid absolute inset-0 -z-10 opacity-55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255, 59, 78, 0.28) 0%, rgba(255, 90, 95, 0.08) 42%, transparent 72%)",
        }}
      />
      {children}
    </div>
  );
}

function ESchool() {
  const tiles = [
    { i: IndianRupee, l: "Fees" },
    { i: Bus, l: "Track Bus" },
    { i: CalendarCheck, l: "Attendance" },
    { i: Bell, l: "Notices" },
  ];
  return (
    <Stage>
      <Phone>
        <div className="flex h-full flex-col px-3 pt-7 pb-3">
          <div className="flex items-center gap-2">
            <Pic name="eschool" alt="eSchool logo" className="size-8 rounded-full" />
            <div>
              <div className="text-[11px] leading-none font-bold text-ink">eSchool</div>
              <div className="mt-0.5 text-[8px] text-mute">Parent app</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {tiles.map((t) => (
              <div key={t.l} className="rounded-xl border border-line p-2.5">
                <span className="grid size-7 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <t.i className="size-3.5" />
                </span>
                <div className="mt-2 text-[10px] font-semibold text-ink">{t.l}</div>
                <div className="mt-1 h-1 w-8 rounded-full bg-line" />
              </div>
            ))}
          </div>
          <div className="relative mt-3 flex-1 overflow-hidden rounded-xl bg-brand-50">
            <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" aria-hidden>
              <path d="M-5 70 C 30 70, 40 30, 80 40 S 130 20, 170 25" fill="none" stroke="#ffc2c9" strokeWidth="6" strokeLinecap="round" />
              <path d="M-5 70 C 30 70, 40 30, 80 40 S 130 20, 170 25" fill="none" stroke="#ff3b4e" strokeWidth="1.5" strokeDasharray="3 4" />
            </svg>
            <span className="animate-pulse-ring absolute top-[38%] left-[48%] grid size-5 place-items-center rounded-full bg-brand-500 text-white">
              <Bus className="size-3" />
            </span>
            <span className="absolute bottom-1.5 left-2 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-brand-700 shadow">
              School bus · live
            </span>
          </div>
        </div>
      </Phone>
      <div className="animate-float-a absolute top-8 right-5 hidden items-center gap-2 rounded-xl border border-navy-700 bg-navy-800/90 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:flex">
        <span className="grid size-6 place-items-center rounded-full bg-brand-500/20 text-brand-400">
          <Check className="size-3.5" />
        </span>
        Fee paid via partner gateway
      </div>
    </Stage>
  );
}

function SCS() {
  return (
    <Stage>
      <Phone>
        <div className="flex h-full flex-col">
          <div className="bg-navy-900 px-3 pt-7 pb-3 text-white">
            <div className="flex items-center gap-1.5 text-[11px] font-bold">
              <Scale className="size-3.5 text-brand-400" /> SCS · Short Cause List Service
            </div>
            <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white/10 px-2 py-1.5 text-[9px] text-white/80">
              <Search className="size-3" /> Search High Court causelist
            </div>
          </div>
          <div className="flex-1 space-y-2 p-3">
            {[0, 1, 2, 3, 4].map((n) => (
              <div key={n} className="flex items-center gap-2 rounded-xl border border-line p-2">
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg text-[9px] font-bold", n === 0 ? "bg-brand-gradient text-white" : "bg-brand-50 text-brand-700")}>
                  {n + 1}
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="h-1.5 w-4/5 rounded-full bg-ink/15" />
                  <div className="h-1.5 w-1/2 rounded-full bg-line" />
                </div>
                <Star className={cn("size-3", n === 0 ? "fill-brand-500 text-brand-500" : "text-line")} />
              </div>
            ))}
          </div>
        </div>
      </Phone>
      <div className="animate-float-b absolute bottom-8 left-5 hidden rounded-xl border border-navy-700 bg-navy-800/90 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:block">
        <div className="text-[10px] font-medium text-slate-300">On the Play Store</div>
        <span className="text-brand-400">10,000+</span> installs
      </div>
    </Stage>
  );
}

function Shramdoot() {
  const mods = [
    { i: CalendarCheck, l: "Attendance" },
    { i: Wallet, l: "Payroll" },
    { i: CalendarDays, l: "Leave" },
    { i: Star, l: "Performance" },
    { i: ShieldCheck, l: "Compliance" },
  ];
  return (
    <Stage>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-navy-700/60 bg-white shadow-[0_32px_72px_-20px_rgba(10,15,44,0.85)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-mist px-3 py-2">
          <span className="size-2 rounded-full bg-brand-500" />
          <span className="size-2 rounded-full bg-navy-700/25" />
          <span className="size-2 rounded-full bg-navy-700/25" />
          <span className="ml-3 rounded-md bg-white px-3 py-0.5 text-[10px] font-medium text-mute ring-1 ring-line">shramdoot.in</span>
        </div>
        <div className="grid grid-cols-[110px_1fr]">
          <div className="space-y-1 border-r border-line p-3">
            <Pic name="shramdoot" alt="Shramdoot logo" className="mb-3 h-5 w-auto object-contain" />
            {mods.map((m, i) => (
              <div
                key={m.l}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] font-semibold",
                  i === 0 ? "bg-brand-50 text-brand-700" : "text-mute",
                )}
              >
                <m.i className="size-3" /> {m.l}
              </div>
            ))}
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 text-[11px] font-bold text-ink">
              <Users className="size-3.5 text-brand-500" /> HR overview
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((n) => (
                <div key={n} className="rounded-lg border border-line p-2">
                  <div className="h-1.5 w-7 rounded-full bg-line" />
                  <div className="mt-2 h-2.5 w-10 rounded-full bg-brand-500/80" />
                </div>
              ))}
            </div>
            <div className="mt-4 flex h-20 items-end gap-1.5 rounded-lg bg-mist p-2">
              {[40, 65, 50, 80, 60, 90, 70, 55].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
                  className="animate-grow-bar flex-1 rounded-t bg-brand-gradient"
                />
              ))}
            </div>
            <div className="mt-3 space-y-1.5">
              {[0, 1].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <span className="size-5 rounded-full bg-brand-100" />
                  <div className="h-1.5 flex-1 rounded-full bg-line" />
                  <Check className="size-3 text-brand-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}

function WaaHapp() {
  return (
    <Stage>
      <Phone>
        <div className="flex h-full flex-col bg-mist">
          <div className="flex items-center gap-2 bg-navy-900 px-3 pt-7 pb-2.5 text-white">
            <Pic name="waahapp" alt="WaaHapp logo" className="size-7 rounded-full bg-white object-contain p-0.5" />
            <div>
              <div className="text-[11px] leading-none font-bold">WaaHapp</div>
              <div className="mt-0.5 text-[8px] text-slate-300">Campaign · scheduled</div>
            </div>
          </div>
          <div className="flex-1 space-y-2 p-3">
            <div className="max-w-[85%] rounded-xl rounded-tl-none border border-line bg-white p-2 text-[9px] leading-snug text-ink shadow-sm">
              Hello <b className="text-brand-700">{"{{name}}"}</b> — a personalised message just for you.
            </div>
            <div className="max-w-[85%] overflow-hidden rounded-xl rounded-tl-none border border-line bg-white p-1 shadow-sm">
              <div className="grid h-16 place-items-center rounded-lg bg-brand-50 text-brand-700">
                <ImageIcon className="size-5" />
              </div>
              <div className="px-1 py-1 text-[9px] font-medium text-ink">Rich media sharing</div>
            </div>
            <div className="ml-auto flex max-w-[80%] items-center gap-1.5 rounded-xl rounded-tr-none bg-brand-50 p-2 text-[9px] font-medium text-ink ring-1 ring-brand-200/80 shadow-sm">
              <Clock className="size-3 text-brand-700" /> Intelligent scheduling
            </div>
            <div className="flex items-end gap-1 rounded-xl border border-line bg-white p-2">
              <BarChart3 className="size-3.5 text-brand-700" />
              {[40, 70, 55, 90].map((h, i) => (
                <div key={i} style={{ height: h / 5 + 4 }} className="w-2 rounded-t bg-brand-gradient" />
              ))}
              <span className="ml-1 text-[8px] font-medium text-mute">Analytics</span>
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-line bg-white px-3 py-2">
            <div className="h-5 flex-1 rounded-full bg-mist" />
            <span className="grid size-6 place-items-center rounded-full bg-brand-gradient text-white">
              <Send className="size-3" />
            </span>
          </div>
        </div>
      </Phone>
    </Stage>
  );
}

export function ProductMockup({ slug }: { slug: string }) {
  switch (slug) {
    case "eschool":
      return <ESchool />;
    case "scs":
      return <SCS />;
    case "shramdoot":
      return <Shramdoot />;
    default:
      return <WaaHapp />;
  }
}

/* ------------------------------------------------------------------ */
/* Hero visual                                                         */
/* ------------------------------------------------------------------ */

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[1/0.96] w-full max-w-[540px]" aria-hidden="false">
      {/* Soft red radial glow behind dashboard mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255, 59, 78, 0.32) 0%, rgba(255, 90, 95, 0.1) 55%, transparent 75%)" }}
      />

      {/* Crisp dashboard window */}
      <div className="animate-float-a absolute top-[5%] left-0 w-[86%] overflow-hidden rounded-2xl border border-navy-700 bg-navy-800/95 shadow-[0_32px_80px_-20px_rgba(10,15,44,0.9)] backdrop-blur-xl sm:w-[83%]">
        <div className="flex items-center justify-between border-b border-navy-700 bg-navy-950/60 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-brand-500" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="ml-2.5 rounded-md border border-navy-700 bg-navy-900 px-2.5 py-0.5 font-mono text-[10px] tracking-tight text-slate-300">
              cloud.mrsoftwares.in
            </span>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-brand-500/40 bg-brand-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-brand-200 sm:inline-flex">
            <span className="size-1.5 rounded-full bg-brand-500" /> 99.97% Uptime
          </span>
        </div>
        <div className="grid grid-cols-[58px_1fr] sm:grid-cols-[66px_1fr]">
          <div className="flex flex-col items-center gap-2.5 border-r border-navy-700 bg-navy-950/35 p-3">
            {[Cloud, Network, Smartphone, Cpu].map((I, i) => (
              <span
                key={i}
                className={cn(
                  "grid size-9 place-items-center rounded-xl transition-colors",
                  i === 0
                    ? "bg-brand-gradient text-white shadow-[0_8px_18px_-4px_rgba(255,59,78,0.5)]"
                    : "border border-navy-700 bg-navy-900/70 text-slate-300",
                )}
              >
                <I className="size-4" aria-hidden />
              </span>
            ))}
          </div>
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Cloud Platform</div>
                <div className="mt-0.5 font-display text-sm font-bold text-white">Active Deployments</div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/40 bg-brand-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-brand-200">
                <span className="size-1.5 rounded-full bg-brand-500" /> Live
              </span>
            </div>
            <div className="relative mt-4 flex h-28 items-end gap-1.5 rounded-xl border border-navy-700 bg-navy-900/70 p-3 sm:gap-2">
              <div className="pointer-events-none absolute inset-x-3 top-1/3 border-t border-dashed border-white/10" />
              <div className="pointer-events-none absolute inset-x-3 top-2/3 border-t border-dashed border-white/10" />
              {[38, 56, 46, 72, 62, 86, 68, 95, 78, 90].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
                  className="animate-grow-bar relative z-10 flex-1 rounded-t-md bg-brand-gradient"
                />
              ))}
            </div>
            <div className="mt-3.5 grid grid-cols-3 gap-2">
              {[
                { name: "ERP", pct: "84%" },
                { name: "CRM", pct: "91%" },
                { name: "IoT", pct: "78%" },
              ].map((t) => (
                <div key={t.name} className="rounded-xl border border-navy-700 bg-navy-900/60 p-2.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-white">
                    <span>{t.name}</span>
                    <span className="text-brand-400">{t.pct}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-navy-700">
                    <div className="h-full rounded-full bg-brand-gradient" style={{ width: t.pct }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* developer illustration from the existing site */}
      <Pic
        name="hero"
        alt="Illustration of a MR Softwares developer surrounded by code, video and app windows"
        eager
        width={720}
        height={673}
        className="animate-float-b absolute right-0 bottom-0 w-[50%] drop-shadow-[0_24px_36px_rgba(0,0,0,0.55)] sm:right-[-2%] sm:w-[54%]"
      />

      {/* floating glass-style stat badges */}
      <div className="animate-float-b absolute top-0 right-1 flex items-center gap-2.5 rounded-2xl border border-navy-700 bg-navy-800/85 px-3.5 py-2.5 text-white shadow-2xl backdrop-blur-md sm:right-2">
        <span className="grid size-8 place-items-center rounded-xl bg-brand-500/20 text-brand-400">
          <Cloud className="size-4" aria-hidden />
        </span>
        <div>
          <div className="text-sm leading-none font-extrabold text-white tabular-nums">99.97%</div>
          <div className="mt-1 text-[10px] font-medium text-slate-300">cloud availability</div>
        </div>
      </div>
      <div className="animate-float-a absolute bottom-[10%] left-0 flex items-center gap-2.5 rounded-2xl border border-navy-700 bg-navy-800/85 px-3.5 py-2.5 text-white shadow-2xl backdrop-blur-md [animation-delay:1.2s] sm:left-[-2%]">
        <span className="grid size-8 place-items-center rounded-xl bg-brand-500/20 text-brand-400">
          <Smartphone className="size-4" aria-hidden />
        </span>
        <div>
          <div className="text-sm leading-none font-extrabold text-white tabular-nums">150+ apps</div>
          <div className="mt-1 text-[10px] font-medium text-slate-300">live on Play Store</div>
        </div>
      </div>
    </div>
  );
}
