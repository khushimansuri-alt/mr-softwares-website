import { usePageMeta } from "@/lib/router";
import { projects, testimonials } from "@/data/content";
import { Container, PageHero, Section, SectionHeading, Button } from "@/components/ui";
import { CTABand, ProjectCard, TestimonialCard } from "@/components/blocks";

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
              <TestimonialCard key={t.name} t={t} i={i} />
            ))}
          </div>
        </Container>
      </Section>
      <CTABand />
    </>
  );
}
