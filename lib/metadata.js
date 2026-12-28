import { site } from '@/content/site'
import { seo } from '@/content/seo'

export function buildMetadata() {
  return {
    metadataBase: new URL(site.url),
    title: {
      default: seo.title,
      template: seo.titleTemplate,
    },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: site.name }],
    creator: site.name,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      url: site.url,
      siteName: seo.siteName,
      title: seo.title,
      description: seo.description,
      locale: seo.locale,
      images: [seo.ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export const viewportConfig = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffecde' },
    { media: '(prefers-color-scheme: dark)', color: '#030712' },
  ],
}
