import { ArrowUpRight, Check, Clock, Globe2, Headphones, Layers, Server, ShieldCheck, Smartphone, Users2 } from "lucide-react";
import { usePageMeta, Link } from "@/lib/router";
import { services, products, projects, clients, testimonials, industries, milestones, company } from "@/data/content";
import { ArrowLink, Button, Container, Counter, Eyebrow, Pic, Reveal, Section, SectionHeading } from "@/components/ui";
import { HeroVisual, ProductMockup } from "@/components/Mockups";
import { CTABand, ProjectCard, ServiceCard, TestimonialCard } from "@/components/blocks";
import { cn } from "@/utils/cn";

function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-navy-900 pt-32 pb-28 text-white sm:pt-40 sm:pb-36"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-hero-glow absolute inset-0" />
        <div className="bg-grid absolute inset-0" />
      </div>
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <Eyebrow dark>Web Development Solution</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-title" className="mt-6 text-[2.5rem] leading-[1.06] font-extrabold sm:text-6xl lg:text-[4.25rem]">
              Take your business to the <span className="text-gradient">cloud.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              80% of mobile phone users search for a business online before any purchases. MR Softwares is a software
              development company that can help you get there – with ERP, CRM, web, app, IoT and cloud solutions built
              around your business.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button to="/services" size="lg" variant="primary">
                Explore Our Solutions
              </Button>
              <Button to="/contact" size="lg" variant="secondary" arrow={false}>
                Let's Discuss Your Project
              </Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-navy-700 pt-8 sm:gap-6">
              {[
                ["2008", "Founded"],
                ["200+", "websites worked on"],
                ["150+", "apps live on Play Store"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="font-display text-2xl font-extrabold text-white tabular-nums sm:text-3xl">{v}</dt>
                  <dd className="mt-1 text-xs text-slate-300 sm:text-sm">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={180}>
          <HeroVisual />
        </Reveal>
      </Container>
      {/* Smooth gradient fade from dark navy-900 hero into light surface (#FFFFFF) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,21,53,0) 0%, rgba(15,21,53,0.4) 40%, rgba(247,248,252,0.88) 78%, #ffffff 100%)",
        }}
      />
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
            <span className="size-1.5 rounded-full bg-brand-500" />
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
            <div className="absolute -inset-4 rounded-[2.5rem] bg-brand-500/12 blur-2xl" />
            <div className="relative overflow-hidden rounded-[24px] shadow-card ring-1 ring-line">
              <Pic name="about" alt="A person holding an 'Innovation' idea board" className="aspect-[4/3.4] w-full object-cover" width={900} height={667} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <div className="text-xs font-semibold tracking-wide text-brand-400 uppercase">Ujjain, Madhya Pradesh</div>
                <div className="font-display text-lg font-bold">Software development as a service</div>
              </div>
            </div>
            <div className="animate-float-a absolute right-2 -bottom-5 rounded-2xl border border-line bg-white p-4 shadow-xl sm:-right-6">
              <div className="font-display text-2xl font-extrabold text-gradient-dark sm:text-3xl">Sept 2008</div>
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
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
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
    { ...milestones[0], heading: "Founded in 2008", note: "Sept 2008 at Ujjain (MP)" },
    { ...milestones[1], heading: "Websites", note: "actively managed by us or hosted on our server" },
    { ...milestones[3], heading: "Mobile Apps", note: "made live on the Play Store" },
    { ...milestones[4], heading: "App Installs", note: "installs on the SCS app" },
  ];
  return (
    <section className="relative bg-mist py-16 sm:py-20" aria-label="MR Softwares in numbers">
      <Container>
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-line shadow-card ring-1 ring-line min-[440px]:grid-cols-2 lg:grid-cols-4">
          {list.map((m, i) => (
            <Reveal key={m.label + i} delay={i * 70} className="flex flex-col justify-between bg-white p-6 sm:p-8">
              <dd className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl xl:text-5xl">
                <span className="text-gradient-dark">
                  <Counter to={m.value} suffix={m.suffix} plain={m.plain} />
                </span>
              </dd>
              <dt className="mt-3">
                <span className="block font-display text-sm font-bold text-ink sm:text-base">{m.heading}</span>
                <span className="mt-1 block text-xs leading-relaxed text-mute sm:text-sm">{m.note}</span>
              </dt>
            </Reveal>
          ))}
        </dl>
        <p className="mt-5 text-center text-sm font-medium text-mute">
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
        <div className="mt-16 space-y-16 lg:space-y-24">
          {products.map((p, i) => {
            const reverse = i % 2 === 1;
            return (
              <div key={p.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(reverse ? "lg:order-2" : "lg:order-1")}>
                  <ProductMockup slug={p.slug} />
                </Reveal>
                <Reveal delay={100} className={cn(reverse ? "lg:order-1" : "lg:order-2")}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid h-14 w-28 shrink-0 place-items-center rounded-2xl bg-white px-3 shadow-card ring-1 ring-line">
                      <Pic name={p.logo} alt={`${p.name} logo`} width={112} height={40} className="max-h-9 w-auto max-w-full object-contain" />
                    </span>
                    <Eyebrow>{p.category}</Eyebrow>
                  </div>
                  <h3 className="mt-5 text-3xl leading-[1.15] font-extrabold text-ink sm:text-4xl">{p.name}</h3>
                  <p className="mt-2 font-display text-lg font-semibold text-brand-700">{p.tagline}</p>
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
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function Why() {
  const glassCard = "relative overflow-hidden rounded-2xl border border-navy-700 bg-navy-800/85 p-7 backdrop-blur-md transition-colors hover:border-brand-500/40 hover:bg-navy-800";
  return (
    <Section tone="navy" id="why" className="overflow-hidden">
      <div className="bg-hero-glow pointer-events-none absolute inset-0" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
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
            <div className={cn(glassCard, "h-full")}>
              <Globe2 className="size-8 text-brand-400" aria-hidden />
              <h3 className="mt-5 text-2xl font-bold text-white">Serving millions of users, globally</h3>
              <p className="mt-3 max-w-md text-slate-300">
                A strong presence in the Education, Law and Government verticals – our software is used by millions of users
                spread across the globe.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Education", "Law", "Government"].map((t) => (
                  <span key={t} className="rounded-full border border-navy-700 bg-navy-900/80 px-3 py-1 text-xs font-semibold text-slate-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-3">
            <div className="relative h-full overflow-hidden rounded-2xl bg-brand-gradient p-7 text-white shadow-[0_20px_50px_-15px_rgba(255,59,78,0.5)]">
              <Server className="size-8 text-white/95" aria-hidden />
              <div className="mt-5 flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold tabular-nums">99.97%</span>
                <span className="pb-1.5 text-sm font-semibold text-white/90">cloud availability</span>
              </div>
              <p className="mt-3 text-white/95">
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
              <div className={cn(glassCard, "h-full")}>
                <c.i className="size-7 text-brand-400" aria-hidden />
                <h3 className="mt-4 text-xl font-bold text-white">{c.t}</h3>
                <p className="mt-2 text-[15px] text-slate-300">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-300">
            <Clock className="size-4 text-brand-400" aria-hidden /> Founded in 2008 · Ujjain (MP), India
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
            <Reveal key={ind.title} delay={i * 70} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/60 hover:shadow-[0_0_0_1px_rgba(255,59,78,0.22),0_20px_44px_-16px_rgba(255,59,78,0.25)]">
                <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200/80 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent group-hover:shadow-[0_8px_20px_-4px_rgba(255,59,78,0.45)]">
                  <ind.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{ind.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mute">{ind.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {ind.examples.map((e) => (
                    <li key={e.to}>
                      <Link to={e.to} className="group/l flex items-center justify-between text-sm font-semibold text-ink transition-colors hover:text-brand-700">
                        {e.label}
                        <ArrowUpRight className="size-4 shrink-0 text-mute transition-transform group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5 group-hover/l:text-brand-700" aria-hidden />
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
      <div
        className="marquee relative mt-12 overflow-hidden py-4"
        aria-label="Client logos"
        style={{
          maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="animate-marquee flex w-max gap-6 pr-6">
          {row.map((c, i) => (
            <div
              key={i}
              aria-hidden={i >= clients.length}
              className="group grid h-28 w-44 shrink-0 place-items-center rounded-2xl border border-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lift sm:h-32 sm:w-52"
            >
              <Pic
                name={c.img}
                alt={i < clients.length ? c.alt : ""}
                width={160}
                height={80}
                className="max-h-full max-w-full object-contain opacity-75 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
      <Container className="mt-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} i={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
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
          <div className="rounded-[24px] bg-brand-gradient p-[1.5px] shadow-[0_24px_56px_-20px_rgba(255,59,78,0.35)]">
            <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[22.5px] bg-navy-900 p-8 text-white sm:p-14 lg:grid-cols-[1.1fr_1fr]">
              <div className="bg-hero-glow absolute inset-0 -z-10" />
              <div className="bg-grid absolute inset-0 -z-10 opacity-50" />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Pic name="tollsudhar-logo" alt="Toll Sudhar logo" width={64} height={64} className="size-16 rounded-full bg-white p-1 ring-2 ring-brand-500/40" />
                  <Eyebrow dark>Our Social Initiative</Eyebrow>
                </div>
                <h2 className="mt-6 text-3xl leading-tight font-extrabold sm:text-4xl">Toll Sudhar – empowering citizens</h2>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-slate-200">
                  We are working on an application to empower citizens to monitor the extra charges deducted on tolls.
                </p>
                <div className="mt-8">
                  <Button to="/toll-sudhar" variant="primary">
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="relative">
                <Pic name="toll-shot" alt="Newspaper coverage of extra toll charges on Indore–Ujjain highway" width={600} height={400} className="w-full rounded-xl shadow-2xl ring-1 ring-white/20" />
              </div>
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
