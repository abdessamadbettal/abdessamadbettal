import { site } from "@/lib/site";
import { stackGroups } from "@/lib/content";

/**
 * Structured data for the profile. A single `@graph` keeps Person, WebSite and
 * ProfilePage cross-referenced by @id, which is what lets a crawler treat them
 * as one entity rather than three unrelated blobs.
 */
export function JsonLd() {
  const personId = `${site.url}/#person`;
  const websiteId = `${site.url}/#website`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: site.url,
        image: `${site.url}/profile.jpg`,
        jobTitle: site.jobTitle,
        description: site.description,
        email: `mailto:${site.email}`,
        telephone: site.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressCountry: site.location.countryCode,
        },
        nationality: { "@type": "Country", name: site.location.country },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "YouCode — Université Mohammed VI Polytechnique",
          url: "https://youcode.ma",
        },
        knowsLanguage: ["ar", "en", "fr"],
        // Spoken languages are declared as `knowsLanguage`, not `knowsAbout`.
        knowsAbout: stackGroups
          .filter((group) => group.id !== "spoken")
          .flatMap((group) => group.items),
        sameAs: [site.socials.github, site.socials.linkedin],
        worksFor: {
          "@type": "Organization",
          name: "Independent / Freelance",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: `${site.name} — ${site.shortTitle}`,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profilepage`,
        url: site.url,
        name: `${site.name} — ${site.jobTitle}`,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Server-rendered from a literal object; no user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
