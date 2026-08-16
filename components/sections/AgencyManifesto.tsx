'use client';

import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { agencyStats, creativePrinciples } from '@/lib/cms/agency';

export function AgencyManifesto() {
  return (
    <section 
      style={{ 
        backgroundColor: 'var(--color-cream)', 
        color: 'var(--color-text-primary)', 
        padding: 'var(--space-24) 0',
        borderBottom: '1px solid var(--color-border)'
      }}
      id="manifesto"
    >
      <Container>
        <SectionHeading
          number="01"
          badge="Agency Ethos"
          badgeVariant="forest"
          title="We Reject The Ordinary."
          subtitle="Modern consumers are inundated with millions of forgettable impressions every hour. To win, brands require visceral aesthetic punch paired with relentless performance science."
        />

        {/* 4 Creative Principles */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-6)',
          marginTop: 'var(--space-12)',
          marginBottom: 'var(--space-16)'
        }}>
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
                gap: 'var(--space-3)',
                transition: 'transform var(--transition-medium), border-color var(--transition-medium)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--color-forest)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.borderColor = 'var(--color-border)';
              }}
            >
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: 'var(--color-forest)'
              }}>
                {principle.number}
              </span>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                fontWeight: 800,
                lineHeight: 1.25
              }}>
                {principle.title}
              </h3>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.6
              }}>
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* Agency Stats Bar */}
        <div style={{
          backgroundColor: 'var(--color-deep-forest)',
          color: 'var(--color-cream)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'var(--space-12) var(--space-8)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'var(--space-8)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          {agencyStats.map((stat, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)',
                fontWeight: 800,
                color: 'var(--color-wheat)',
                lineHeight: 1
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-cream)'
              }}>
                {stat.label}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-inverse-muted)', lineHeight: 1.5 }}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
