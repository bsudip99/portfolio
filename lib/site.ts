import { profile } from "./data";

/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL to your production domain
 * (e.g. https://sudipbhandari.dev). On Vercel the production URL is picked up automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NODE_ENV === "production"
      ? "https://www.bhandari-sudip.com.np"
      : "http://localhost:3000")
).replace(/\/$/, "");

export const siteTitle = `${profile.name} — ${profile.role}, ${profile.focus}`;

export function jsonLd() {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.seoDescription,
        url: siteUrl,
        email: `mailto:${profile.email}`,
        image: `${siteUrl}/opengraph-image`,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.locality,
          addressRegion: "Bagmati",
          addressCountry: "NP",
        },
        worksFor: { "@type": "Organization", name: "Metalogic" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "The British College, Kathmandu" },
        knowsAbout: [
          "Backend engineering",
          "PHP",
          "Laravel",
          "Go",
          "Node.js",
          "PostgreSQL",
          "PostGIS",
          "Redis",
          "NATS JetStream",
          "Microservices",
          "AWS ECS Fargate",
          "Shopify Plus",
          "Event-driven architecture",
        ],
        sameAs: [profile.socials.github, profile.socials.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: profile.name,
        description: profile.seoDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: siteTitle,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: "2026-12-15",
      },
    ],
  };
}
