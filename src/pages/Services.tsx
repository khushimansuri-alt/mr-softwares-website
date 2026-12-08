import { Check } from "lucide-react";
import { usePageMeta, Link } from "@/lib/router";
import { services, projects, products, aboutFaq } from "@/data/content";
import { Button, Container, PageHero, Reveal, Section, SectionHeading, ArrowLink } from "@/components/ui";
import { CTABand, ProjectCard, ServiceCard } from "@/components/blocks";
import NotFound from "@/pages/NotFound";

export function Services() {
  usePageMeta(
    "Services | Cloud, Web, App, IoT, ERP & CRM Development – MR Softwares",
    "Cloud Development, Managed IT Solutions, Custom Software, Web, E-commerce, Mobile App, IoT, Domain Management and ERP & CRM Solutions from MR Softwares.",
  );
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        crumbs={[{ label: "Services" }]}
        title={
          <>
            We help you grow your business <span className="text-gradient">at your pace.</span>
          </>
        }
        desc="Every business is unique – we have a package that suits you. Explore everything we build, manage and deploy."
      >
        <Button to="/contact" size="lg">
          Let's Talk
        </Button>
      </PageHero>
      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} i={i} />
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug);
  usePageMeta(
    s ? `${s.title} | MR Softwares` : "Service not found | MR Softwares",
    s ? s.short : undefined,
  );
  if (!s) return <NotFound />;
  const relProjects = projects.filter((p) => s.related.includes(p.slug));
  const relProducts = products.filter((p) => s.related.includes(p.slug));
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);
  return (
    <>
      <PageHero
        eyebrow="Service"
        crumbs={[{ label: "Services", to: "/services" }, { label: s.title }]}
        title={s.title}
        desc={s.short}
      >
        <Button to="/contact" size="lg">
          Discuss Your Project
        </Button>
        <Button to="/services" variant="secondary" size="lg" arrow={false}>
          All services
        </Button>
      </PageHero>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <span className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200/80">
              <s.icon className="size-6" aria-hidden />
            </span>
            <h2 className="mt-6 text-3xl font-extrabold text-ink sm:text-4xl">Overview</h2>
            <p className="mt-5 text-lg leading-relaxed text-mute">{s.long}</p>
            <div className="mt-8">
              <Button to="/contact">Get in touch</Button>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-3xl border border-line bg-mist p-8">
              <h3 className="font-display text-lg font-bold text-ink">What's included</h3>
              <ul className="mt-5 space-y-4">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] text-ink">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
                      <Check className="size-3" aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {(relProjects.length > 0 || relProducts.length > 0 || s.related.includes("toll-sudhar")) && (
        <Section tone="mist">
          <Container>
            <SectionHeading eyebrow="Related work" title={<>See it in action</>} />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relProjects.map((p, i) => (
                <ProjectCard key={p.slug} p={p} i={i} />
              ))}
              {relProducts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 80}>
                  <Link
                    to={`/products/${p.slug}`}
                    className="block h-full rounded-3xl border border-line bg-white p-7 shadow-card transition-all hover:-translate-y-1.5 hover:shadow-lift"
                  >
                    <div className="text-xs font-semibold tracking-wide text-brand-700 uppercase">Product</div>
                    <h3 className="mt-2 text-2xl font-extrabold text-ink">{p.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-mute">{p.category}</p>
                    <p className="mt-3 line-clamp-3 text-[15px] text-mute">{p.description}</p>
                    <span className="mt-5 inline-block text-sm font-semibold text-brand-700">Learn more →</span>
                  </Link>
                </Reveal>
              ))}
              {s.related.includes("toll-sudhar") && (
                <Reveal>
                  <Link
                    to="/toll-sudhar"
                    className="block h-full rounded-3xl border border-line bg-white p-7 shadow-card transition-all hover:-translate-y-1.5 hover:shadow-lift"
                  >
                    <div className="text-xs font-semibold tracking-wide text-brand-700 uppercase">Social initiative</div>
                    <h3 className="mt-2 text-2xl font-extrabold text-ink">Toll Sudhar</h3>
                    <p className="mt-3 text-[15px] text-mute">
                      An application to empower citizens to monitor the extra charges deducted on tolls.
                    </p>
                    <span className="mt-5 inline-block text-sm font-semibold text-brand-700">Learn more →</span>
                  </Link>
                </Reveal>
              )}
            </div>
          </Container>
        </Section>
      )}

      <Section>
        <Container>
          <SectionHeading eyebrow="How we work" title={<>Questions, answered</>} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {aboutFaq.map((f, i) => (
              <Reveal key={f.q} delay={(i % 2) * 80}>
                <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-card">
                  <h3 className="text-lg font-bold text-ink">{f.q}</h3>
                  <p className="mt-2 text-mute">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="mist" className="py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-extrabold text-ink">More services</h2>
            <ArrowLink to="/services">View all</ArrowLink>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/services/${o.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-card transition-all hover:-translate-y-1 hover:border-brand-200"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200/80 transition-colors group-hover:bg-brand-gradient group-hover:text-white group-hover:ring-transparent">
                  <o.icon className="size-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-ink">{o.title}</span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
