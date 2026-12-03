import { usePageMeta } from "@/lib/router";
import { Button, PageHero } from "@/components/ui";

export default function NotFound() {
  usePageMeta("Page not found | MR Softwares");
  return (
    <PageHero
      eyebrow="404"
      title={
        <>
          This page <span className="text-gradient">wandered off.</span>
        </>
      }
      desc="The page you are looking for doesn't exist or has moved. Let's get you back on track."
    >
      <Button to="/" size="lg">
        Back to Home
      </Button>
      <Button to="/contact" variant="secondary" size="lg">
        Contact Us
      </Button>
    </PageHero>
  );
}
