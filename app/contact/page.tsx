import { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { ContactForm } from '@/components/sections/ContactForm';
import { agencyConfig } from '@/lib/cms/agency';
import { constructMetadata } from '@/lib/seo/metadata';
import { BreadcrumbJsonLd } from '@/lib/seo/jsonld';

export const metadata: Metadata = constructMetadata({
  title: 'Contact Studio & Project Briefing',
  description: 'Initiate a project brief with Vanguard Collective. Fast 24-hour turnaround on commercial post-production, wedding editing retainers, and growth engagements.'
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://vanguardcollective.agency' },
          { name: 'Contact', url: 'https://vanguardcollective.agency/contact' }
        ]}
      />

      <section
        style={{
          paddingTop: 'calc(var(--header-height) + var(--space-16))',
          paddingBottom: 'var(--space-24)',
          backgroundColor: 'var(--color-cream)',
          minHeight: '100vh'
        }}
      >
        <Container>
          <SectionHeading
            number="01"
            badge="Project Initiation"
            badgeVariant="forest"
            title="Let&apos;s Build Something Unforgettable"
            subtitle="Fill out the project brief below. Our executive creative and growth leads review every inquiry and reply within 24 business hours."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-12)',
              marginTop: 'var(--space-12)'
            }}
          >
            {/* Direct Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div
                style={{
                  backgroundColor: 'var(--color-deep-forest)',
                  color: 'var(--color-cream)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'var(--space-8)',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-6)'
                }}
              >
                <div>
                  <Badge variant="wheat">Direct Studio Inquiries</Badge>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      marginTop: '8px',
                      color: 'var(--color-cream)'
                    }}
                  >
                    Direct Lines of Communication
                  </h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={20} color="var(--color-wheat)" />
                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-inverse-muted)' }}>
                      Electronic Mail
                    </div>
                    <a
                      href={`mailto:${agencyConfig.email}`}
                      style={{ color: 'var(--color-wheat)', fontWeight: 700, fontSize: '1rem' }}
                    >
                      {agencyConfig.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Phone size={20} color="var(--color-wheat)" />
                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-inverse-muted)' }}>
                      Direct Phone
                    </div>
                    <a
                      href={`tel:${agencyConfig.phone.replace(/[^0-9+]/g, '')}`}
                      style={{ color: 'var(--color-wheat)', fontWeight: 700, fontSize: '1rem' }}
                    >
                      {agencyConfig.phone}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={20} color="var(--color-wheat)" />
                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-inverse-muted)' }}>
                      Main Headquarters
                    </div>
                    <div style={{ color: 'var(--color-cream)', fontSize: '0.95rem' }}>
                      {agencyConfig.address.studio}, {agencyConfig.address.city}, {agencyConfig.address.state}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Clock size={20} color="var(--color-wheat)" />
                  <div>
                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-inverse-muted)' }}>
                      Response Guarantee
                    </div>
                    <div style={{ color: 'var(--color-cream)', fontSize: '0.95rem' }}>
                      &lt; 24 Business Hours Response Window
                    </div>
                  </div>
                </div>
              </div>

              {/* Retainer & Capacity Notice */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-light)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-8)'
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-forest)' }}>
                  Current Studio Capacity
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginTop: '4px', marginBottom: '8px' }}>
                  Accepting Q3 / Q4 Select Client Retainers
                </h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                  To maintain our exacting standards of post-production fidelity, we limit active concurrent retainers per discipline. Early reservation is recommended for peak wedding and commercial campaign seasons.
                </p>
              </div>
            </div>

            {/* Interactive Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
