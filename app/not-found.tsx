import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-deep-forest)',
        color: 'var(--color-cream)',
        textAlign: 'center',
        paddingTop: 'var(--header-height)'
      }}
    >
      <Container size="narrow">
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-display-xl)',
            fontWeight: 800,
            color: 'var(--color-wheat)',
            lineHeight: 1
          }}
        >
          404
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',
            marginTop: '16px',
            marginBottom: '16px'
          }}
        >
          Lost In Post-Production.
        </h1>

        <p
          style={{
            fontSize: '1.1rem',
            color: 'var(--color-text-inverse-muted)',
            maxWidth: '520px',
            margin: '0 auto 32px',
            lineHeight: 1.6
          }}
        >
          The cut or timeline you are searching for does not exist or has been archived. Let&apos;s guide you back to our active masters.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button href="/" variant="wheat" size="md" showArrow>
            Return to Home
          </Button>
          <Button href="/work" variant="outline" size="md">
            Explore Portfolio
          </Button>
        </div>
      </Container>
    </section>
  );
}
