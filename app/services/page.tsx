import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CTASection } from '@/components/sections/CTASection';
import { servicesData } from '@/lib/cms/services';
import { constructMetadata } from '@/lib/seo/metadata';
import { BreadcrumbJsonLd } from '@/lib/seo/jsonld';

export const metadata: Metadata = constructMetadata({
  title: 'Capabilities & Services',
  description: 'Explore our six unified creative production and digital growth disciplines: Video Editing, Commercial Retouching, Wedding Grading, Content Creation, SEO, and Performance Marketing.'
});

export default function ServicesOverviewPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://vanguardcollective.agency' },
          { name: 'Services', url: 'https://vanguardcollective.agency/services' }
        ]}
      />

      {/* Services Hero */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + var(--space-16))',
          paddingBottom: 'var(--space-16)',
          backgroundColor: 'var(--color-deep-forest)',
          color: 'var(--color-cream)'
        }}
      >
        <Container>
          <div style={{ maxWidth: '980px' }}>
            <Badge variant="wheat">Capabilities Directory</Badge>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-display-lg)',
                fontWeight: 800,
                lineHeight: 1.05,
                marginTop: 'var(--space-4)',
                marginBottom: 'var(--space-6)'
              }}
            >
              Craft Meets Engineering.
            </h1>
            <p
              style={{
                fontSize: 'var(--text-body-lg)',
                color: 'var(--color-text-inverse-muted)',
                lineHeight: 1.6
              }}
            >
              Six dedicated studio practices operating in unison. Whether commissioning a singular high-precision post-production engagement or an integrated omnichannel creative growth engine.
            </p>
          </div>
        </Container>
      </section>

      {/* Deep Dive Cards for All 6 Services */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-cream)'
        }}
      >
        <Container>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
            {servicesData.map((service) => (
              <div
                key={service.slug}
                id={service.slug}
                style={{
                  backgroundColor: 'var(--color-surface-light)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-2xl)',
                  overflow: 'hidden',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                <div style={{ padding: 'var(--space-12)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-forest)' }}>
                        {service.number}
                      </span>
                      <Badge variant="forest">{service.shortTitle}</Badge>
                    </div>

                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', marginBottom: '16px' }}>
                      {service.title}
                    </h2>

                    <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
                      {service.summary}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '32px' }}>
                      {service.capabilities.slice(0, 4).map((cap, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                          <CheckCircle2 size={16} color="var(--color-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{cap.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <Button href={`/services/${service.slug}`} variant="primary" size="md" showArrow>
                      Service Blueprint &amp; Scope
                    </Button>
                    <Link
                      href="/contact"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        textDecoration: 'underline'
                      }}
                    >
                      Book Retainer
                    </Link>
                  </div>
                </div>

                <div style={{ position: 'relative', minHeight: '360px' }}>
                  <Image
                    src={service.heroMedia.src}
                    alt={service.heroMedia.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
