import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';
import { ServiceDetail, Project } from '@/lib/cms/types';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { WorkCard } from '../portfolio/WorkCard';
import { CTASection } from '../sections/CTASection';
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/lib/seo/jsonld';

interface ServiceDetailViewProps {
  service: ServiceDetail;
  relatedProjects: Project[];
}

export function ServiceDetailView({ service, relatedProjects }: ServiceDetailViewProps) {
  return (
    <>
      <ServiceJsonLd service={service} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://vanguardcollective.agency' },
          { name: 'Services', url: 'https://vanguardcollective.agency/services' },
          { name: service.shortTitle, url: `https://vanguardcollective.agency/services/${service.slug}` }
        ]}
      />

      {/* Service Hero */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + var(--space-16))',
          paddingBottom: 'var(--space-16)',
          backgroundColor: 'var(--color-deep-forest)',
          color: 'var(--color-cream)',
          position: 'relative'
        }}
      >
        <Container>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-4)' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-wheat)' }}>
              {service.number}
            </span>
            <Badge variant="wheat">Specialized Discipline</Badge>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-display-lg)',
              fontWeight: 800,
              lineHeight: 1.05,
              marginBottom: 'var(--space-6)',
              maxWidth: '1100px'
            }}
          >
            {service.title}
          </h1>

          <p
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--color-text-inverse-muted)',
              maxWidth: '840px',
              lineHeight: 1.6
            }}
          >
            {service.description}
          </p>

          <div style={{ display: 'flex', gap: '16px', marginTop: 'var(--space-8)', flexWrap: 'wrap' }}>
            <Button href="/contact" variant="wheat" size="lg" showArrow>
              Commission {service.shortTitle}
            </Button>
            <Button href="/work" variant="outline" size="lg">
              Explore Related Work
            </Button>
          </div>

          <div
            style={{
              marginTop: 'var(--space-16)',
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: 'var(--radius-2xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-dark)'
            }}
          >
            <Image
              src={service.heroMedia.src}
              alt={service.heroMedia.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1400px"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </Container>
      </section>

      {/* Capabilities Breakdown Grid */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-cream)',
          borderBottom: '1px solid var(--color-border)'
        }}
      >
        <Container>
          <div style={{ maxWidth: '800px', marginBottom: 'var(--space-12)' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-forest)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Specific Deliverables
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', marginTop: '8px' }}>
              Full-Spectrum Capabilities
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-6)'
            }}
          >
            {service.capabilities.map((cap, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-surface-light)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-8)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-3)'
                }}
              >
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800 }}>
                  {cap.title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                  {cap.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', paddingTop: '12px' }}>
                  {cap.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        backgroundColor: 'rgba(18, 48, 31, 0.08)',
                        color: 'var(--color-deep-forest)',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-pill)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Workflow Steps */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-deep-forest)',
          color: 'var(--color-cream)'
        }}
      >
        <Container>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto var(--space-16)' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-wheat)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Execution Protocol
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', marginTop: '8px' }}>
              How We Execute {service.shortTitle}
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-6)'
            }}
          >
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                style={{
                  backgroundColor: 'rgba(248, 238, 219, 0.04)',
                  border: '1px solid rgba(248, 238, 219, 0.12)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-6)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-wheat)' }}>
                  {step.step}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-inverse-muted)', lineHeight: 1.5 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Key Outcomes & Measured Value */}
      <section style={{ padding: 'var(--space-24) 0', backgroundColor: 'var(--color-cream)' }}>
        <Container>
          <div style={{ maxWidth: '800px', marginBottom: 'var(--space-8)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
              Standard Outcomes You Can Expect
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--space-6)'
            }}
          >
            {service.keyOutcomes.map((outcome, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-surface-light)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-8)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <CheckCircle2 size={24} color="var(--color-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.5 }}>{outcome}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section style={{ padding: 'var(--space-24) 0', backgroundColor: 'var(--color-cream)', borderTop: '1px solid var(--color-border)' }}>
          <Container>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-12)' }}>
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-forest)', textTransform: 'uppercase' }}>
                  Proof in Action
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', marginTop: '4px' }}>
                  Related {service.shortTitle} Case Studies
                </h2>
              </div>
              <Button href="/work" variant="outline" size="sm" showArrow>
                View Full Archive
              </Button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
              {relatedProjects.map((p) => (
                <WorkCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* FAQ Accordion Section */}
      <section style={{ padding: 'var(--space-24) 0', backgroundColor: 'var(--color-surface-light)', borderTop: '1px solid var(--color-border)' }}>
        <Container size="narrow">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-forest)', textTransform: 'uppercase' }}>
              Common Inquiries
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', marginTop: '8px' }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {service.faq.map((item, idx) => (
              <details
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-6)',
                  cursor: 'pointer'
                }}
              >
                <summary style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{item.question}</span>
                  <ChevronRight size={18} />
                </summary>
                <p style={{ marginTop: 'var(--space-4)', fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
