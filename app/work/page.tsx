import { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WorkGrid } from '@/components/portfolio/WorkGrid';
import { CTASection } from '@/components/sections/CTASection';
import { projectsData } from '@/lib/cms/projects';
import { constructMetadata } from '@/lib/seo/metadata';
import { BreadcrumbJsonLd } from '@/lib/seo/jsonld';

export const metadata: Metadata = constructMetadata({
  title: 'Work & Case Studies',
  description: 'Explore our portfolio of cinema-grade commercial films, editorial retouched collections, wedding photo galleries, and multi-channel performance campaigns.'
});

export default function WorkPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://vanguardcollective.agency' },
          { name: 'Work', url: 'https://vanguardcollective.agency/work' }
        ]}
      />

      <section
        style={{
          paddingTop: 'calc(var(--header-height) + var(--space-16))',
          paddingBottom: 'var(--space-24)',
          backgroundColor: 'var(--color-cream)',
          minHeight: '80vh'
        }}
      >
        <Container>
          <SectionHeading
            number="01"
            badge="Selected Archive"
            badgeVariant="forest"
            title="Mastery Across Mediums"
            subtitle="Filter our portfolio across video editing, commercial retouching, wedding darkroom grading, social content creation, technical SEO, and paid performance."
          />

          <WorkGrid projects={projectsData} />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
