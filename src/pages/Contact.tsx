import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { usePageMeta } from "@/lib/router";
import { company, socials } from "@/data/content";
import { Container, PageHero, Pic, Reveal, Section } from "@/components/ui";
import { ContactForm } from "@/components/blocks";

function Info({ icon: I, title, children }: { icon: typeof Mail; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <I className="size-5" aria-hidden />
      </span>
      <div className="text-[15px] text-mute">
        <h3 className="mb-1 font-display text-sm font-bold text-ink">{title}</h3>
        {children}
      </div>
    </li>
  );
}

export function Contact() {
  usePageMeta(
    "Contact Us | MR Softwares, Freegunj, Ujjain",
    "Let's Connect – MR Softwares, 10, Madan Bhawan, Shanku Marg, Freegunj, Ujjain (MP) 456010. Call 1800-212-8088 or email info@mrsoftwares.in.",
  );
  const a = "font-medium text-ink hover:text-brand-600";
  return (
    <>
      <PageHero
        eyebrow="Let's Connect"
        crumbs={[{ label: "Contact Us" }]}
        title={
          <>
            Contact <span className="text-gradient">us.</span>
          </>
        }
        desc="Discuss your vision with us. We are waiting to hear from you."
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <ul className="space-y-4">
              <Info icon={MapPin} title="Our Location">
                <address className="not-italic">
                  <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className={a}>
                    {company.address}
                  </a>
                </address>
              </Info>
              <Info icon={Phone} title="Call Us On">
                <a href={company.tollFreeHref} className={a}>
                  {company.tollFree}
                </a>{" "}
                (toll free)
                <br />
                {company.phones.map((p, i) => (
                  <span key={p.href}>
                    {i > 0 && ", "}
                    <a href={p.href} className={a}>
                      {p.label}
                    </a>
                  </span>
                ))}
              </Info>
              <Info icon={Mail} title="Email">
                <a href={`mailto:${company.email}`} className={a}>
                  {company.email}
                </a>
              </Info>
              <Info icon={MessageCircle} title="WhatsApp">
                <a href={company.whatsappChat} target="_blank" rel="noopener noreferrer" className={a}>
                  Chat now
                </a>
              </Info>
              <Info icon={Clock} title="Support hours">
                {company.hours}
              </Info>
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:text-brand-600 hover:ring-brand-400"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-10">
              <h2 className="text-2xl font-extrabold text-ink">Send us a message</h2>
              <p className="mt-2 mb-7 text-mute">Tell us a little about your project and we'll get back to you.</p>
              <ContactForm />
            </div>
          </Reveal>
        </Container>
      </Section>
      <section aria-label="Map" className="px-5 pb-20 sm:px-8 sm:pb-28">
        <Container className="px-0 sm:px-0">
          <Reveal>
            <iframe
              title="MR Softwares location on Google Maps"
              src="https://maps.google.com/maps?output=embed&q=10%2C%20Shanku%20Marg%2C%20Freeganj%2C%20Madhav%20Nagar%2C%20Ujjain%2C%20Madhya%20Pradesh%20456010&z=14&t=m"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full rounded-[2rem] border border-line shadow-card"
            />
          </Reveal>
        </Container>
      </section>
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
                className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(47,107,255,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-600"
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
              <li className="flex gap-3"><Mail className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden /><a href={`mailto:${company.email}`} className="hover:text-brand-600">{company.email}</a></li>
              <li className="flex gap-3"><Phone className="mt-1 size-5 shrink-0 text-brand-500" aria-hidden /><a href={company.tollFreeHref} className="hover:text-brand-600">{company.tollFree}</a></li>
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
