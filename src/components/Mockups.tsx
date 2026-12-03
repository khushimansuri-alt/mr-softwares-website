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
        "relative w-[210px] rounded-[2.2rem] border-[7px] border-navy-900 bg-white shadow-[0_40px_80px_-24px_rgba(6,11,31,0.6)]",
        className,
      )}
    >
      <div className="absolute top-1.5 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-navy-900" />
      <div className="aspect-[9/18.5] overflow-hidden rounded-[1.6rem] bg-white">{children}</div>
    </div>
  );
}

function Stage({ from, children, className }: { from: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate grid min-h-[360px] place-items-center overflow-hidden rounded-[2rem] bg-gradient-to-br p-8",
        from,
        className,
      )}
      role="img"
      aria-label="Illustrative product interface preview"
    >
      <div className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div className="absolute -top-16 -right-16 -z-10 size-64 rounded-full bg-white/20 blur-3xl" />
      {children}
    </div>
  );
}

function ESchool() {
  const tiles = [
    { i: IndianRupee, l: "Fees", c: "bg-emerald-50 text-emerald-600" },
    { i: Bus, l: "Track Bus", c: "bg-amber-50 text-amber-600" },
    { i: CalendarCheck, l: "Attendance", c: "bg-brand-50 text-brand-600" },
    { i: Bell, l: "Notices", c: "bg-rose-50 text-rose-500" },
  ];
  return (
    <Stage from="from-brand-600 via-brand-500 to-accent-cyan">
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
                <span className={cn("grid size-7 place-items-center rounded-lg", t.c)}>
                  <t.i className="size-3.5" />
                </span>
                <div className="mt-2 text-[10px] font-semibold text-ink">{t.l}</div>
                <div className="mt-1 h-1 w-8 rounded-full bg-line" />
              </div>
            ))}
          </div>
          <div className="relative mt-3 flex-1 overflow-hidden rounded-xl bg-brand-50">
            <svg viewBox="0 0 160 90" className="absolute inset-0 size-full" aria-hidden>
              <path d="M-5 70 C 30 70, 40 30, 80 40 S 130 20, 170 25" fill="none" stroke="#c6d8ff" strokeWidth="6" strokeLinecap="round" />
              <path d="M-5 70 C 30 70, 40 30, 80 40 S 130 20, 170 25" fill="none" stroke="#2f6bff" strokeWidth="1.5" strokeDasharray="3 4" />
            </svg>
            <span className="animate-pulse-ring absolute top-[38%] left-[48%] grid size-5 place-items-center rounded-full bg-accent-cyan text-white">
              <Bus className="size-3" />
            </span>
            <span className="absolute bottom-1.5 left-2 rounded-full bg-white px-2 py-0.5 text-[8px] font-semibold text-brand-600 shadow">
              School bus · live
            </span>
          </div>
        </div>
      </Phone>
      <div className="animate-float-a absolute top-10 right-6 hidden items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-ink shadow-xl sm:flex">
        <span className="grid size-6 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <Check className="size-3.5" />
        </span>
        Fee paid via partner gateway
      </div>
    </Stage>
  );
}

