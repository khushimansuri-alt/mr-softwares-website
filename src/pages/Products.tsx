import { Check, ExternalLink } from "lucide-react";
import { usePageMeta, Link } from "@/lib/router";
import { products, services } from "@/data/content";
import { Button, Container, Eyebrow, PageHero, Pic, Reveal, Section, SectionHeading } from "@/components/ui";
import { CTABand, ProductCard } from "@/components/blocks";
import { ProductMockup } from "@/components/Mockups";
import NotFound from "@/pages/NotFound";

export function Products() {
  usePageMeta(
    "Products | eSchool, SCS, Shramdoot, WaaHapp – MR Softwares",
    "eSchool school management software, SCS court causelist app, Shramdoot HRMS and WaaHapp WhatsApp marketing platform – products by MR Softwares.",
  );
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        crumbs={[{ label: "Products" }]}
        title={
          <>
            Products built for <span className="text-gradient">real-world operations.</span>
          </>
        }
        desc="We are a well-established web development firm that has branches in many industries. Have a look at our other products and solutions."
      >
        <Button to="/contact" size="lg">
          Request a demo
        </Button>
      </PageHero>
      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {products.map((p, i) => (
              <ProductCard key={p.slug} p={p} i={i} />
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug);
  usePageMeta(p ? `${p.name} – ${p.category} | MR Softwares` : "Product not found | MR Softwares", p?.description);
  if (!p) return <NotFound />;
  const others = products.filter((x) => x.slug !== p.slug);
  const relatedServices = services.filter((s) => s.related.includes(p.slug));
  return (
    <>
      <PageHero
        eyebrow={p.category}
        crumbs={[{ label: "Products", to: "/products" }, { label: p.name }]}
        title={p.name}
        desc={p.tagline}
      >
        <Button href={p.url} size="lg" external>
          Visit {p.urlLabel}
        </Button>
        <Button to="/contact" variant="secondary" size="lg" arrow={false}>
          Request a demo
        </Button>
      </PageHero>

      <Section>
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <ProductMockup slug={p.slug} />
            <p className="mt-3 text-center text-xs text-mute">Illustrative interface preview</p>
          </Reveal>
          <Reveal delay={100}>
            <span className="grid h-16 w-fit min-w-24 place-items-center rounded-2xl bg-white px-4 shadow-card ring-1 ring-line">
              <Pic name={p.logo} alt={`${p.name} logo`} className="max-h-11 w-auto max-w-[160px] object-contain" />
            </span>
            <h2 className="mt-6 text-3xl font-extrabold text-ink sm:text-4xl">About {p.name}</h2>
            <p className="mt-4 text-lg leading-relaxed text-mute">{p.description}</p>
            {p.platforms && (
              <p className="mt-4 text-sm font-semibold text-ink">
                Platforms: <span className="font-medium text-mute">{p.platforms}</span>
              </p>
            )}
            <ul className="mt-7 space-y-3.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-[16px] text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={p.url} external>
                Visit product website
              </Button>
              <Button to="/contact" variant="ghost">
                Talk to us
              </Button>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-mute">
              <ExternalLink className="size-3.5" aria-hidden /> Opens {p.urlLabel} in a new tab
            </p>
          </Reveal>
        </Container>
      </Section>

      {relatedServices.length > 0 && (
        <Section tone="mist" className="py-16">
          <Container>
            <Eyebrow>Related services</Eyebrow>
            <div className="mt-5 flex flex-wrap gap-3">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:text-brand-700 hover:ring-brand-500/60"
                >
                  <s.icon className="size-4 text-brand-500" aria-hidden /> {s.title}
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section>
        <Container>
          <SectionHeading eyebrow="More products" title={<>Explore the rest of our product suite</>} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {others.map((o, i) => (
              <ProductCard key={o.slug} p={o} i={i} />
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
