'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { agencyConfig } from '@/lib/cms/agency';
import { servicesData } from '@/lib/cms/services';
import { Container } from '../ui/Container';
import styles from './Footer.module.css';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <Container>
        <div className={styles.giantHeadline}>
          HAVE A PROJECT WORTH MAKING UNFORGETTABLE?
        </div>

        <div className={styles.footerGrid}>
          {/* Brand Col */}
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-cream)', marginBottom: '12px' }}>
              {agencyConfig.name}
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-inverse-muted)', maxWidth: '320px', lineHeight: 1.6, marginBottom: '24px' }}>
              Creative production, cinema-grade post editing, and performance systems built to command attention.
            </p>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-wheat)', fontWeight: 700 }}>
              {agencyConfig.address.studio}, {agencyConfig.address.city}
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <div className={styles.colTitle}>Capabilities</div>
            <ul className={styles.linkList}>
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={styles.footerLink}>
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <div className={styles.colTitle}>Navigation</div>
            <ul className={styles.linkList}>
              <li>
                <Link href="/" className={styles.footerLink}>Home</Link>
              </li>
              <li>
                <Link href="/work" className={styles.footerLink}>Work & Case Studies</Link>
              </li>
              <li>
                <Link href="/services" className={styles.footerLink}>All Services</Link>
              </li>
              <li>
                <Link href="/about" className={styles.footerLink}>Agency Manifesto</Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>Contact Studio</Link>
              </li>
            </ul>
          </div>

          {/* Connect & Hubs */}
          <div>
            <div className={styles.colTitle}>Connect</div>
            <ul className={styles.linkList}>
              <li>
                <a href={agencyConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  Instagram <ArrowUpRight size={14} style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={agencyConfig.socials.youtube} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  YouTube Cinema <ArrowUpRight size={14} style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={agencyConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  LinkedIn Strategy <ArrowUpRight size={14} style={{ display: 'inline' }} />
                </a>
              </li>
              <li>
                <a href={agencyConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  X / Twitter <ArrowUpRight size={14} style={{ display: 'inline' }} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div>
            © {new Date().getFullYear()} {agencyConfig.name}. All rights reserved. Precision craft & growth.
          </div>

          <button
            type="button"
            className={styles.backToTop}
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </Container>
    </footer>
  );
}
