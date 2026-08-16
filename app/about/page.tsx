import { Metadata } from 'next';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { CTASection } from '@/components/sections/CTASection';
import { agencyConfig, teamMembers, creativePrinciples, agencyStats } from '@/lib/cms/agency';
import { constructMetadata } from '@/lib/seo/metadata';
import { BreadcrumbJsonLd } from '@/lib/seo/jsonld';

export const metadata: Metadata = constructMetadata({
  title: 'Agency Manifesto & Studio Ethos',
  description: 'Learn about Vanguard Collective: our philosophy, post-production darkroom craft, creative principles, and leadership team.'
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://vanguardcollective.agency' },
          { name: 'About', url: 'https://vanguardcollective.agency/about' }
        ]}
      />

      {/* About Hero */}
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
            <Badge variant="wheat">Agency Manifesto</Badge>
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
              We Build The Work That Brands Remember.
            </h1>
            <p
              style={{
                fontSize: 'var(--text-body-lg)',
                color: 'var(--color-text-inverse-muted)',
                lineHeight: 1.6
              }}
            >
              Born from a refusal to accept generic templates and cookie-cutter agency retainers. We operate as a high-conviction creative laboratory and growth studio for founders, directors, and category leaders.
            </p>
          </div>
        </Container>
      </section>

      {/* Philosophy & Principles */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-cream)',
          borderBottom: '1px solid var(--color-border)'
        }}
      >
        <Container>
          <SectionHeading
            number="01"
            badge="Studio Philosophy"
            badgeVariant="forest"
            title="The Four Core Tenets"
            subtitle="The foundational rules governing every frame we cut, every pixel we grade, and every conversion funnel we architect."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-6)',
              marginTop: 'var(--space-12)'
            }}
          >
            {creativePrinciples.map((principle) => (
              <div
                key={principle.number}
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
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: 'var(--color-forest)'
                  }}
                >
                  {principle.number}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    lineHeight: 1.25
                  }}
                >
                  {principle.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership & Craft Team */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-surface-light)',
          borderBottom: '1px solid var(--color-border)'
        }}
      >
        <Container>
          <SectionHeading
            number="02"
            badge="Leadership & Craft"
            badgeVariant="forest"
            title="Minds Behind The Craft"
            subtitle="A multidisciplinary collective of cinema colorists, master retouchers, growth engineers, and audio artists."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-8)',
              marginTop: 'var(--space-12)'
            }}
          >
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1' }}>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800 }}>
                    {member.name}
                  </h3>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-forest)', textTransform: 'uppercase' }}>
                    {member.role}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-cherry)', fontWeight: 600 }}>
                    Specialty: {member.specialty}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginTop: '8px' }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Global Footprint & Hubs */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-deep-forest)',
          color: 'var(--color-cream)'
        }}
      >
        <Container>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto var(--space-16)' }}>
            <Badge variant="wheat">Global Studios</Badge>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', marginTop: '8px' }}>
              Connected Across Continents
            </h2>
            <p style={{ color: 'var(--color-text-inverse-muted)', marginTop: '8px' }}>
              Headquartered in San Francisco with creative darkroom cells in London and Tokyo, executing round-the-clock turnarounds.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'var(--space-6)'
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(248, 238, 219, 0.05)',
                border: '1px solid rgba(240, 191, 73, 0.25)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-8)'
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-wheat)' }}>
                San Francisco (HQ)
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-inverse-muted)', marginTop: '8px' }}>
                {agencyConfig.address.studio}, {agencyConfig.address.city}, {agencyConfig.address.state}
              </div>
            </div>

            {agencyConfig.secondaryLocations.map((loc, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(248, 238, 219, 0.05)',
                  border: '1px solid rgba(248, 238, 219, 0.12)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-8)'
                }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-wheat)' }}>
                  {loc.city} Darkroom Cell
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-inverse-muted)', marginTop: '8px' }}>
                  {loc.address}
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
