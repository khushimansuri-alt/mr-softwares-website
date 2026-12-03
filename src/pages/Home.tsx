import { ArrowUpRight, Check, Clock, Globe2, Headphones, Layers, Quote, Server, ShieldCheck, Smartphone, Users2 } from "lucide-react";
import { Link, usePageMeta } from "@/lib/router";
import { services, products, projects, clients, testimonials, industries, milestones, company } from "@/data/content";
import { ArrowLink, Button, Container, Counter, Eyebrow, Pic, Reveal, Section, SectionHeading } from "@/components/ui";
import { HeroVisual, ProductMockup } from "@/components/Mockups";
import { CTABand, ProjectCard, ServiceCard } from "@/components/blocks";
import { cn } from "@/utils/cn";

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-32 pb-20 text-white sm:pt-40 sm:pb-28" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-48 -left-32 h-[520px] w-[720px] rounded-full bg-brand-500/30 blur-[130px]" />
        <div className="absolute top-20 -right-40 h-[420px] w-[520px] rounded-full bg-accent-violet/30 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>
      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal>
            <Eyebrow dark>Web Development Solution</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-title" className="mt-6 text-[2.75rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-[4.25rem]">
              Take your business <span className="text-gradient">to the cloud.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100/80">
              80% of mobile phone users search for a business online before any purchases. MR Softwares is a software
              development company that can help you get there – with ERP, CRM, web, app, IoT and cloud solutions built
              around your business.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/services" size="lg">
                Explore Our Solutions
              </Button>
              <Button to="/contact" size="lg" variant="secondary">
                Let's Discuss Your Project
              </Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                ["2008", "Founded"],
                ["200+", "websites worked on"],
                ["150+", "apps live on Play Store"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl font-extrabold text-white sm:text-3xl">{v}</dt>
                  <dd className="mt-1 text-xs text-brand-100/60 sm:text-sm">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <HeroVisual />
        </Reveal>
      </Container>
    </section>
  );
}

function Strip() {
  const items = ["ERP", "CRM", "Web Development", "App Development (iOS / Android)", "IoT Development", "Cloud Development", "Managed IT", "E-commerce", "Domain Management"];
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-b border-line bg-white py-5" aria-label="Our expertise">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-10 text-sm font-semibold tracking-wide text-mute uppercase">
            {t}
            <span className="size-1.5 rounded-full bg-brand-400" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <Section id="about">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-lg">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brand-500/20 via-accent-violet/10 to-accent-cyan/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-card ring-1 ring-line">
              <Pic name="about" alt="A person holding an 'Innovation' idea board" className="aspect-[4/3.4] w-full object-cover" width={900} height={667} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <div className="text-xs font-semibold tracking-wide text-accent-cyan uppercase">Ujjain, Madhya Pradesh</div>
                <div className="font-display text-lg font-bold">Software development as a service</div>
              </div>
            </div>
            <div className="animate-float-a absolute -right-3 -bottom-6 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-line sm:-right-8">
              <div className="font-display text-3xl font-extrabold text-gradient-dark">Sept 2008</div>
              <div className="mt-1 text-xs font-medium text-mute">operations began at Ujjain (MP)</div>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Us"
            title={
              <>
                A team of dedicated engineers, <span className="text-gradient-dark">building for your business.</span>
              </>
            }
          />
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-mute">
              MR Softwares started its operations in Sept 2008 at Ujjain (MP). We pride ourselves on being a team of highly
              motivated and dedicated software engineers and professionals offering software development as a service. We
              hold expertise in ERP, CRM, web development, app development (iOS/Android), IoT development, Cloud development,
              and much more.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-mute">
              Over the years we have developed a strong presence in the Education, Law and Government verticals, and today we
              are serving millions of users spread across the globe.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Every business is unique – we have a package that suits you", "Web apps hosted online, live on iOS & Android if required", "Custom development around your requirements", "Remote training and support after deployment"].map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button to="/about-us">Read More About Us</Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Stats() {
  const list = [
    { ...milestones[0], note: "Sept 2008 at Ujjain (MP)" },
    { ...milestones[1], note: "actively managed by us or hosted on our server" },
    { ...milestones[3], note: "made live on the Play Store" },
    { ...milestones[4], note: "installs on the SCS app" },
  ];
  return (
    <section className="relative bg-mist py-16 sm:py-20" aria-label="MR Softwares in numbers">
      <Container>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line shadow-card ring-1 ring-line lg:grid-cols-4">
          {list.map((m, i) => (
            <Reveal key={m.label + i} delay={i * 80} className="bg-white p-7 sm:p-9">
              <dd className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                <span className="text-gradient-dark">
                  <Counter to={m.value} suffix={m.suffix} plain={m.plain} />
                </span>
              </dd>
              <dt className="mt-3 text-sm leading-snug font-medium text-mute">
                {m.plain ? (
                  <>
                    Founded in 2008 <span className="block text-xs text-mute/70">{m.note}</span>
                  </>
                ) : (
                  <>
                    {m.value === 200 ? "websites" : m.value === 150 ? "apps" : "installs"}{" "}
                    <span className="block text-xs text-mute/70">{m.note}</span>
                  </>
                )}
              </dt>
            </Reveal>
          ))}
        </dl>
        <p className="mt-5 text-center text-sm text-mute">
          Over 100+ websites actively managed · {company.hours}
        </p>
      </Container>
    </section>
  );
}

