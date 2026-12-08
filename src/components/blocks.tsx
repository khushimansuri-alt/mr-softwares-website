import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, Loader2, MapPin, Mail, Phone, MessageCircle, Send, Quote, Star, X } from "lucide-react";
import { Link } from "@/lib/router";
import { company, caseStudies, type Project, type Service, type Product } from "@/data/content";
import { Button, Container, Pic, Reveal, ArrowLink } from "@/components/ui";
import { SocialIcon } from "@/components/SocialIcons";
import { cn } from "@/utils/cn";

/* ---------------- Service card ---------------- */
export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Reveal delay={(i % 3) * 70} className="h-full">
      <Link
        to={`/services/${s.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/60 hover:shadow-[0_0_0_1px_rgba(255,59,78,0.22),0_20px_44px_-16px_rgba(255,59,78,0.28)]"
      >
        <div className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-brand-100/70 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
        <span className="relative grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200/80 transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent group-hover:shadow-[0_8px_20px_-4px_rgba(255,59,78,0.45)]">
          <s.icon className="size-5" aria-hidden />
        </span>
        <h3 className="relative mt-6 font-display text-xl leading-snug font-bold text-ink transition-colors group-hover:text-brand-700">
          {s.title}
        </h3>
        <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-mute">{s.short}</p>
        <span className="relative mt-6 inline-flex items-center gap-1.5 border-t border-line/80 pt-4 text-sm font-semibold text-brand-700">
          Learn more
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden />
        </span>
      </Link>
    </Reveal>
  );
}

/* ---------------- Product card ---------------- */
export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  return (
    <Reveal delay={(i % 2) * 100} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/50 hover:shadow-lift">
        <div className={cn("relative h-1.5 bg-gradient-to-r", p.accent)} />
        <div className="flex flex-1 flex-col p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="grid h-14 min-w-20 place-items-center rounded-xl bg-mist px-3 ring-1 ring-line">
              <Pic name={p.logo} alt={`${p.name} logo`} className="max-h-10 w-auto max-w-[130px] object-contain" />
            </span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200/70">
              {p.category}
            </span>
          </div>
          <h3 className="mt-6 text-2xl font-extrabold text-ink">{p.name}</h3>
          <p className="mt-1 text-sm font-semibold text-brand-700">{p.tagline}</p>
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
  nitiraj: "bg-navy-900",
  fluid: "bg-white",
  "th-case": "bg-gradient-to-br from-brand-50 to-white",
};
const posFor: Record<string, string> = { uips: "object-top", hr: "object-center" };

export function ProjectCard({ p, i = 0 }: { p: Project; i?: number }) {
  const contain = p.fit === "contain" || p.image === "nitiraj";
  return (
    <Reveal delay={(i % 3) * 70} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-3 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/50 hover:shadow-lift">
        <Link
          to={p.path}
          className="relative block aspect-video w-full overflow-hidden rounded-xl bg-mist"
          aria-label={`${p.name} – view project`}
        >
          <Pic
            name={p.image}
            alt={`${p.name} – project preview`}
            width={640}
            height={360}
            className={cn(
              "size-full transition-transform duration-500 group-hover:scale-105",
              contain ? "object-contain p-6 sm:p-7" : cn("object-cover", posFor[p.image]),
              contain && (bgFor[p.image] ?? ""),
            )}
          />
          <span className="absolute top-3 left-3 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">
            {p.category}
          </span>
          {/* Hover dark overlay + red "View project" label */}
          <div className="absolute inset-0 flex items-center justify-center bg-navy-900/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-xs font-bold tracking-wide text-white shadow-red">
              View project <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </div>
        </Link>
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <h3 className="font-display text-lg leading-snug font-bold text-ink">{p.name}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mute">{p.short}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-4">
            <ArrowLink to={p.path}>{caseStudies[p.slug] ? "View case study" : "View more"}</ArrowLink>
            {p.external && (
              <a
                href={p.external}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-mute underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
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

/* ---------------- Testimonial card ---------------- */
export function TestimonialCard({
  t,
  i = 0,
}: {
  t: { quote: string; name: string; role: string };
  i?: number;
}) {
  const initials = t.name
    .split(/\s+/)
    .map((w) => w.replace(/[^A-Za-z]/g, "")[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <Reveal delay={i * 80} className="h-full">
      <figure className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lift">
        <div className="flex items-center justify-between gap-4">
          <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-200/70">
            <Quote className="size-4" aria-hidden />
          </span>
          <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="size-4 fill-brand-500 text-brand-500" aria-hidden />
            ))}
          </div>
        </div>
        <blockquote className="mt-5 flex-1 border-l-2 border-brand-200 pl-4 text-[15px] leading-relaxed text-mute">
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line pt-5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-gradient font-display text-sm font-bold text-white shadow-sm"
          >
            {initials}
          </span>
          <span className="min-w-0">
            <span className="block font-display text-base font-bold text-ink">{t.name}</span>
            <span className="block text-xs font-medium text-mute">{t.role}</span>
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

/* ---------------- Contact form (mailto + validation + spam guard) ---------------- */
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

export function ContactForm({ subject = "I want to enquire about", dark }: { subject?: string; dark?: boolean }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const mountedAt = useRef(Date.now());

  const validate = (f: FormData): FieldErrors => {
    const next: FieldErrors = {};
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const msg = String(f.get("message") || "").trim();

    if (name.length < 2) next.name = "Please enter your full name.";
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) next.phone = "Please enter a valid phone number.";
    if (msg.length < 10) next.message = "Please share at least a short description (10+ characters).";
    return next;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    // Honeypot + minimum human interaction timing check
    const honey = String(f.get("company_website") || "").trim();
    if (honey || Date.now() - mountedAt.current < 700) {
      setToast({ type: "error", text: "Submission blocked by spam protection. Please wait a moment and try again." });
      return;
    }

    const nextErrors = validate(f);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setToast({ type: "error", text: "Please fix the highlighted fields before sending your message." });
      return;
    }

    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const topic = String(f.get("topic") || "").trim();
    const budget = String(f.get("budget") || "").trim();
    const msg = String(f.get("message") || "").trim();

    setLoading(true);
    setToast(null);
    window.setTimeout(() => {
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "-"}`,
        `Service / Product: ${topic || "-"}`,
        `Estimated Budget: ${budget || "-"}`,
        "",
        msg,
      ].join("\n");
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setLoading(false);
      setToast({
        type: "success",
        text: `Thanks, ${name}! Your email app should open addressed to ${company.email}. If it doesn't, email us directly or use WhatsApp below.`,
      });
    }, 350);
  };

  const clearErr = (k: keyof FieldErrors) => {
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const field = (hasErr?: boolean) =>
    cn(
      "w-full rounded-xl border px-3.5 py-2.5 text-sm transition-all focus-visible:outline-2 focus-visible:outline-brand-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 sm:py-3 sm:text-[15px]",
      dark ? "border-white/20 bg-white/5 text-white placeholder:text-slate-400" : "border-line bg-mist/60 text-ink placeholder:text-slate-500 focus:bg-white",
      hasErr && "border-brand-500 ring-2 ring-brand-500/15",
    );
  const label = cn("mb-1.5 block text-sm font-semibold", dark ? "text-white/90" : "text-ink");

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {/* Honeypot field for basic spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Your name <span className="text-brand-600">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-err" : undefined}
            onChange={() => clearErr("name")}
            className={field(Boolean(errors.name))}
            placeholder="Full name"
          />
          {errors.name && (
            <p id="cf-name-err" className="mt-1.5 text-xs font-medium text-brand-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className={label}>
            Email <span className="text-brand-600">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
            onChange={() => clearErr("email")}
            className={field(Boolean(errors.email))}
            placeholder="you@company.com"
          />
          {errors.email && (
            <p id="cf-email-err" className="mt-1.5 text-xs font-medium text-brand-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-phone" className={label}>
            Phone <span className="font-normal text-mute">(optional)</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "cf-phone-err" : undefined}
            onChange={() => clearErr("phone")}
            className={field(Boolean(errors.phone))}
            placeholder="+91 98765 43210"
          />
          {errors.phone && (
            <p id="cf-phone-err" className="mt-1.5 text-xs font-medium text-brand-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-topic" className={label}>
            Service
          </label>
          <select id="cf-topic" name="topic" className={field()} defaultValue="">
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
        <label htmlFor="cf-budget" className={label}>
          Budget <span className="font-normal text-mute">(optional)</span>
        </label>
        <select id="cf-budget" name="budget" className={field()} defaultValue="">
          <option value="" className="text-ink">
            Select estimated budget (optional)
          </option>
          {[
            "Under ₹50,000",
            "₹50,000 – ₹1,50,000",
            "₹1,50,000 – ₹5,00,000",
            "₹5,00,000+",
            "Let's discuss",
          ].map((b) => (
            <option key={b} value={b} className="text-ink">
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-msg" className={label}>
          Tell us about your project <span className="text-brand-600">*</span>
        </label>
        <textarea
          id="cf-msg"
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-msg-err" : undefined}
          onChange={() => clearErr("message")}
          className={field(Boolean(errors.message))}
          placeholder="Share your idea, requirement or question…"
        />
        {errors.message && (
          <p id="cf-msg-err" className="mt-1.5 text-xs font-medium text-brand-700">
            {errors.message}
          </p>
        )}
      </div>

      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium shadow-sm",
            toast.type === "error"
              ? "border-brand-200 bg-brand-50 text-brand-700"
              : "border-navy-700/20 bg-mist text-ink",
          )}
        >
          {toast.type === "error" ? (
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
          ) : (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
          )}
          <p className="flex-1 leading-relaxed">{toast.text}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="rounded-md p-0.5 text-mute transition-colors hover:text-ink"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" size="lg" arrow={false} disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden /> Send Message
            </>
          )}
        </Button>
        <Button href={company.whatsappChat} variant={dark ? "secondary" : "ghost"} size="lg" arrow={false}>
          <SocialIcon name="WhatsApp" className="size-5" /> Chat on WhatsApp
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
          <div className="relative isolate overflow-hidden rounded-[24px] border border-navy-700 bg-navy-900 px-6 py-14 text-white shadow-card sm:px-14 sm:py-20">
            <div className="bg-hero-glow absolute inset-0 -z-10" />
            <div className="bg-grid absolute inset-0 -z-10 opacity-70" />
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <span className="text-sm font-semibold tracking-wide text-brand-400 uppercase">Ready to talk?</span>
                <h2 id="cta-title" className="mt-4 text-4xl leading-[1.08] font-extrabold sm:text-5xl">
                  Discuss your vision <span className="text-gradient">with us.</span>
                </h2>
                <p className="mt-5 max-w-lg text-lg text-slate-300">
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
                      className="flex items-start gap-4 rounded-2xl border border-navy-700 bg-navy-800/80 p-4 backdrop-blur transition-colors hover:border-brand-500/60 hover:bg-navy-800"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-500/20 text-brand-400">
                        <c.i className="size-5" aria-hidden />
                      </span>
                      <span className="pt-2 text-sm text-slate-200">{c.t}</span>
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
