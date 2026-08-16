import { Metadata } from 'next';
import { agencyConfig } from '../cms/agency';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vanguardcollective.agency';

export function constructMetadata({
  title,
  description = 'A creative production and digital-growth agency that transforms ideas into powerful visual content, memorable brand experiences, and measurable growth.',
  image = '/og-image.jpg',
  noIndex = false,
  canonicalUrl
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  canonicalUrl?: string;
} = {}): Metadata {
  const fullTitle = title 
    ? `${title} — ${agencyConfig.name}`
    : `${agencyConfig.name} — Creative Production & Digital Growth Agency`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: canonicalUrl || siteUrl
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl || siteUrl,
      siteName: agencyConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${agencyConfig.name} Visual Showcase`
        }
      ],
      locale: 'en_US',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
      creator: '@vanguardagency'
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },
    icons: {
      icon: '/favicon.ico'
    }
  };
}
