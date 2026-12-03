import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, MessageCircle } from "lucide-react";
import { Link, usePath } from "@/lib/router";
import { services, products, company } from "@/data/content";
import { Button, Container, Pic } from "@/components/ui";
import { cn } from "@/utils/cn";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="MR Softwares – home">
      <Pic name="logo" alt="MR Softwares logo" eager width={40} height={40} className="size-10 rounded-xl shadow-md ring-1 ring-white/20" />
      <span className="leading-none">
        <span className={cn("block font-display text-lg font-extrabold tracking-tight", light ? "text-white" : "text-ink")}>
          MR Softwares
        </span>
        <span className={cn("mt-1 block text-[10px] font-semibold tracking-[0.2em] uppercase", light ? "text-brand-200/70" : "text-mute")}>
          Ujjain · India
        </span>
      </span>
    </Link>
  );
}

type MenuKey = "services" | "products" | null;

export default function Header() {
  const path = usePath();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState<MenuKey>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const solid = scrolled || mobile;
  const enter = (m: MenuKey) => {
    window.clearTimeout(closeTimer.current);
    setOpen(m);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  const linkCls = (active: boolean) =>
    cn(
      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
      solid ? "text-ink/80 hover:text-brand-600" : "text-white/80 hover:text-white",
      active && (solid ? "text-brand-600" : "text-white"),
    );

  const is = (p: string) => (p === "/" ? path === "/" : path === p || path.startsWith(p + "/"));
  const productRoutes = path.startsWith("/products");
  const serviceRoutes = path.startsWith("/services");
  const portfolioRoutes =
    is("/our-portfolio") || is("/case-studies") || is("/projects") || projectsPaths.some((p) => is(p));

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
          document.getElementById("main")?.scrollIntoView();
        }}
        className="fixed top-2 left-2 z-[100] -translate-y-20 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg focus:translate-y-0"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid ? "border-b border-line bg-white/85 shadow-[0_8px_30px_-18px_rgba(11,20,55,0.25)] backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Logo light={!solid} />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            <Link to="/" className={linkCls(path === "/")}>
              Home
            </Link>
            <Link to="/about-us" className={linkCls(is("/about-us"))}>
              About Us
            </Link>

            {(["services", "products"] as const).map((m) => (
              <div key={m} className="relative" onMouseEnter={() => enter(m)} onMouseLeave={leave}>
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={open === m}
                  onClick={() => setOpen(open === m ? null : m)}
                  className={cn(linkCls(m === "services" ? serviceRoutes : productRoutes), "inline-flex items-center gap-1 capitalize")}
                >
                  {m}
                  <ChevronDown className={cn("size-3.5 transition-transform", open === m && "rotate-180")} aria-hidden />
                </button>

                <div
                  className={cn(
                    "absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200",
                    open === m ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
                  )}
                >
                  {m === "services" ? (
                    <div className="w-[640px] rounded-2xl border border-line bg-white p-3 shadow-[0_30px_80px_-20px_rgba(11,20,55,0.35)]">
                      <ul className="grid grid-cols-2 gap-1">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/services/${s.slug}`}
                              className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50"
                            >
                              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                                <s.icon className="size-[18px]" aria-hidden />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-ink">{s.title}</span>
                                <span className="mt-0.5 line-clamp-1 block text-xs text-mute">{s.short}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/services"
                        className="mt-2 flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700"
                      >
                        View all services <span aria-hidden>→</span>
                      </Link>
                    </div>
                  ) : (
                    <div className="w-[380px] rounded-2xl border border-line bg-white p-3 shadow-[0_30px_80px_-20px_rgba(11,20,55,0.35)]">
                      <ul className="space-y-1">
                        {products.map((p) => (
                          <li key={p.slug}>
                            <Link
                              to={`/products/${p.slug}`}
                              className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-brand-50"
                            >
                              <span className="grid h-11 w-14 shrink-0 place-items-center rounded-lg bg-mist p-1.5 ring-1 ring-line">
                                <Pic name={p.logo} alt={`${p.name} logo`} className="max-h-full max-w-full object-contain" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-ink">{p.name}</span>
                                <span className="block text-xs text-mute">{p.category}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/products"
                        className="mt-2 flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-700"
                      >
                        All products <span aria-hidden>→</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}

            <Link to="/our-portfolio" className={linkCls(portfolioRoutes)}>
              Portfolio
            </Link>
            <Link to="/contact" className={linkCls(is("/contact"))}>
              Contact Us
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button to="/contact" size="md" variant={solid ? "primary" : "light"}>
                Let's Talk
              </Button>
            </div>
            <button
              type="button"
              className={cn(
                "grid size-11 place-items-center rounded-full lg:hidden",
                solid ? "text-ink hover:bg-brand-50" : "text-white hover:bg-white/10",
              )}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              aria-controls="mobile-nav"
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </Container>

        {/* Mobile panel */}
        <div
          id="mobile-nav"
          className={cn(
            "overflow-y-auto border-t border-line bg-white transition-[max-height,opacity] duration-300 lg:hidden",
            mobile ? "max-h-[calc(100dvh-72px)] opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <Container className="py-4">
            <ul className="space-y-1">
              {[
                { to: "/", label: "Home" },
                { to: "/about-us", label: "About Us" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="block rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-brand-50">
                    {l.label}
                  </Link>
                </li>
              ))}
              {(["services", "products"] as const).map((m) => (
                <li key={m}>
                  <button
                    type="button"
                    aria-expanded={mobileSub === m}
                    onClick={() => setMobileSub(mobileSub === m ? null : m)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-ink capitalize hover:bg-brand-50"
                  >
                    {m}
                    <ChevronDown className={cn("size-4 transition-transform", mobileSub === m && "rotate-180")} />
                  </button>
                  {mobileSub === m && (
                    <ul className="mb-2 ml-4 space-y-0.5 border-l-2 border-brand-100 pl-3">
                      <li>
                        <Link to={`/${m}`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-brand-600">
                          All {m}
                        </Link>
                      </li>
                      {(m === "services" ? services : products).map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/${m}/${s.slug}`}
                            className="block rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-brand-50"
                          >
                            {"title" in s ? s.title : s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              {[
                { to: "/our-portfolio", label: "Portfolio" },
                { to: "/contact", label: "Contact Us" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="block rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-brand-50">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 pb-4">
              <Button to="/contact" size="lg" className="w-full">
                Let's Talk
              </Button>
              <a
                href={company.whatsappChat}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-ink ring-1 ring-line"
              >
                <MessageCircle className="size-4 text-emerald-500" /> Chat on WhatsApp
              </a>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}

const projectsPaths = [
  "/treehouse-education-accessories",
  "/nitiraj-engineers",
  "/fluidonomics",
  "/staff-attendance-and-hr-management",
];
