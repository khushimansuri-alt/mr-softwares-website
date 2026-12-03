import { Quote } from "lucide-react";
import { usePageMeta } from "@/lib/router";
import { projects, testimonials } from "@/data/content";
import { Container, PageHero, Reveal, Section, SectionHeading, Button } from "@/components/ui";
import { CTABand, ProjectCard } from "@/components/blocks";

export default function CaseStudies() {
  usePageMeta(
    "Case Studies | MR Softwares",
    "Business problems we have resolved – Treehouse Education, Fluid.live, staff & attendance management and more.",
  );
  const featured = ["treehouse-education-accessories", "fluidonomics", "staff-attendance-and-hr-management", "nitiraj-engineers"];
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        crumbs={[{ label: "Case Studies" }]}
        title={
          <>
            Problems solved, <span className="text-gradient">products improved.</span>
          </>
        }
        desc="Over our journey we have resolved some business problems that not only reformed our products but were a definitive study that inspired us to innovate better and more often."
      >
        <Button to="/our-portfolio" size="lg">
          Full Portfolio
        </Button>
      </PageHero>

      <Section>
        <Container>
          <SectionHeading eyebrow="Highlights" title={<>Some of our proud projects</>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => {
              const p = projects.find((x) => x.slug === s)!;
              return <ProjectCard key={s} p={p} i={i} />;
            })}
          </div>
        </Container>
      </Section>

      <Section tone="mist">
        <Container>
          <SectionHeading eyebrow="Testimonials" title={<>What our clients say</>} />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} className="h-full">
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card">
                  <Quote className="size-8 text-brand-200" aria-hidden />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-mute">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <span className="block font-display font-bold text-ink">{t.name}</span>
                    <span className="block text-xs text-mute">{t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
