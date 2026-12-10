'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from '@/components/safe-image';
import { MagneticButton } from '@/components/magnetic-button';
import { COMPANY_INFO, MEDIA, SITE_NAVIGATION } from '@/lib/transport-data';
import { cn } from '@/lib/utils';

const PRIMARY_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/interstate-transport', label: 'Interstate' },
  { href: '/maintenance', label: 'Maintenance' },
  { href: '/safety', label: 'Safety' },
];

const MORE_LINKS = [
  { href: '/gallery', label: 'Gallery', desc: 'Fleet photography & brand identity' },
  { href: '/about', label: 'About Us', desc: 'Family leadership & values' },
  { href: '/contact', label: 'Contact', desc: 'Direct dispatch & phone' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [dropdownOpenForPath, setDropdownOpenForPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const menuTrigger = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);
  const closeMenuButton = useRef<HTMLButtonElement>(null);

  const mobileMenuOpen = openForPath === pathname;
  const companyOpen = dropdownOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenForPath(null);
        setDropdownOpenForPath(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpenForPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const panel = menuPanel.current;
    const trigger = menuTrigger.current;
    if (!mobileMenuOpen || !panel) return;

    closeMenuButton.current?.focus();
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const targets = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = targets[0];
      const last = targets[targets.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    panel.addEventListener('keydown', trapFocus);
    return () => {
      panel.removeEventListener('keydown', trapFocus);
      if (panel.contains(document.activeElement)) trigger?.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  const isCompanyActive = MORE_LINKS.some((item) => pathname.startsWith(item.href));

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-scrim/92 backdrop-blur-md border-b border-outline-variant/80 shadow-2xl shadow-black/40'
            : 'bg-gradient-to-b from-scrim/85 via-scrim/45 to-transparent border-b border-white/10'
        )}
      >
        <div
          className={cn(
            'max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-6 transition-all duration-300',
            scrolled ? 'h-14 sm:h-16 lg:h-[70px]' : 'h-16 sm:h-20 lg:h-[82px]'
          )}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 min-w-0 group focus-visible:outline-accent"
            aria-label="Aftab & Sons Transport Home"
          >
            <SafeImage
              src={MEDIA.logoHorizontal}
              alt="Aftab & Sons Transport"
              width={230}
              height={76}
              priority
              className={cn(
                'w-auto max-w-[155px] min-[375px]:max-w-[185px] sm:max-w-none object-contain transition-all duration-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]',
                scrolled ? 'h-9 sm:h-10 lg:h-12' : 'h-10 sm:h-11 lg:h-13'
              )}
              fallbackLabel="Aftab & Sons Transport"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-6"
            aria-label="Primary Navigation"
          >
            {PRIMARY_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href) ||
                    (link.href === '/services' && pathname === '/fleet-services') ||
                    (link.href === '/maintenance' && pathname === '/fleet-maintenance') ||
                    (link.href === '/interstate-transport' && pathname === '/interstate-routes');

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative font-label text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap py-1.5 transition-colors duration-200',
                    isActive
                      ? 'text-accent'
                      : 'text-on-surface/90 hover:text-accent'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-accent" />
                  )}
                </Link>
              );
            })}

            {/* Company Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() =>
                  setDropdownOpenForPath(companyOpen ? null : pathname)
                }
                aria-expanded={companyOpen}
                aria-haspopup="menu"
                className={cn(
                  'inline-flex items-center gap-1.5 font-label text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap py-1.5 transition-colors duration-200',
                  isCompanyActive || companyOpen
                    ? 'text-accent'
                    : 'text-on-surface/90 hover:text-accent'
                )}
              >
                <span>Company</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    companyOpen ? 'rotate-180' : ''
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {companyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    role="menu"
                    className="absolute right-0 mt-3 w-64 bg-surface-container-low/95 backdrop-blur-md border border-outline-variant rounded-sm shadow-2xl p-2 flex flex-col gap-1"
                  >
                    {MORE_LINKS.map((item) => {
                      const active = pathname.startsWith(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setDropdownOpenForPath(null)}
                          className={cn(
                            'flex flex-col gap-0.5 px-3.5 py-2.5 rounded-sm transition-colors',
                            active
                              ? 'bg-surface-container text-accent'
                              : 'hover:bg-surface-container text-on-surface'
                          )}
                        >
                          <span className="font-label text-xs font-semibold uppercase tracking-wider">
                            {item.label}
                          </span>
                          <span className="font-body text-[11px] text-on-surface-variant">
                            {item.desc}
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 bg-surface-container/70 hover:bg-surface-container border border-white/15 hover:border-accent/60 rounded-sm text-on-surface transition-colors"
              aria-label={`Call dispatch on ${COMPANY_INFO.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span className="font-mono text-xs tabular-nums tracking-wide">
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            <MagneticButton
              href="/request-quote"
              className="hidden sm:inline-flex gap-2 px-5 py-2.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm border border-primary font-label text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shadow-lg shadow-primary/25"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <a
              href={COMPANY_INFO.phoneHref}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-surface-container/80 border border-outline-variant rounded-sm text-accent hover:border-accent transition-colors"
              aria-label="Call Dispatch"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
            </a>

            <button
              type="button"
              ref={menuTrigger}
              onClick={() => setOpenForPath(pathname)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 bg-primary hover:bg-primary-hover text-on-primary rounded-sm transition-colors"
              aria-label="Open Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Cinematic Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            ref={menuPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Menu"
            className="fixed inset-0 z-50 bg-surface-dim/98 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-5">
              <SafeImage
                src={MEDIA.logoHorizontal}
                alt="Aftab & Sons Transport"
                width={190}
                height={62}
                className="h-10 w-auto object-contain"
                fallbackLabel="Aftab & Sons"
              />
              <button
                type="button"
                ref={closeMenuButton}
                onClick={() => setOpenForPath(null)}
                className="w-11 h-11 bg-surface-container border border-outline-variant rounded-sm text-on-surface flex items-center justify-center hover:border-accent transition-colors"
                aria-label="Close Navigation Menu"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 py-8"
              aria-label="Full Site Navigation"
            >
              {SITE_NAVIGATION.map((link, idx) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpenForPath(null)}
                      className={cn(
                        'group flex items-baseline justify-between border-b border-outline-variant/60 py-3 transition-colors',
                        isActive
                          ? 'text-accent border-accent/60'
                          : 'text-on-surface hover:text-accent'
                      )}
                    >
                      <span className="font-headline text-2xl sm:text-3xl uppercase tracking-tight">
                        {link.label}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant group-hover:text-accent">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-outline-variant pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-sm text-accent hover:underline tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-mono text-xs text-chrome hover:text-on-surface"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <Link
                href="/request-quote"
                onClick={() => setOpenForPath(null)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider"
              >
                <span>Request a Commercial Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
