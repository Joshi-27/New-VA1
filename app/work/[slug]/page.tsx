import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { BeforeAfter } from '@/components/interaction/BeforeAfter';
import { CTASection } from '@/components/sections/CTASection';
import { getProjectBySlug, getNextProject, projectsData } from '@/lib/cms/projects';
import { constructMetadata } from '@/lib/seo/metadata';
import { CreativeWorkJsonLd, BreadcrumbJsonLd } from '@/lib/seo/jsonld';

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return constructMetadata({ title: 'Case Study Not Found' });
  }

  return constructMetadata({
    title: `${project.title} — Case Study`,
    description: project.description,
    image: project.heroMedia.src
  });
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <CreativeWorkJsonLd project={project} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://vanguardcollective.agency' },
          { name: 'Work', url: 'https://vanguardcollective.agency/work' },
          { name: project.title, url: `https://vanguardcollective.agency/work/${project.slug}` }
        ]}
      />

      {/* Case Study Hero */}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'var(--space-4)' }}>
            <Badge variant="wheat">{project.category}</Badge>
            <span style={{ fontSize: '0.85rem', color: 'var(--color-wheat)', fontWeight: 700 }}>
              {project.year} • {project.client}
            </span>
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
            {project.title}
          </h1>

          <p
            style={{
              fontSize: 'var(--text-body-lg)',
              color: 'var(--color-text-inverse-muted)',
              maxWidth: '820px',
              lineHeight: 1.6
            }}
          >
            {project.tagline}
          </p>

          {/* Hero Media Stills / Video */}
          <div
            style={{
              marginTop: 'var(--space-12)',
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              borderRadius: 'var(--radius-2xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-dark)'
            }}
          >
            <Image
              src={project.heroMedia.src}
              alt={project.heroMedia.alt || project.title}
              fill
              sizes="(max-width: 768px) 100vw, 1400px"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </Container>
      </section>

      {/* Project Challenge & Strategy Section */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-cream)',
          borderBottom: '1px solid var(--color-border)'
        }}
      >
        <Container>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-12)'
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 800,
                  color: 'var(--color-forest)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em'
                }}
              >
                01 / The Challenge
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-h2)',
                  marginTop: '8px',
                  marginBottom: '16px'
                }}
              >
                Deconstructing The Creative Hurdle
              </h2>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
                {project.challenge}
              </p>
            </div>

            <div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 800,
                  color: 'var(--color-cherry)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em'
                }}
              >
                02 / The Strategy
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-h2)',
                  marginTop: '8px',
                  marginBottom: '16px'
                }}
              >
                Engineering The Solution
              </h2>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
                {project.strategy}
              </p>
            </div>
          </div>

          {/* Deliverables List */}
          <div
            style={{
              marginTop: 'var(--space-16)',
              backgroundColor: 'var(--color-surface-light)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-8)'
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 800,
                marginBottom: 'var(--space-4)'
              }}
            >
              Key Deliverables &amp; Output Masters
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'var(--space-4)'
              }}
            >
              {project.deliverables.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={18} color="var(--color-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Before / After Interactive Slider (if available) */}
      {project.beforeAfter && (
        <section
          style={{
            padding: 'var(--space-24) 0',
            backgroundColor: 'var(--color-deep-forest)',
            color: 'var(--color-cream)'
          }}
        >
          <Container>
            <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto var(--space-12)' }}>
              <Badge variant="wheat">Interactive Darkroom</Badge>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-h1)',
                  marginTop: '12px',
                  color: 'var(--color-cream)'
                }}
              >
                Before &amp; After Master Grade
              </h2>
              <p style={{ color: 'var(--color-text-inverse-muted)', marginTop: '8px' }}>
                Drag the comparison handle to inspect the chromatic transform and textural refinement.
              </p>
            </div>

            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
              <BeforeAfter data={project.beforeAfter} />
            </div>
          </Container>
        </section>
      )}

      {/* Commercial Results & Proof */}
      <section
        style={{
          padding: 'var(--space-24) 0',
          backgroundColor: 'var(--color-cream)',
          borderBottom: '1px solid var(--color-border)'
        }}
      >
        <Container>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-caption)',
                fontWeight: 800,
                color: 'var(--color-forest)',
                textTransform: 'uppercase',
                letterSpacing: '0.12em'
              }}
            >
              Measured Impact
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', marginTop: '8px' }}>
              Documented Commercial Velocity
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'var(--space-6)',
              marginBottom: 'var(--space-16)'
            }}
          >
            {project.results.map((res, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-surface-light)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-8)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-2)'
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-forest)' }}>
                  {res.label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: 'var(--color-deep-forest)'
                  }}
                >
                  {res.value}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial Quote */}
          {project.testimonial && (
            <div
              style={{
                backgroundColor: 'var(--color-deep-forest)',
                color: 'var(--color-cream)',
                borderRadius: 'var(--radius-2xl)',
                padding: 'var(--space-12)',
                maxWidth: '900px',
                margin: '0 auto',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                  fontStyle: 'italic',
                  lineHeight: 1.4,
                  marginBottom: 'var(--space-6)'
                }}
              >
                &ldquo;{project.testimonial.quote}&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                    {project.testimonial.name}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-wheat)' }}>
                    {project.testimonial.role} • {project.testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Gallery Stills */}
      <section style={{ padding: 'var(--space-24) 0', backgroundColor: 'var(--color-cream)' }}>
        <Container>
          <div style={{ marginBottom: 'var(--space-8)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)' }}>
              Selected Master Stills &amp; Production Details
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-6)'
            }}
          >
            {project.gallery.map((img, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 10',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt || `${project.title} detail frame ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Next Project Footer Bar */}
      <section
        style={{
          backgroundColor: 'var(--color-wheat)',
          color: 'var(--color-deep-forest)',
          padding: 'var(--space-16) 0',
          borderTop: '1px solid var(--color-border)'
        }}
      >
        <Container>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--space-6)'
            }}
          >
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Next Case Study →
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', marginTop: '4px' }}>
                {nextProject.title}
              </h3>
            </div>

            <Button
              href={`/work/${nextProject.slug}`}
              variant="secondary"
              size="lg"
              showArrow
            >
              View Next Study
            </Button>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
