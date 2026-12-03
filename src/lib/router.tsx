import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";

/**
 * Tiny hash router. Keeps the original MR Softwares slugs (e.g. /about-us, /contact,
 * /toll-sudhar) so that legacy URLs keep resolving – even when the site is served
 * as a single static file.
 */

function normalise(p: string) {
  let path = p.split("?")[0];
  path = path.replace(/\/index\.html$/, "").replace(/\/+$/, "");
  return path === "" ? "/" : path.startsWith("/") ? path : "/" + path;
}

function currentPath() {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("/")) return normalise(hash);
  return "/";
}

// Legacy deep-link support: /about-us/ -> /#/about-us (acts like a client-side redirect for old URLs).
const LEGACY = new Set([
  "/about-us",
  "/contact",
  "/our-portfolio",
  "/case-studies",
  "/careers",
  "/jobs",
  "/toll-sudhar",
  "/privacy-policy",
  "/terms-conditions",
  "/treehouse-education-accessories",
  "/nitiraj-engineers",
  "/fluidonomics",
  "/staff-attendance-and-hr-management",
]);
if (typeof window !== "undefined" && !window.location.hash && /^https?:$/.test(window.location.protocol)) {
  try {
    const legacy = normalise(window.location.pathname);
    if (LEGACY.has(legacy)) window.history.replaceState(null, "", "/#" + legacy);
  } catch {
    /* ignore */
  }
}

export function usePath() {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onChange = () => {
      setPath(currentPath());
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return path;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    // Same-route click: still scroll to top
    if (!e.defaultPrevented && currentPath() === normalise(to)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  return (
    <a href={"#" + to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("name", "description");
        document.head.appendChild(m);
      }
      m.setAttribute("content", description);
      document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
      document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}
