import { Hero } from '@/components/hero/Hero';
import { AgencyManifesto } from '@/components/sections/AgencyManifesto';
import { ServicesInteractive } from '@/components/services/ServicesInteractive';
import { HorizontalShowcase } from '@/components/portfolio/HorizontalShowcase';
import { ImageEditingLabSection } from '@/components/sections/ImageEditingLabSection';
import { ContentWall } from '@/components/interaction/ContentWall';
import { GrowthDashboard } from '@/components/interaction/GrowthDashboard';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getFeaturedProjects } from '@/lib/cms/projects';

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      {/* 1. Hero: Deep Forest */}
      <Hero />

      {/* 2. Agency Manifesto: Cream & Forest */}
      <AgencyManifesto />

      {/* 3. Capabilities & Services: Interactive Theme Switcher */}
      <ServicesInteractive />

      {/* 4. Horizontal Pinned Project Showcase: Deep Forest & Wheat */}
      <HorizontalShowcase projects={featuredProjects} />

      {/* 5. Interactive Darkroom: Image & Retouching Comparison */}
      <ImageEditingLabSection />

      {/* 6. Dynamic Content Creation Wall: Cherry & Wheat */}
      <section 
        style={{ 
          backgroundColor: 'var(--color-cream)', 
          padding: 'var(--space-24) 0',
          borderBottom: '1px solid var(--color-border)' 
        }}
        id="content-engine"
      >
        <Container>
          <SectionHeading
            number="04"
            badge="Content Engine"
            badgeVariant="cherry"
            title="High-Frequency Cultural Storytelling"
            subtitle="Explore our multi-format content architectures: viral 9:16 reels, psychological script frameworks, and high-save carousels."
          />
          <ContentWall />
        </Container>
      </section>

      {/* 7. Strategic SEO & Performance Marketing Hub: Deep Forest & Wheat */}
      <section 
        style={{ 
          backgroundColor: 'var(--color-deep-forest)', 
          padding: 'var(--space-24) 0',
          color: 'var(--color-cream)'
        }}
        id="growth-engine"
      >
        <Container>
          <SectionHeading
            number="05"
            badge="Growth Intelligence"
            badgeVariant="wheat"
            title="Algorithmic Dominance & Customer Acquisition"
            subtitle="Experience our live performance telemetry: technical search architecture, attribution modeling, and unit economics simulation."
          />
          <GrowthDashboard />
        </Container>
      </section>

      {/* 8. Six-Stage Production Engine: Deep Forest */}
      <ProcessSection />

      {/* 9. Testimonials: Cream */}
      <TestimonialsSection />

      {/* 10. Final Visual Climax CTA: Wheat */}
      <CTASection />
    </>
  );
}
