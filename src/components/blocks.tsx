import { useState, type FormEvent } from "react";
import { ArrowUpRight, MapPin, Mail, Phone, MessageCircle, Send } from "lucide-react";
import { Link } from "@/lib/router";
import { company, caseStudies, type Project, type Service, type Product } from "@/data/content";
import { Button, Container, Pic, Reveal, ArrowLink } from "@/components/ui";
import { cn } from "@/utils/cn";

/* ---------------- Service card ---------------- */
export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Reveal delay={(i % 3) * 80} className="h-full">
      <Link
        to={`/services/${s.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift"
      >
        <div className="absolute -top-20 -right-20 size-48 rounded-full bg-brand-100 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
        <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-violet text-white shadow-lg shadow-brand-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <s.icon className="size-6" aria-hidden />
        </span>
        <h3 className="relative mt-6 text-xl font-bold text-ink">{s.title}</h3>
        <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-mute">{s.short}</p>
        <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          Learn more
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </Link>
    </Reveal>
  );
}

/* ---------------- Product card ---------------- */
export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  return (
    <Reveal delay={(i % 2) * 100} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
        <div className={cn("relative h-1.5 bg-gradient-to-r", p.accent)} />
        <div className="flex flex-1 flex-col p-7">
          <div className="flex items-center justify-between gap-4">
            <span className="grid h-14 min-w-20 place-items-center rounded-2xl bg-mist px-3 ring-1 ring-line">
              <Pic name={p.logo} alt={`${p.name} logo`} className="max-h-10 w-auto max-w-[130px] object-contain" />
            </span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">{p.category}</span>
          </div>
          <h3 className="mt-6 text-2xl font-extrabold text-ink">{p.name}</h3>
          <p className="mt-1 text-sm font-semibold text-brand-600">{p.tagline}</p>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mute">{p.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button to={`/products/${p.slug}`} size="sm">
              Learn More
            </Button>
            <Button href={p.url} variant="ghost" size="sm" external>
              {p.urlLabel}
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------------- Project card ---------------- */
const bgFor: Record<string, string> = {
  nitiraj: "bg-[#0b5aa8]",
  fluid: "bg-white",
  "th-case": "bg-gradient-to-br from-brand-50 to-white",
};
const posFor: Record<string, string> = { uips: "object-top", hr: "object-center" };

export function ProjectCard({ p, i = 0 }: { p: Project; i?: number }) {
  const contain = p.fit === "contain" || p.image === "nitiraj";
  return (
    <Reveal delay={(i % 3) * 80} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
        <Link to={p.path} className="relative block aspect-[16/11] overflow-hidden bg-mist" aria-label={`${p.name} – view project`}>
          <Pic
            name={p.image}
            alt={`${p.name} – project preview`}
            className={cn(
              "size-full transition-transform duration-700 group-hover:scale-105",
              contain ? "object-contain p-8" : cn("object-cover", posFor[p.image]),
              contain && (bgFor[p.image] ?? ""),
            )}
          />
          <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow backdrop-blur">
            {p.category}
          </span>
          <span className="absolute right-4 bottom-4 grid size-10 translate-y-2 place-items-center rounded-full bg-brand-500 text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg leading-snug font-bold text-ink">{p.name}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mute">{p.short}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <ArrowLink to={p.path}>{caseStudies[p.slug] ? "View case study" : "View more"}</ArrowLink>
            {p.external && (
              <a
                href={p.external}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-mute underline-offset-4 hover:text-brand-600 hover:underline"
              >
                {p.externalLabel} ↗
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------------- Contact form (mailto + WhatsApp) ---------------- */
export function ContactForm({ subject = "I want to enquire about", dark }: { subject?: string; dark?: boolean }) {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const topic = String(f.get("topic") || "").trim();
    const msg = String(f.get("message") || "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
      setErr("Please enter your name, a valid email address and a short message.");
      return;
    }
    setErr("");
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nInterested in: ${topic || "-"}\n\n${msg}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = cn(
    "w-full rounded-xl border px-4 py-3 text-[15px] transition-colors outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15",
    dark ? "border-white/15 bg-white/5 text-white placeholder:text-white/40" : "border-line bg-white text-ink placeholder:text-mute/60",
  );
  const label = cn("mb-1.5 block text-sm font-semibold", dark ? "text-white/90" : "text-ink");

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Your name
          </label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required className={field} placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            Email
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required className={field} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            Phone <span className="font-normal text-mute">(optional)</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} placeholder="+91" />
        </div>
        <div>
          <label htmlFor="cf-topic" className={label}>
            I'm interested in
          </label>
          <select id="cf-topic" name="topic" className={cn(field, "appearance-none")} defaultValue="">
            <option value="" className="text-ink">
              Select a service or product
            </option>
            {[
              "Cloud Development",
              "Managed IT Solutions",
              "Custom Software Development",
              "Web Development",
              "E-commerce Development",
              "Mobile App Development",
              "IoT Development",
              "Domain Management",
              "ERP & CRM Solutions",
              "eSchool",
              "SCS",
              "Shramdoot",
              "WaaHapp",
              "Careers",
            ].map((o) => (
              <option key={o} value={o} className="text-ink">
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="cf-msg" className={label}>
          Tell us about your project
        </label>
        <textarea id="cf-msg" name="message" rows={5} required className={field} placeholder="Share your idea, requirement or question…" />
      </div>
      {err && (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
          {err}
        </p>
      )}
      {sent && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          Thanks! Your email app should open with the message addressed to {company.email}. If it doesn't, write to us directly
          or chat on WhatsApp.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" arrow={false}>
          <Send className="size-4" aria-hidden /> Send message
        </Button>
        <Button href={company.whatsappChat} variant={dark ? "secondary" : "ghost"} size="lg" arrow={false}>
          <MessageCircle className="size-4 text-emerald-500" aria-hidden /> Chat on WhatsApp
        </Button>
      </div>
    </form>
  );
}

/* ---------------- CTA band ---------------- */
export function CTABand() {
  return (
    <section className="relative px-5 pb-20 sm:px-8 sm:pb-28" aria-labelledby="cta-title">
      <Container className="px-0 sm:px-0">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.2rem] bg-navy-950 px-6 py-14 text-white sm:px-14 sm:py-20">
            <div className="bg-grid absolute inset-0 -z-10 opacity-70" />
            <div className="absolute -top-32 -left-20 -z-10 size-[420px] rounded-full bg-brand-500/40 blur-[110px]" />
            <div className="absolute -right-20 -bottom-40 -z-10 size-[420px] rounded-full bg-accent-violet/40 blur-[120px]" />
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <span className="text-sm font-semibold tracking-wide text-accent-cyan uppercase">Ready to talk?</span>
                <h2 id="cta-title" className="mt-4 text-4xl leading-[1.05] font-extrabold sm:text-5xl">
                  Discuss your vision <span className="text-gradient">with us.</span>
                </h2>
                <p className="mt-5 max-w-lg text-lg text-brand-100/80">
                  We are waiting to hear from you. Take the first step – discuss your idea.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to="/contact" size="lg" variant="primary">
                    Let's Discuss Your Project
                  </Button>
                  <Button href={company.whatsappChat} size="lg" variant="secondary" arrow={false}>
                    <MessageCircle className="size-4" aria-hidden /> Chat now
                  </Button>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  { i: MapPin, t: company.address, h: company.mapUrl },
                  { i: Mail, t: company.email, h: `mailto:${company.email}` },
                  { i: Phone, t: `${company.tollFree} · ${company.phones[0].label}`, h: company.tollFreeHref },
                ].map((c) => (
                  <li key={c.t}>
                    <a
                      href={c.h}
                      {...(c.h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-start gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/10"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500/20 text-accent-cyan">
                        <c.i className="size-5" aria-hidden />
                      </span>
                      <span className="pt-2 text-sm text-brand-100/90">{c.t}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
