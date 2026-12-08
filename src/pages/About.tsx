import { usePageMeta } from "@/lib/router";
import { aboutFaq, industries, whyGoOnline } from "@/data/content";
import { Button, Container, Counter, Pic, PageHero, Reveal, Section, SectionHeading } from "@/components/ui";
import { CTABand } from "@/components/blocks";
import { Link } from "@/lib/router";
import { ArrowUpRight, Clock } from "lucide-react";

export default function About() {
  usePageMeta(
    "About Us | MR Softwares – Software Development Company, Ujjain",
    "MR Softwares is a team of highly motivated and dedicated professionals working on cutting-edge web and smartphone technologies. Strong presence in Education, Law and Government.",
  );
  const milestones = [
    { v: "2008", l: "Founded in 2008" },
    { v: "100+", l: "Reached over 100+ actively managed websites" },
    { v: "150+", l: "Over 150 apps made live on the Play Store" },
    { v: "10,000+", l: "10,000+ installs on the SCS app" },
  ];
  return (
    <>
      <PageHero
        eyebrow="About Us"
        crumbs={[{ label: "About Us" }]}
        title={
          <>
            Ergonomic web visibility, <span className="text-gradient">for every business size.</span>
          </>
        }
        desc="We are a team of dedicated individuals that are driven to ensure ergonomic web visibility for business sizes."
      >
        <Button to="/contact" size="lg">
          Contact Us
        </Button>
      </PageHero>

      <Section>
        <Container className="grid items-start gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="MR Softwares"
              title={<>We provide solutions, to all your tech problems</>}
            />
            <Reveal delay={80}>
              <p className="mt-6 text-lg leading-relaxed text-mute">
                MR Softwares started software operations in Sept, 2008 at Ujjain (MP). We pride ourselves in being a team of
                highly motivated and dedicated professionals working on cutting-edge web and smartphone technologies to produce
                reliable solutions for your business. Through all the years of our existence, we have developed a strong
                presence in the Education, Law and Government verticals, and as of today, we are serving millions of users
                spread all across the globe.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-mute">
                We hold expertise in ERP, CRM, web development, app development (iOS/Android), IoT development, Cloud
                development, and much more. MR Softwares is a team of software engineers and professionals offering software
                development as a service, from Ujjain (MP).
              </p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2.5rem] bg-brand-500/12 blur-2xl" />
              <Pic
                name="about"
                alt="Innovation idea board held up in front of a bokeh background"
                className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card ring-1 ring-line"
                width={900}
                height={667}
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Milestones */}
      <Section tone="navy" className="overflow-hidden">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative">
          <SectionHeading dark eyebrow="Milestones" title={<>Our journey in numbers</>} />
          <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {milestones.map((m, i) => (
              <Reveal key={m.l} delay={i * 80} as="li">
                <div className="h-full rounded-2xl border border-navy-700 bg-navy-800/85 p-6 backdrop-blur">
                  <div className="font-display text-4xl font-extrabold text-gradient">
                    <Counter
                      to={parseInt(m.v.replace(/\D/g, ""), 10)}
                      suffix={m.v.includes("+") ? "+" : ""}
                      plain={m.v === "2008"}
                    />
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{m.l}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={320} as="li">
              <div className="h-full rounded-2xl bg-brand-gradient p-6 text-white shadow-red">
                <Clock className="size-8 text-white/90" aria-hidden />
                <p className="mt-3 text-sm font-semibold">9 AM – 7 PM IST (+5:30 GMT) support</p>
              </div>
            </Reveal>
          </ol>
        </Container>
      </Section>

      {/* Why go online */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Why Go Online?"
            title={
              <>
                The web is where <span className="text-gradient-dark">your customers are</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {whyGoOnline.map((t, i) => {
              const pct = t.match(/^(\d+)%/)?.[1];
              return (
                <Reveal key={t} delay={(i % 2) * 90} className="h-full">
                  <div className="flex h-full gap-6 rounded-3xl border border-line bg-white p-7 shadow-card">
                    <div className="font-display text-5xl font-extrabold text-gradient-dark">{pct ? `${pct}%` : "•"}</div>
                    <p className="text-[16px] leading-relaxed text-mute">{pct ? t.replace(/^\d+%\s*/, "") : t}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="mist">
        <Container>
          <SectionHeading eyebrow="How we work" title={<>Simple answers to the questions we hear most</>} />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {aboutFaq.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 90} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-white p-7 shadow-card">
                  <span className="font-display text-sm font-bold text-brand-700">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-bold text-ink">{f.q}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Verticals" title={<>Where we've built a strong presence</>} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.title} delay={i * 70}>
                <Link
                  to="/our-portfolio"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-lift"
                >
                  <span className="flex items-center gap-3 font-display font-bold text-ink">
                    <span className="grid size-10 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200/80 transition-colors group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent">
                      <ind.icon className="size-5" aria-hidden />
                    </span>
                    {ind.title}
                  </span>
                  <ArrowUpRight className="size-4 text-mute transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
