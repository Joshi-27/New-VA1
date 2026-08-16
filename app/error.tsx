'use client';

import React, { useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function ErrorBoundary({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected errors
    // eslint-disable-next-line no-console
    console.error('[Application Error Caught]:', error);
  }, [error]);

  return (
    <section
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-cream)',
        color: 'var(--color-text-primary)',
        textAlign: 'center',
        paddingTop: 'var(--header-height)'
      }}
    >
      <Container size="narrow">
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h3)',
            fontWeight: 800,
            color: 'var(--color-cherry)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em'
          }}
        >
          Signal Disrupted
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-h1)',
            marginTop: '12px',
            marginBottom: '16px'
          }}
        >
          A Temporary Render Glitch Occurred.
        </h1>

        <p
          style={{
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            maxWidth: '480px',
            margin: '0 auto 32px'
          }}
        >
          Our continuous monitoring pipeline has caught this event. Please retry the sequence or navigate back home.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Button variant="primary" size="md" onClick={() => reset()}>
            Retry Sequence
          </Button>
          <Button href="/" variant="outline" size="md">
            Return to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
