import { site } from '@/content/site'
import { seo } from '@/content/seo'

export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    worksFor: {
      '@type': 'Organization',
      name: site.company,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: site.university,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location,
      addressCountry: site.country,
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: seo.knowsAbout,
  }
}
