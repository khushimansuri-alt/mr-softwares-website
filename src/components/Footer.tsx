import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/lib/router";
import { company, products, socials } from "@/data/content";
import { Pic } from "@/components/ui";
import { FOOTER_SOCIAL_NAMES, SocialIcon } from "@/components/SocialIcons";

const footerSocials = FOOTER_SOCIAL_NAMES.map((name) => socials.find((s) => s.label === name)).filter(
  (s): s is (typeof socials)[number] => Boolean(s),
);

function FooterHeading({ title }: { title: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-[13px] font-semibold tracking-[0.08em] text-white uppercase">{title}</h2>
      <div aria-hidden="true" className="mt-2.5 h-[2px] w-7 rounded-full bg-brand-gradient" />
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-sm leading-[1.9] text-footer-link transition-all duration-200 hover:translate-x-1 hover:text-white"
    >
      <ArrowRight
        className="-ml-4 size-3.5 shrink-0 text-brand-500 opacity-0 transition-all duration-200 group-hover:ml-0 group-hover:opacity-100"
        aria-hidden
      />
      <span>{children}</span>
    </Link>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-navy-700/80 bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-1/2 h-[380px] w-[900px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(255, 59, 78, 0.14) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8">
        {/* 12-column Footer Grid (Brand + Quick Links + Products + Get in Touch) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Brand + Short Tagline + Single-row Social Icons */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5" aria-label="MR Softwares – home">
              <Pic
                name="logo"
                alt="MR Softwares logo"
                eager
                width={44}
                height={44}
                className="size-11 rounded-xl shadow-md ring-1 ring-white/15"
              />
              <span className="leading-none">
                <span className="block font-display text-xl font-extrabold tracking-tight text-white">
                  MR Softwares
                </span>
                <span className="mt-1.5 block text-[11px] font-semibold tracking-[0.2em] text-footer-link uppercase">
                  Ujjain · India
                </span>
              </span>
            </Link>

            <p className="mt-5 line-clamp-3 max-w-xs text-sm leading-relaxed text-footer-link">
              MR Softwares is a team of highly motivated and dedicated software engineers and professionals offering
              software development as a service from Ujjain (MP).
            </p>

            <div className="mt-7">
              <FooterHeading title="FOLLOW US" />
              <div className="flex flex-nowrap items-center gap-3">
                {footerSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MR Softwares on ${s.label}`}
                    title={s.label}
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-navy-700 bg-navy-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-[0_8px_20px_-4px_var(--brand-glow)]"
                  >
                    <SocialIcon name={s.label} className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Columns 2 & 3: 2-column grid on mobile, span-2 and span-2 on desktop */}
          <div className="grid grid-cols-2 gap-8 lg:contents">
            <div className="lg:col-span-2">
              <FooterHeading title="QUICK LINKS" />
              <ul className="space-y-0.5">
                {[
                  ["Home", "/"],
                  ["About Us", "/about-us"],
                  ["Portfolio", "/our-portfolio"],
                  ["Case Studies", "/case-studies"],
                  ["Careers", "/careers"],
                  ["Social Initiative", "/toll-sudhar"],
                  ["Contact Us", "/contact"],
                ].map(([label, to]) => (
                  <li key={to}>
                    <FooterLink to={to}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <FooterHeading title="PRODUCTS" />
              <ul className="space-y-0.5">
                {products.map((p) => (
                  <li key={p.slug}>
                    <FooterLink to={`/products/${p.slug}`}>{p.name}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-4">
            <FooterHeading title="GET IN TOUCH" />
            <ul className="space-y-4 text-sm text-footer-link">
              <li className="flex items-start gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-navy-700 bg-navy-800 text-brand-400">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <a
                  href={company.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors duration-200 hover:text-white"
                >
                  {company.address}
                </a>
              </li>

              <li className="flex items-center gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-navy-700 bg-navy-800 text-brand-400">
                  <Mail className="size-4" aria-hidden />
                </span>
                <a
                  href={`mailto:${company.email}`}
                  className="break-all transition-colors duration-200 hover:text-white"
                >
                  {company.email}
                </a>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-navy-700 bg-navy-800 text-brand-400">
                  <Phone className="size-4" aria-hidden />
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <a
                    href={company.tollFreeHref}
                    className="block w-full py-0.5 font-semibold text-white transition-colors duration-200 hover:text-brand-400"
                  >
                    {company.tollFree} <span className="text-xs font-normal text-footer-link">(Toll Free)</span>
                  </a>
                  {company.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="block w-full py-0.5 text-sm whitespace-nowrap text-footer-link transition-colors duration-200 hover:text-white"
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-navy-700 pt-8 text-xs text-footer-link sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MR Softwares, Ujjain (MP). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <li>
                <Link to="/privacy-policy" className="transition-colors duration-200 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="transition-colors duration-200 hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="grid size-9 place-items-center rounded-full border border-navy-700 bg-navy-800 text-footer-link transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-gradient hover:text-white hover:shadow-[0_6px_16px_-4px_var(--brand-glow)]"
            >
              <ArrowUp className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