function SCS() {
  return (
    <Stage from="from-navy-800 via-accent-violet to-brand-500">
      <Phone>
        <div className="flex h-full flex-col">
          <div className="bg-navy-900 px-3 pt-8 pb-3 text-white">
            <div className="flex items-center gap-1.5 text-[11px] font-bold">
              <Scale className="size-3.5 text-accent-cyan" /> SCS · Short Cause List Service
            </div>
            <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white/10 px-2 py-1.5 text-[9px] text-white/70">
              <Search className="size-3" /> Search High Court causelist
            </div>
          </div>
          <div className="flex-1 space-y-2 p-3">
            {[0, 1, 2, 3, 4].map((n) => (
              <div key={n} className="flex items-center gap-2 rounded-xl border border-line p-2">
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg text-[9px] font-bold", n === 0 ? "bg-accent-violet text-white" : "bg-brand-50 text-brand-600")}>
                  {n + 1}
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="h-1.5 w-4/5 rounded-full bg-ink/15" />
                  <div className="h-1.5 w-1/2 rounded-full bg-line" />
                </div>
                <Star className={cn("size-3", n === 0 ? "fill-amber-400 text-amber-400" : "text-line")} />
              </div>
            ))}
          </div>
        </div>
      </Phone>
      <div className="animate-float-b absolute bottom-10 left-6 hidden rounded-xl bg-white px-3 py-2 text-xs font-semibold text-ink shadow-xl sm:block">
        <div className="text-[10px] font-medium text-mute">On the Play Store</div>
        10,000+ installs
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
    <Stage from="from-navy-900 via-brand-700 to-accent-cyan">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-24px_rgba(6,11,31,0.6)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-mist px-3 py-2">
          <span className="size-2 rounded-full bg-rose-400" />
          <span className="size-2 rounded-full bg-amber-400" />
          <span className="size-2 rounded-full bg-emerald-400" />
          <span className="ml-3 rounded-md bg-white px-3 py-0.5 text-[10px] text-mute ring-1 ring-line">shramdoot.in</span>
        </div>
        <div className="grid grid-cols-[110px_1fr]">
          <div className="space-y-1 border-r border-line p-3">
            <Pic name="shramdoot" alt="Shramdoot logo" className="mb-3 h-5 w-auto object-contain" />
            {mods.map((m, i) => (
              <div
                key={m.l}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] font-semibold",
                  i === 0 ? "bg-brand-50 text-brand-600" : "text-mute",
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
                  <div className="mt-2 h-2.5 w-10 rounded-full bg-brand-500/70" />
                </div>
              ))}
            </div>
            <div className="mt-4 flex h-20 items-end gap-1.5 rounded-lg bg-mist p-2">
              {[40, 65, 50, 80, 60, 90, 70, 55].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
                  className="animate-grow-bar flex-1 rounded-t bg-gradient-to-t from-brand-500 to-accent-cyan"
                />
              ))}
            </div>
            <div className="mt-3 space-y-1.5">
              {[0, 1].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <span className="size-5 rounded-full bg-brand-100" />
                  <div className="h-1.5 flex-1 rounded-full bg-line" />
                  <Check className="size-3 text-emerald-500" />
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
    <Stage from="from-emerald-500 via-teal-500 to-brand-500">
      <Phone>
        <div className="flex h-full flex-col bg-[#ece5dd]">
          <div className="flex items-center gap-2 bg-[#075e54] px-3 pt-8 pb-2.5 text-white">
            <Pic name="waahapp" alt="WaaHapp logo" className="size-7 rounded-full bg-white object-contain p-0.5" />
            <div>
              <div className="text-[11px] leading-none font-bold">WaaHapp</div>
              <div className="mt-0.5 text-[8px] text-white/70">Campaign · scheduled</div>
            </div>
          </div>
          <div className="flex-1 space-y-2 p-3">
            <div className="max-w-[85%] rounded-xl rounded-tl-none bg-white p-2 text-[9px] leading-snug text-ink shadow-sm">
              Hello <b className="text-emerald-600">{"{{name}}"}</b> 👋 a personalised message just for you.
            </div>
            <div className="max-w-[85%] overflow-hidden rounded-xl rounded-tl-none bg-white p-1 shadow-sm">
              <div className="grid h-16 place-items-center rounded-lg bg-gradient-to-br from-emerald-200 to-brand-200 text-emerald-700">
                <ImageIcon className="size-5" />
              </div>
              <div className="px-1 py-1 text-[9px] text-ink">Rich media sharing</div>
            </div>
            <div className="ml-auto flex max-w-[80%] items-center gap-1.5 rounded-xl rounded-tr-none bg-[#dcf8c6] p-2 text-[9px] text-ink shadow-sm">
              <Clock className="size-3 text-emerald-600" /> Intelligent scheduling
            </div>
            <div className="flex items-end gap-1 rounded-xl bg-white/90 p-2">
              <BarChart3 className="size-3.5 text-emerald-600" />
              {[40, 70, 55, 90].map((h, i) => (
                <div key={i} style={{ height: h / 5 + 4 }} className="w-2 rounded-t bg-emerald-400" />
              ))}
              <span className="ml-1 text-[8px] text-mute">Analytics</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-2">
            <div className="h-5 flex-1 rounded-full bg-mist" />
            <span className="grid size-6 place-items-center rounded-full bg-[#075e54] text-white">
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
    <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[560px]" aria-hidden="false">
      <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-brand-500/40 via-accent-violet/30 to-accent-cyan/30 blur-3xl" />

      {/* dashboard window */}
      <div className="animate-float-a absolute top-[4%] left-0 w-[82%] overflow-hidden rounded-2xl border border-white/15 bg-navy-800/80 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] backdrop-blur">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-400/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 rounded-md bg-white/10 px-3 py-0.5 text-[10px] text-white/60">cloud.mrsoftwares.in</span>
        </div>
        <div className="grid grid-cols-[70px_1fr]">
          <div className="space-y-3 border-r border-white/10 p-3">
            {[Cloud, Network, Smartphone, Cpu].map((I, i) => (
              <span key={i} className={cn("grid size-9 place-items-center rounded-lg", i === 0 ? "bg-brand-500 text-white" : "bg-white/5 text-white/60")}>
                <I className="size-4" />
              </span>
            ))}
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="h-2 w-24 rounded-full bg-white/25" />
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400" /> Live
              </span>
            </div>
            <div className="mt-4 flex h-28 items-end gap-2">
              {[35, 55, 45, 70, 60, 85, 65, 95, 75, 88].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
                  className="animate-grow-bar flex-1 rounded-t-md bg-gradient-to-t from-brand-500 via-brand-400 to-accent-cyan"
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["ERP", "CRM", "IoT"].map((t) => (
                <div key={t} className="rounded-lg bg-white/5 p-2 ring-1 ring-white/10">
                  <div className="text-[10px] font-semibold text-white/80">{t}</div>
                  <div className="mt-1.5 h-1 rounded-full bg-gradient-to-r from-brand-400 to-accent-cyan" style={{ width: `${55 + t.length * 12}%` }} />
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
        className="animate-float-b absolute right-[-4%] bottom-[-2%] w-[56%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
      />

      {/* floating chips */}
      <div className="animate-float-b absolute top-[-1%] right-[2%] flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-2xl">
        <span className="grid size-8 place-items-center rounded-xl bg-brand-50 text-brand-600">
          <Cloud className="size-4" />
        </span>
        <div>
          <div className="text-sm leading-none font-extrabold text-ink">99.97%</div>
          <div className="mt-1 text-[10px] font-medium text-mute">cloud availability</div>
        </div>
      </div>
      <div className="animate-float-a absolute bottom-[14%] left-[-3%] flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-2xl [animation-delay:1.2s]">
        <span className="grid size-8 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
          <Smartphone className="size-4" />
        </span>
        <div>
          <div className="text-sm leading-none font-extrabold text-ink">150+ apps</div>
          <div className="mt-1 text-[10px] font-medium text-mute">live on Play Store</div>
        </div>
      </div>
    </div>
  );
}