function ServicesSection() {
  return (
    <Section id="services">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              We help you grow your business <span className="text-gradient-dark">at your pace</span>
            </>
          }
          desc="From cloud infrastructure to custom ERP – every business is unique, and we have a package that suits you."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ProductsSection() {
  return (
    <Section id="products" tone="mist" className="overflow-hidden">
      <div className="bg-grid-light pointer-events-none absolute inset-0" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Our Products"
          title={
            <>
              Products built for <span className="text-gradient-dark">real-world operations</span>
            </>
          }
          desc="We are a well-established web development firm with branches in many industries. Have a look at our products and solutions."
        />
        <div className="mt-16 space-y-24">
          {products.map((p, i) => (
            <div key={p.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                <ProductMockup slug={p.slug} />
              </Reveal>
              <Reveal delay={100}>
                <div className="flex items-center gap-4">
                  <span className="grid h-14 min-w-20 place-items-center rounded-2xl bg-white px-3 shadow-card ring-1 ring-line">
                    <Pic name={p.logo} alt={`${p.name} logo`} className="max-h-10 w-auto max-w-[140px] object-contain" />
                  </span>
                  <Eyebrow>{p.category}</Eyebrow>
                </div>
                <h3 className="mt-5 text-3xl font-extrabold text-ink sm:text-4xl">{p.name}</h3>
                <p className="mt-2 font-display text-lg font-semibold text-brand-600">{p.tagline}</p>
                <p className="mt-4 text-[17px] leading-relaxed text-mute">{p.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink ring-1 ring-line">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to={`/products/${p.slug}`}>Learn More</Button>
                  <Button href={p.url} variant="ghost" external>
                    Visit {p.urlLabel}
                  </Button>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Why() {
  const cardBase = "relative overflow-hidden rounded-3xl p-7 ring-1 ring-white/10";
  return (
    <Section tone="navy" id="why" className="overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/3 size-[520px] rounded-full bg-brand-500/25 blur-[130px]" />
      <Container className="relative">
        <SectionHeading
          dark
          eyebrow="Why Choose MR Softwares"
          title={
            <>
              Experience, expertise and <span className="text-gradient">a reliable partner</span>
            </>
          }
          desc="Since 2008 we have worked on cutting-edge web and smartphone technologies to produce reliable solutions for your business."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          <Reveal className="lg:col-span-3">
            <div className={cn(cardBase, "h-full bg-gradient-to-br from-brand-600 to-brand-500")}>
              <Globe2 className="size-8 text-white/80" aria-hidden />
              <h3 className="mt-5 text-2xl font-bold">Serving millions of users, globally</h3>
              <p className="mt-3 max-w-md text-brand-50/90">
                A strong presence in the Education, Law and Government verticals – our software is used by millions of users
                spread across the globe.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Education", "Law", "Government"].map((t) => (
                  <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-3">
            <div className={cn(cardBase, "h-full bg-white/5 backdrop-blur")}>
              <Server className="size-8 text-accent-cyan" aria-hidden />
              <div className="mt-5 flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold">99.97%</span>
                <span className="pb-1.5 text-sm text-brand-100/70">cloud availability</span>
              </div>
              <p className="mt-3 text-brand-100/80">
                We manage and deploy cloud infrastructure at the best cost – and as a managed service provider we ensure your
                business is live at all times, with no downtime at all.
              </p>
            </div>
          </Reveal>
          {[
            { i: Smartphone, t: "150+ apps live", d: "Over 150 apps made live on the Play Store.", c: "lg:col-span-2" },
            { i: Users2, t: "10,000+ installs", d: "On the SCS app – the High Court causelist app.", c: "lg:col-span-2" },
            { i: Layers, t: "200+ websites", d: "Actively managed by us or hosted on our server with one-time development.", c: "lg:col-span-2" },
            { i: Headphones, t: "Remote training & support", d: "After deployment, over screen sharing and telephone. Support 9 AM – 7 PM IST (+5:30 GMT).", c: "lg:col-span-3" },
            { i: ShieldCheck, t: "Packages for every business", d: "Every business is unique – we have plans that fit your needs. Custom development around your requirement.", c: "lg:col-span-3" },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 70} className={c.c}>
              <div className={cn(cardBase, "h-full bg-white/5 backdrop-blur transition-colors hover:bg-white/10")}>
                <c.i className="size-7 text-accent-cyan" aria-hidden />
                <h3 className="mt-4 text-xl font-bold">{c.t}</h3>
                <p className="mt-2 text-[15px] text-brand-100/75">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-brand-100/60">
            <Clock className="size-4" aria-hidden /> Founded in 2008 · Ujjain (MP), India
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

function Industries() {
  return (
    <Section id="industries">
      <Container>
        <SectionHeading
          eyebrow="Industries We Serve"
          title={
            <>
              Deep roots in <span className="text-gradient-dark">Education, Law and Government</span>
            </>
          }
          desc="Our projects and products span the sectors where reliable, scalable software matters most."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={i * 80} className="h-full">
              <div className="group h-full rounded-3xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift">
                <span className="grid size-14 place-items-center rounded-2xl bg-navy-900 text-accent-cyan transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <ind.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{ind.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{ind.body}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {ind.examples.map((e) => (
                    <li key={e.to}>
                      <Link to={e.to} className="group/l flex items-center justify-between text-sm font-semibold text-ink hover:text-brand-600">
                        {e.label}
                        <ArrowUpRight className="size-4 text-mute transition-transform group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Portfolio() {
  return (
    <Section id="portfolio" tone="mist">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Our Portfolio"
            title={
              <>
                Recent projects & <span className="text-gradient-dark">showcase</span>
              </>
            }
            desc="Websites, ERPs and IoT solutions delivered for schools, colleges and enterprises."
          />
          <Reveal>
            <Button to="/our-portfolio" variant="dark">
              View Full Portfolio
            </Button>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Clients() {
  const row = [...clients, ...clients];
  return (
    <Section id="clients">
      <Container>
        <SectionHeading
          eyebrow="Our Happy Clients"
          title={
            <>
              Trusted by schools, institutions <span className="text-gradient-dark">and businesses</span>
            </>
          }
          desc="We have worked on over 200+ websites that are being actively managed by us or hosted on our server with one-time development."
        />
      </Container>
      <div className="marquee mt-12 overflow-hidden py-4" aria-label="Client logos">
        <div className="animate-marquee flex w-max gap-6 pr-6">
          {row.map((c, i) => (
            <div
              key={i}
              aria-hidden={i >= clients.length}
              className="grid size-32 shrink-0 place-items-center rounded-3xl border border-line bg-white p-5 shadow-card transition-transform hover:-translate-y-1 sm:size-36"
            >
              <Pic name={c.img} alt={i < clients.length ? c.alt : ""} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
      <Container className="mt-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90} className="h-full">
              <figure className="relative flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card">
                <Quote className="size-8 text-brand-200" aria-hidden />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-mute">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-violet font-display font-bold text-white">
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-ink">{t.name}</span>
                    <span className="block text-xs text-mute">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <ArrowLink to="/case-studies">Read our case studies</ArrowLink>
        </div>
      </Container>
    </Section>
  );
}

function Social() {
  return (
    <Section tone="mist" id="social" className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-8 text-white sm:p-14 lg:grid-cols-[1.1fr_1fr]">
            <div className="bg-grid absolute inset-0 -z-10 opacity-50" />
            <div className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-accent-cyan/20 blur-[100px]" />
            <div>
              <div className="flex items-center gap-3">
                <Pic name="tollsudhar-logo" alt="Toll Sudhar logo" className="size-16 rounded-full bg-white p-1" />
                <Eyebrow dark>Our Social Initiative</Eyebrow>
              </div>
              <h2 className="mt-6 text-3xl leading-tight font-extrabold sm:text-4xl">Toll Sudhar – empowering citizens</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-brand-100/80">
                We are working on an application to empower citizens to monitor the extra charges deducted on tolls.
              </p>
              <div className="mt-8">
                <Button to="/toll-sudhar" variant="light">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <Pic name="toll-shot" alt="Newspaper coverage of extra toll charges on Indore–Ujjain highway" className="w-full rounded-2xl shadow-2xl ring-1 ring-white/20" />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export default function Home() {
  usePageMeta(
    "MR Softwares | The Best Software Development Company in India",
    "Take your business to the cloud. MR Softwares – ERP, CRM, web, app, IoT and cloud development from Ujjain (MP). Products: eSchool, SCS, Shramdoot, WaaHapp.",
  );
  return (
    <>
      <Hero />
      <Strip />
      <Intro />
      <Stats />
      <ServicesSection />
      <ProductsSection />
      <Why />
      <Industries />
      <Portfolio />
      <Clients />
      <Social />
      <CTABand />
    </>
  );
}
