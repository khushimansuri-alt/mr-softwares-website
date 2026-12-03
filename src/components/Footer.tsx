import { MessageCircle, MapPin, Mail, Phone, type LucideIcon } from "lucide-react";
import { Link } from "@/lib/router";
import { company, services, products, socials } from "@/data/content";
import { Container } from "@/components/ui";
import { Logo } from "@/components/Header";

const iconMap: Record<string, LucideIcon | string> = {
  Facebook: "f",
  Instagram: "Ig",
  YouTube: "Yt",
  LinkedIn: "in",
  Dribbble: "Dr",
  WhatsApp: MessageCircle,
  Behance: "Bē",
  Freelancer: "Fl",
};

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-sm font-bold tracking-wide text-white uppercase">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

const fl = "text-brand-100/70 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[360px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
      <Container className="relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-brand-100/70">
              MR Softwares is a team of highly motivated and dedicated software engineers and professionals offering
              software development as a service from Ujjain (MP) – with expertise in ERP, CRM, web development, app
              development (iOS/Android), IoT development, Cloud development and much more.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-brand-100/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-cyan" aria-hidden />
                <span>{company.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-cyan" aria-hidden />
                <a href={`mailto:${company.email}`} className="hover:text-white">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-cyan" aria-hidden />
                <span>
                  <a href={company.tollFreeHref} className="hover:text-white">
                    {company.tollFree}
                  </a>{" "}
                  (toll free) ·{" "}
                  {company.phones.map((p, i) => (
                    <span key={p.href}>
                      {i > 0 && " · "}
                      <a href={p.href} className="hover:text-white">
                        {p.label}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <Col title="Quick links">
              {[
                ["Home", "/"],
                ["About Us", "/about-us"],
                ["Portfolio", "/our-portfolio"],
                ["Case Studies", "/case-studies"],
                ["Careers", "/careers"],
                ["Social Initiative", "/toll-sudhar"],
                ["Contact Us", "/contact"],
              ].map(([l, to]) => (
                <li key={to}>
                  <Link to={to} className={fl}>
                    {l}
                  </Link>
                </li>
              ))}
            </Col>
            <Col title="Services">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className={fl}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </Col>
            <Col title="Products">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to={`/products/${p.slug}`} className={fl}>
                    {p.name}
                  </Link>
                </li>
              ))}
              <li className="pt-3 text-xs font-semibold tracking-wide text-white uppercase">Follow us</li>
              <li className="flex flex-wrap gap-2">
                {socials.map((s) => {
                  const I = iconMap[s.label];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`MR Softwares on ${s.label}`}
                      title={s.label}
                      className="grid size-9 place-items-center rounded-full bg-white/8 text-xs font-bold text-brand-100 ring-1 ring-white/10 transition-all hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white"
                    >
                      {typeof I === "string" ? I : <I className="size-4" aria-hidden />}
                    </a>
                  );
                })}
              </li>
            </Col>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-100/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MR Softwares, Ujjain (MP). All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-conditions" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>Powered by MR Softwares</li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
