import { useId, type SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { name: string };

/**
 * Real official full-color brand icons for MR Softwares' active social profiles.
 */
export const FOOTER_SOCIAL_NAMES = ["Facebook", "Instagram", "LinkedIn", "YouTube", "WhatsApp"] as const;

export function SocialIcon({ name, className = "size-5", ...rest }: Props) {
  const uid = useId().replace(/:/g, "");
  const igGradId = `ig-grad-${uid}`;

  switch (name) {
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            fill="#FFFFFF"
            d="M15.12 15.32l.49-3.17h-3.04v-2.06c0-.87.42-1.71 1.79-1.71h1.38V5.68s-1.25-.21-2.45-.21c-2.5 0-4.14 1.52-4.14 4.27v2.41H6.36v3.17h2.79v7.67a11.06 11.06 0 0 0 3.42 0v-7.67h2.55z"
          />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <defs>
            <radialGradient id={igGradId} cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#FDF497" />
              <stop offset="5%" stopColor="#FDF497" />
              <stop offset="45%" stopColor="#FD5949" />
              <stop offset="60%" stopColor="#D6249F" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${igGradId})`} />
          <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#0A66C2" />
          <path
            fill="#FFFFFF"
            d="M8.1 18.2H5.6V10h2.5v8.2ZM6.85 8.95a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM18.6 18.2h-2.5v-4.3c0-1.03-.02-2.35-1.43-2.35-1.44 0-1.66 1.12-1.66 2.28v4.37h-2.5V10h2.4v1.12h.03c.33-.63 1.15-1.3 2.37-1.3 2.54 0 3.01 1.67 3.01 3.84v4.54h.28z"
          />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#FF0000"
            d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"
          />
          <path fill="#FFFFFF" d="M9.75 15.02V8.98L15.25 12l-5.5 3.02z" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#25D366"
            d="M12.04 1.5C6.24 1.5 1.54 6.2 1.54 12c0 1.92.51 3.8 1.49 5.45L1.45 22.5l5.2-1.36A10.44 10.44 0 0 0 12.04 22.5c5.8 0 10.5-4.7 10.5-10.5S17.84 1.5 12.04 1.5z"
          />
          <path
            fill="#FFFFFF"
            d="M17.27 14.97c-.28-.14-1.66-.82-1.92-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.9 1.1-.16.19-.33.21-.61.07-.28-.14-1.19-.44-2.27-1.4-.84-.75-1.41-1.67-1.57-1.95-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.53-.87-2.1-.23-.55-.47-.48-.64-.49h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1.01 2.72 1.15 2.91c.14.19 1.98 3.03 4.8 4.25.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.66-.68 1.89-1.33.23-.65.23-1.22.16-1.33-.07-.12-.26-.19-.54-.33z"
          />
        </svg>
      );
    default:
      return null;
  }
}
