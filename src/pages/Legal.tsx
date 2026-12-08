import { useState } from "react";
import { usePageMeta } from "@/lib/router";
import { privacy, terms } from "@/data/legal";
import { Container, PageHero, Section } from "@/components/ui";
import { cn } from "@/utils/cn";

export function Privacy() {
  usePageMeta("Privacy Policy | MR Softwares", "How MR Softwares collects, uses and protects information in its apps.");
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ label: "Privacy Policy" }]} title="Privacy Policy" />
      <Section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <article className="prose-mr">
            {privacy.map((b, i) => (
              <div key={i}>
                {b.heading && <h3>{b.heading}</h3>}
                {b.paragraphs?.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {b.list && (
                  <ul>
                    {b.list.map((l, j) => (
                      <li key={j}>{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>
        </Container>
      </Section>
    </>
  );
}

export function Terms() {
  usePageMeta("Terms & Conditions | MR Softwares", "Terms of use, exit clause and payment gateway terms for MR Softwares services.");
  const [tab, setTab] = useState(0);
  const t = terms[tab];
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ label: "Terms & Conditions" }]} title="Terms & Conditions" />
      <Section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div role="tablist" aria-label="Terms sections" className="flex flex-wrap gap-2">
            {terms.map((x, i) => (
              <button
                key={x.tab}
                role="tab"
                id={`tab-${i}`}
                aria-selected={tab === i}
                aria-controls="terms-panel"
                onClick={() => setTab(i)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                  tab === i ? "bg-navy-900 text-white" : "bg-white text-mute ring-1 ring-line hover:text-brand-700",
                )}
              >
                {x.tab}
              </button>
            ))}
          </div>
          <div id="terms-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="prose-mr mt-8">
            {t.intro && <h3>{t.intro}</h3>}
            <ul>
              {t.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
}
