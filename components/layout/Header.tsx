'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { agencyConfig } from '@/lib/cms/agency';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { MobileMenu } from './MobileMenu';
import styles from './Header.module.css';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Determine if top is over dark hero
  const isDarkHero = pathname === '/' || pathname.startsWith('/work/') || pathname === '/services';

  return (
    <>
      <header
        className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''} ${!isScrolled && isDarkHero ? styles.headerDarkTheme : ''}`}
        role="banner"
      >
        <Container>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.logo} aria-label={`${agencyConfig.name} Home`}>
              <span>VANGUARD</span>
              <span className={styles.logoDot} />
            </Link>

            <nav className={styles.nav} aria-label="Main Navigation">
              <Link href="/work" className={styles.navLink}>
                Work
              </Link>
              <Link href="/services" className={styles.navLink}>
                Services
              </Link>
              <Link href="/about" className={styles.navLink}>
                About
              </Link>
              <Link href="/contact" className={styles.navLink}>
                Contact
              </Link>
            </nav>

            <div className={styles.rightGroup}>
              <Button
                href="/contact"
                variant={isScrolled ? 'wheat' : 'primary'}
                size="sm"
                showArrow
                analyticsLabel="header_cta"
              >
                Let&apos;s Build
              </Button>

              <button
                type="button"
                className={styles.menuToggle}
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu size={26} />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
