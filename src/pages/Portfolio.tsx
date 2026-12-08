import { useState } from "react";
import { ExternalLink, Quote } from "lucide-react";
import { usePageMeta, Link } from "@/lib/router";
import { projects, caseStudies, fluidAreas, testimonials, type Project } from "@/data/content";
import { ArrowLink, Button, Container, PageHero, Pic, Reveal, Section, SectionHeading } from "@/components/ui";
import { CTABand, ProjectCard } from "@/components/blocks";
import NotFound from "@/pages/NotFound";
import { cn } from "@/utils/cn";

const filters = ["All", "Education", "Business & Enterprises", "IoT & HR"] as const;

export function Portfolio() {
  usePageMeta(
    "Our Portfolio | Projects by MR Softwares",
    "Treehouse Education, Nitiraj Engineers, Fluidonomics, Global Champs, KCA, Alpine Institute of Technology, UIPS, Muskan International School and more.",
  );
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = f === "All" ? projects : projects.filter((p) => p.category === f);
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        crumbs={[{ label: "Portfolio" }]}
        title={
          <>
            Recent projects & <span className="text-gradient">showcase.</span>
          </>
        }
        desc="Websites, ERPs and IoT solutions delivered for schools, colleges and enterprises. We have worked on over 200+ websites that are being actively managed by us or hosted on our server with one-time development."
      >
        <Button to="/case-studies" size="lg">
          Read Case Studies
        </Button>
      </PageHero>
      <Section>
        <Container>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
            {filters.map((x) => (
              <button
                key={x}
                role="tab"
                aria-selected={f === x}
                onClick={() => setF(x)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                  f === x ? "bg-navy-900 text-white shadow-lg" : "bg-white text-mute ring-1 ring-line hover:text-brand-700 hover:ring-brand-500/50",
                )}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <ProjectCard key={p.slug + f} p={p} i={i} />
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}

export function ProjectDetail({ slug }: { slug: string }) {
  const p: Project | undefined = projects.find((x) => x.slug === slug);
  usePageMeta(p ? `${p.name} | MR Softwares Portfolio` : "Project not found | MR Softwares", p?.description);
  if (!p) return <NotFound />;
  const cs = caseStudies[p.slug];
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const testimonial = p.slug === "nitiraj-engineers" ? testimonials[1] : null;
  const contain = p.fit === "contain" || p.image === "nitiraj";

  return (
    <>
      <PageHero
        eyebrow={cs?.eyebrow ?? p.category}
        crumbs={[{ label: "Portfolio", to: "/our-portfolio" }, { label: p.name }]}
        title={cs?.headline ?? p.name}
        desc={cs ? undefined : p.description}
      >
        {p.external && (
          <Button href={p.external} size="lg" external>
            Visit site
          </Button>
        )}
        <Button to="/contact" variant="secondary" size="lg" arrow={false}>
          Start a similar project
        </Button>
      </PageHero>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            {cs?.intro && (
              <Reveal>
                <p className="text-lg leading-relaxed text-mute">{cs.intro}</p>
              </Reveal>
            )}
            {!cs && (
              <Reveal>
                <h2 className="text-2xl font-extrabold text-ink">About this project</h2>
                <p className="mt-4 text-lg leading-relaxed text-mute">{p.description}</p>
              </Reveal>
            )}
            {cs?.blocks.map((b, i) => (
              <Reveal key={b.title} delay={i * 60}>
                <h2 className="text-2xl font-extrabold text-ink">{b.title}</h2>
                {b.body && <p className="mt-4 text-[17px] leading-relaxed text-mute">{b.body}</p>}
                {b.items && (
                  <ul className="mt-5 space-y-3">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-[15px] text-ink shadow-card">
                        <span className="mt-1 size-2 shrink-0 rounded-full bg-brand-500" />
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}

            {cs?.links && (
              <Reveal>
                <h2 className="text-2xl font-extrabold text-ink">The Treehouse ecosystem</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {cs.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block h-full rounded-2xl border border-line bg-white p-4 shadow-card transition-all hover:-translate-y-1 hover:border-brand-200"
                      >
                        <div className="text-xs font-bold tracking-wide text-ink uppercase">{l.label}</div>
                        <div className="mt-2 flex items-center gap-1 text-sm font-semibold text-brand-700">
                          {l.note} <ExternalLink className="size-3.5" aria-hidden />
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {p.slug === "fluidonomics" && (
              <Reveal>
                <h2 className="text-2xl font-extrabold text-ink">Key development areas</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {fluidAreas.map((a) => (
                    <div key={a.title} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                      {a.img ? (
                        <Pic name={a.img} alt={`${a.title} logo`} className="size-12 object-contain" />
                      ) : (
                        <span className="grid size-12 place-items-center rounded-xl bg-brand-50 font-display text-xl font-extrabold text-brand-700">∑</span>
                      )}
                      <h3 className="mt-4 text-lg font-bold text-ink">{a.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-mute">{a.body}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {testimonial && (
              <Reveal>
                <figure className="rounded-2xl border border-navy-700 bg-navy-900 p-8 text-white">
                  <Quote className="size-8 text-brand-400" aria-hidden />
                  <blockquote className="mt-4 text-[17px] leading-relaxed text-slate-200">“{testimonial.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-display font-bold text-white">{testimonial.name}</span>
                    <span className="text-slate-300"> · {testimonial.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
                <div className={cn("grid place-items-center", contain ? "bg-mist p-8" : "")}>
                  <Pic
                    name={p.image}
                    alt={`${p.name} – project preview`}
                    className={cn(contain ? "max-h-72 w-auto object-contain" : "max-h-96 w-full object-cover")}
                    eager
                  />
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <div className="text-xs font-semibold tracking-wide text-mute uppercase">Category</div>
                    <div className="mt-1 font-semibold text-ink">{p.category}</div>
                  </div>
                  {cs?.tags && (
                    <div className="flex flex-wrap gap-2">
                      {cs.tags.map((t) => (
                        <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200/70">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {p.external && (
                    <Button href={p.external} className="w-full" external>
                      Visit {p.externalLabel}
                    </Button>
                  )}
                </div>
              </div>
              {cs?.gallery
                ?.filter((g) => g !== p.image)
                .map((g) => (
                  <Pic key={g} name={g} alt={`${p.name} – project visual`} className="mt-5 w-full rounded-3xl border border-line bg-white p-4 shadow-card" />
                ))}
            </Reveal>
          </aside>
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading align="left" eyebrow="More work" title={<>Other projects</>} />
            <ArrowLink to="/our-portfolio">View full portfolio</ArrowLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((o, i) => (
              <ProjectCard key={o.slug} p={o} i={i} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-mute">
            Looking for something similar? <Link to="/contact" className="font-semibold text-brand-700 hover:text-brand-500">Let's talk →</Link>
          </p>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
