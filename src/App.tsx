import { usePath } from "@/lib/router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import { Services, ServiceDetail } from "@/pages/Services";
import { Products, ProductDetail } from "@/pages/Products";
import { Portfolio, ProjectDetail } from "@/pages/Portfolio";
import CaseStudies from "@/pages/CaseStudies";
import { Contact, Careers, Jobs } from "@/pages/Contact";
import TollSudhar from "@/pages/TollSudhar";
import { Privacy, Terms } from "@/pages/Legal";
import NotFound from "@/pages/NotFound";
import { projects } from "@/data/content";

// Original MR Softwares slugs are preserved (/about-us, /contact, /our-portfolio, /case-studies,
// /careers, /jobs, /toll-sudhar, /privacy-policy, /terms-conditions and the four project pages).
const rootProjects = new Map(projects.filter((p) => !p.path.startsWith("/projects/")).map((p) => [p.path, p.slug]));

function Route({ path }: { path: string }) {
  switch (path) {
    case "/":
      return <Home />;
    case "/about-us":
    case "/about":
      return <About />;
    case "/services":
      return <Services />;
    case "/products":
      return <Products />;
    case "/our-portfolio":
    case "/portfolio":
      return <Portfolio />;
    case "/case-studies":
      return <CaseStudies />;
    case "/contact":
    case "/contact-us":
      return <Contact />;
    case "/careers":
      return <Careers />;
    case "/jobs":
      return <Jobs />;
    case "/toll-sudhar":
      return <TollSudhar />;
    case "/privacy-policy":
      return <Privacy />;
    case "/terms-conditions":
      return <Terms />;
  }
  const seg = path.split("/").filter(Boolean);
  if (seg[0] === "services" && seg[1]) return <ServiceDetail slug={seg[1]} />;
  if (seg[0] === "products" && seg[1]) return <ProductDetail slug={seg[1]} />;
  if (seg[0] === "projects" && seg[1]) return <ProjectDetail slug={seg[1]} />;
  const rp = rootProjects.get(path);
  if (rp) return <ProjectDetail slug={rp} />;
  return <NotFound />;
}

export default function App() {
  const path = usePath();
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Route path={path} key={path} />
      </main>
      <Footer />
    </>
  );
}
