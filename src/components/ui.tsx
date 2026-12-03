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
    if (typeof IntersectionObserver === "undefined") {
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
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

export function Counter({
  to,
  suffix = "",
  plain = false,
  duration = 1600,
}: {
  to: number;
  suffix?: string;
  plain?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setVal(to);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref} aria-label={`${plain ? to : to.toLocaleString("en-IN")}${suffix}`}>
      {plain ? val : val.toLocaleString("en-IN")}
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
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-offset-4 active:scale-[0.98]";
const variants = {
  primary:
    "bg-brand-500 text-white shadow-[0_8px_24px_-8px_rgba(47,107,255,0.7)] hover:bg-brand-600 hover:shadow-[0_14px_32px_-8px_rgba(47,107,255,0.8)] hover:-translate-y-0.5",
  secondary:
    "bg-white/10 text-white ring-1 ring-inset ring-white/25 backdrop-blur hover:bg-white/20 hover:-translate-y-0.5",
  ghost: "bg-white text-ink ring-1 ring-inset ring-line hover:ring-brand-400 hover:text-brand-600 hover:-translate-y-0.5",
  dark: "bg-navy-900 text-white hover:bg-navy-700 hover:-translate-y-0.5",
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
    <button type={type} onClick={onClick} className={cls}>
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
          ? "bg-white/10 text-brand-200 ring-1 ring-inset ring-white/15"
          : "bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100",
      )}
    >
      <span className={cn("size-1.5 rounded-full", dark ? "bg-accent-cyan" : "bg-brand-500")} />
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
          "mt-4 text-3xl leading-[1.1] font-extrabold sm:text-4xl lg:text-[44px]",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </H>
      {desc && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-brand-100/80" : "text-mute")}>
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
    "group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700",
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
    <header className="relative isolate overflow-hidden bg-navy-950 pt-32 pb-16 text-white sm:pt-40 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/25 blur-[120px]" />
        <div className="absolute top-10 -right-40 h-[360px] w-[360px] rounded-full bg-accent-violet/25 blur-[110px]" />
      </div>
      <Container>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-brand-200/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  {c.to ? (
                    <Link to={c.to} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current="page">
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
          <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
          {desc && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100/80">{desc}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </header>
  );
}
