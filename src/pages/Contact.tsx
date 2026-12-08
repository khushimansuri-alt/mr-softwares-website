import { useState } from "react";
import { ChevronDown, Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { usePageMeta } from "@/lib/router";
import { company, socials } from "@/data/content";
import { Button, Container, PageHero, Pic, Reveal, Section, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/blocks";
import { FOOTER_SOCIAL_NAMES, SocialIcon } from "@/components/SocialIcons";
import { cn } from "@/utils/cn";

const contactSocials = FOOTER_SOCIAL_NAMES.map((name) => socials.find((s) => s.label === name)).filter(
  (s): s is (typeof socials)[number] => Boolean(s),
);

/* Generic editable placeholder FAQ copy – customize as needed */
const contactFaq = [
  {
    q: "How long does a typical project take to launch?",
    a: "Most standard business websites go live within 2 to 4 weeks, while custom web platforms, mobile apps, or ERP/CRM integrations typically take 6 to 12 weeks depending on scope and milestones.",
  },
  {
    q: "How does your pricing and payment process work?",
    a: "Every project is scoped around your exact requirements. We share a clear proposal with milestone-based billing before work begins, with packages tailored for startups, institutions, and enterprises.",
  },
  {
    q: "What kind of support and training do you provide after launch?",
    a: "We provide remote onboarding, team training over screen sharing and telephone, and ongoing server upkeep and technical support during standard hours (9 AM – 7 PM IST).",
  },
  {
    q: "Can you customize an existing product or integrate with third-party tools?",
    a: "Yes. We build custom modules, payment gateway integrations, biometric/IoT hardware feeds, and API connections tailored to your workflow.",
  },
];

function NavyInfoCard({
  icon: I,
  title,
  children,
}: {
  icon: typeof Mail;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3.5 rounded-2xl border border-navy-700 bg-navy-800/85 p-4 transition-colors hover:border-brand-500/40">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand-500/30 bg-brand-500/20 text-brand-400">
        <I className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1 text-sm text-footer-link">
        <h3 className="font-display text-xs font-semibold tracking-[0.06em] text-white uppercase">{title}</h3>
        <div className="mt-1.5">{children}</div>
      </div>
    </li>
  );
}

function ContactFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="mx-auto mt-12 max-w-3xl space-y-3">
      {contactFaq.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `contact-faq-panel-${idx}`;
        const btnId = `contact-faq-btn-${idx}`;
        return (
          <div
            key={item.q}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition-all duration-200",
              isOpen ? "border-brand-500/50 shadow-lift" : "border-line shadow-card",
            )}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-ink transition-colors hover:text-brand-700 sm:text-lg"
              >
                <span>{item.q}</span>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                    isOpen ? "bg-brand-gradient text-white" : "bg-brand-50 text-brand-700",
                  )}
                >
                  <ChevronDown
                    className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                    aria-hidden
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="border-t border-line/80 px-6 py-4 text-[15px] leading-relaxed text-mute"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Contact() {
  usePageMeta(
    "Contact Us | MR Softwares, Freegunj, Ujjain",
    "Let's Connect – MR Softwares, 10, Madan Bhawan, Shanku Marg, Freegunj, Ujjain (MP) 456010. Call 1800-212-8088 or email info@mrsoftwares.in.",
  );
  const linkDark = "block py-0.5 text-sm font-medium text-white transition-colors hover:text-brand-400";

  return (
    <>
      <PageHero
        eyebrow="Let's Connect"
        crumbs={[{ label: "Contact Us" }]}
        title={
          <>
            Let's build something <span className="text-gradient">great</span> together
          </>
        }
        desc="Discuss your vision with us. We are waiting to hear from you."
      />

      <Section>
        <Container className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
          {/* LEFT: White Contact Form Card */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
              <div className="h-1.5 w-full bg-brand-gradient" />
              <div className="p-6 sm:p-10">
                <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Send us a message</h2>
                <p className="mt-2 mb-7 text-mute">Tell us a little about your project and we'll get back to you.</p>
                <ContactForm />
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Navy Info Cards + Quick-connect Row */}
          <Reveal delay={100}>
            <div className="rounded-2xl border border-navy-700 bg-navy-900 p-6 text-white shadow-card sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-white">Direct Contact</h2>
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-200">
                  <span className="size-1.5 rounded-full bg-brand-400" />
                  We reply within 24 hours
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                <NavyInfoCard icon={MapPin} title="Address">
                  <address className="not-italic">
                    <a
                      href={company.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leading-relaxed text-slate-200 transition-colors hover:text-white"
                    >
                      {company.address}
                    </a>
                  </address>
                </NavyInfoCard>

                <NavyInfoCard icon={Mail} title="Email">
                  <a href={`mailto:${company.email}`} className={linkDark}>
                    {company.email}
                  </a>
                </NavyInfoCard>

                <NavyInfoCard icon={Phone} title="Toll-Free & Phone Numbers">
                  <div className="flex flex-col gap-1">
                    <a href={company.tollFreeHref} className="block py-0.5 text-sm font-semibold text-white transition-colors hover:text-brand-400">
                      {company.tollFree} <span className="text-xs font-normal text-footer-link">(Toll Free)</span>
                    </a>
                    {company.phones.map((p) => (
                      <a key={p.href} href={p.href} className="block py-0.5 text-sm text-footer-link transition-colors hover:text-white">
                        {p.label}
                      </a>
                    ))}
                  </div>
                </NavyInfoCard>

                <NavyInfoCard icon={Clock} title="Working Hours">
                  <p className="text-slate-200">{company.hours}</p>
                </NavyInfoCard>
              </ul>

              {/* Quick-connect row: WhatsApp + Call now */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={company.whatsappChat}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-700 bg-navy-800 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-navy-800/90"
                >
                  <SocialIcon name="WhatsApp" className="size-5" />
                  WhatsApp Chat
                </a>
                <Button href={company.tollFreeHref} variant="primary" size="md" arrow={false} className="py-3">
                  <Phone className="size-4" aria-hidden /> Call now
                </Button>
              </div>

              {/* Social Icons */}
              <div className="mt-7 border-t border-navy-700 pt-6">
                <h3 className="font-display text-xs font-semibold tracking-[0.08em] text-footer-link uppercase">
                  Connect on Social
                </h3>
                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  {contactSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`MR Softwares on ${s.label}`}
                      title={s.label}
                      className="grid size-10 place-items-center rounded-full border border-navy-700 bg-navy-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-[0_8px_20px_-4px_var(--brand-glow)]"
                    >
                      <SocialIcon name={s.label} className="size-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Full-width Lazy-loaded Google Map */}
      <section aria-label="Map" className="px-5 pb-20 sm:px-8 sm:pb-24">
        <Container className="px-0 sm:px-0">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border-2 border-navy-900 bg-navy-900 p-1.5 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-white">
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  <MapPin className="size-4 shrink-0 text-brand-400" aria-hidden />
                  <span>{company.address}</span>
                </div>
                <a
                  href={company.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-400 transition-colors hover:text-white"
                >
                  Open in Google Maps <ExternalLink className="size-3.5" aria-hidden />
                </a>
              </div>
              <iframe
                title="MR Softwares location on Google Maps"
                src="https://maps.google.com/maps?output=embed&q=10%2C%20Shanku%20Marg%2C%20Freeganj%2C%20Madhav%20Nagar%2C%20Ujjain%2C%20Madhya%20Pradesh%20456010&z=14&t=m"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full rounded-xl border border-navy-700"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Short FAQ Accordion */}
      <Section tone="mist">
        <Container>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title={
              <>
                Answers before we <span className="text-gradient-dark">get started</span>
              </>
            }
            desc="Common questions about timelines, pricing, and ongoing support."
          />
          <ContactFaq />
        </Container>
      </Section>
    </>
  );
}

export function Careers() {
  usePageMeta("Careers | Join the MR Softwares team", "Current vacancies at MR Softwares, Ujjain. We offer competitive salaries along with various perks.");
  return (
    <>
      <PageHero
        eyebrow="Careers"
        crumbs={[{ label: "Careers" }]}
        title={
          <>
            Current <span className="text-gradient">vacancies.</span>
          </>
        }
        desc="If you think you are the kind of person who is driven by passion to work and enjoy learning, walk right in – we are looking for you!"
      />
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">Join the MR Softwares team</h2>
            <p className="mt-5 text-lg leading-relaxed text-mute">
              We offer competitive salaries in the industry, along with various perks from time to time. To join the MR Softwares
              team, please click below.
            </p>
            <div className="mt-8">
              <a
                href="#/jobs"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-[15px] font-semibold text-white shadow-red transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                Apply Here <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Pic name="careers" alt="A handshake illustration – join the MR Softwares team" className="mx-auto w-full max-w-md" />
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

export function Jobs() {
  usePageMeta("Apply | Jobs at MR Softwares", "Apply for a job at MR Softwares, Ujjain.");
  return (
    <>
      <PageHero
        eyebrow="Jobs"
        crumbs={[{ label: "Careers", to: "/careers" }, { label: "Apply" }]}
        title={
          <>
            Apply to <span className="text-gradient">join us.</span>
          </>
        }
        desc="Send us a few lines about yourself – we'll be in touch."
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-ink">Let's Connect</h2>
            <ul className="mt-6 space-y-4 text-mute">
              <li className="flex gap-3"><MapPin className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden />{company.address}</li>
              <li className="flex gap-3"><Mail className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden /><a href={`mailto:${company.email}`} className="hover:text-brand-700">{company.email}</a></li>
              <li className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden /><a href={company.tollFreeHref} className="hover:text-brand-700">{company.tollFree}</a></li>
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-10">
              <ContactForm subject="Job application – MR Softwares" />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
