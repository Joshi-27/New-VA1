import React from 'react';
import { agencyConfig } from '../cms/agency';
import { ServiceDetail, Project } from '../cms/types';

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: agencyConfig.name,
    url: 'https://vanguardcollective.agency',
    logo: 'https://vanguardcollective.agency/logo.png',
    description: agencyConfig.tagline,
    email: agencyConfig.email,
    telephone: agencyConfig.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: agencyConfig.address.studio,
      addressLocality: agencyConfig.address.city,
      addressRegion: agencyConfig.address.state,
      postalCode: agencyConfig.address.zip,
      addressCountry: agencyConfig.address.country
    },
    sameAs: [
      agencyConfig.socials.instagram,
      agencyConfig.socials.youtube,
      agencyConfig.socials.linkedin,
      agencyConfig.socials.twitter
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceJsonLd({ service }: { service: ServiceDetail }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: agencyConfig.name,
      url: 'https://vanguardcollective.agency'
    },
    description: service.summary,
    offers: {
      '@type': 'Offer',
      price: 'Contact for custom quote',
      priceCurrency: 'USD'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Capabilities`,
      itemListElement: service.capabilities.map((c, i) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: c.title,
          description: c.description
        },
        position: i + 1
      }))
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function CreativeWorkJsonLd({ project }: { project: Project }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.tagline,
    description: project.description,
    creator: {
      '@type': 'Organization',
      name: agencyConfig.name
    },
    datePublished: `${project.year}-01-01`,
    image: project.heroMedia.src,
    genre: project.category
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
