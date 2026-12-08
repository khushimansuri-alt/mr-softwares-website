import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";
import { img } from "@/lib/images";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Fade / slide-in on scroll */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  const Comp = Tag as "div";
  return (
    <Comp ref={ref as never} className={cn("reveal", shown && "in", className)} style={style}>
      {children}
    </Comp>
  );
}

/** Always renders the final value immediately (no mid-animation state) */
export function Counter({
  to,
  suffix = "",
  plain = false,
}: {
  to: number;
  suffix?: string;
  plain?: boolean;
  duration?: number;
}) {
  const formatted = plain ? String(to) : to.toLocaleString("en-IN");
  return (
    <span className="tabular-nums" aria-label={`${formatted}${suffix}`}>
      {formatted}
      {suffix}
    </span>
  );
}

type BtnProps = {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark" | "light";
  size?: "md" | "lg" | "sm";
  className?: string;
  arrow?: boolean;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";
const variants = {
  primary:
    "bg-brand-gradient text-white shadow-[0_12px_28px_-8px_rgba(255,59,78,0.55)] hover:brightness-105 hover:shadow-[0_16px_34px_-8px_rgba(255,59,78,0.68)] hover:-translate-y-0.5",
  secondary:
    "border border-white/35 bg-white/[0.04] text-white backdrop-blur-sm hover:bg-white/[0.12] hover:border-white/60 hover:-translate-y-0.5",
  ghost:
    "border border-line bg-white text-ink hover:border-brand-500/60 hover:text-brand-700 hover:bg-brand-50/60 hover:-translate-y-0.5",
  dark: "bg-navy-900 text-white hover:bg-navy-800 hover:-translate-y-0.5 shadow-sm",
  light: "bg-white text-navy-900 hover:bg-brand-50 hover:-translate-y-0.5 shadow-lg",
};
const sizes = { sm: "px-4 py-2 text-sm", md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-[15px]" };

export function Button({
  to,
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  arrow = true,
  external,
  onClick,
  type = "button",
  disabled,
}: BtnProps) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      {children}
      {arrow &&
        (external ? (
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        ) : (
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        ))}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a
        href={href}
        className={cls}
        {...(external || href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase",
        dark
          ? "bg-navy-800/90 text-brand-200 ring-1 ring-inset ring-navy-700"
          : "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200/80",
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", dark ? "bg-brand-400" : "bg-brand-500")} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
  dark,
  as: H = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <H
        className={cn(
          "mt-4 text-3xl leading-[1.16] font-extrabold sm:text-4xl lg:text-[44px]",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </H>
      <div
        aria-hidden="true"
        className={cn("mt-4 h-1 w-12 rounded-full bg-brand-gradient", align === "center" && "mx-auto")}
      />
      {desc && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-slate-300" : "text-mute")}>
          {desc}
        </p>
      )}
    </Reveal>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "mist" | "navy";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-28",
        tone === "mist" && "bg-mist",
        tone === "navy" && "bg-navy-900 text-white",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Pic({
  name,
  alt,
  className,
  eager,
  width,
  height,
}: {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <img
      src={img(name)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}

export function ArrowLink({ to, href, children, className }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const cls = cn(
    "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-500",
    className,
  );
  const arrow = <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />;
  if (to)
    return (
      <Link to={to} className={cls}>
        {children}
        {arrow}
      </Link>
    );
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
    </a>
  );
}

/** Dark hero banner used at the top of every inner page */
export function PageHero({
  eyebrow,
  title,
  desc,
  children,
  crumbs,
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  children?: ReactNode;
  crumbs?: { label: string; to?: string }[];
}) {
  return (
    <header className="relative isolate overflow-hidden bg-navy-900 pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-hero-glow absolute inset-0" />
        <div className="bg-grid absolute inset-0" />
      </div>
      <Container>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-300">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden className="text-slate-500">/</span>
                  {c.to ? (
                    <Link to={c.to} className="transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-white" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-3xl">
          {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
          {desc && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{desc}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-b from-transparent to-white"
      />
    </header>
  );
}
