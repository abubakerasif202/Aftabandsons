import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageSquare } from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { AnalyticsConsentControl } from '@/components/analytics-consent';
import { COMPANY_INFO, MEDIA } from '@/lib/transport-data';

export function SiteFooter() {
  return (
    <footer className="bg-surface-dim border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand Block */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <Link href="/" className="inline-flex items-center gap-3 w-fit">
            <SafeImage
              src={MEDIA.logoIcon}
              alt="Aftab & Sons Transport Emblem"
              width={52}
              height={32}
              className="h-9 w-auto object-contain shrink-0"
              fallbackLabel="A&S"
            />
            <div>
              <p className="font-headline text-xl uppercase tracking-tight text-on-surface leading-none">
                {COMPANY_INFO.name}
              </p>
              <p className="font-mono text-[11px] text-accent uppercase tracking-widest mt-1">
                {COMPANY_INFO.subline}
              </p>
            </div>
          </Link>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-sm">
            {COMPANY_INFO.tagline} Family-run commercial truck transport, B-double linehaul, and
            interstate freight operations across Australia.
          </p>
        </div>

        {/* Operations Links */}
        <div className="md:col-span-3 flex flex-col gap-3">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Operations
          </h2>
          <nav className="flex flex-col gap-2 text-sm text-on-surface-variant" aria-label="Operations Navigation">
            <Link href="/services" className="hover:text-accent transition-colors w-fit">
              Services
            </Link>
            <Link href="/fleet" className="hover:text-accent transition-colors w-fit">
              Fleet & 3D Studio
            </Link>
            <Link href="/interstate-transport" className="hover:text-accent transition-colors w-fit">
              Interstate Transport
            </Link>
            <Link href="/maintenance" className="hover:text-accent transition-colors w-fit">
              Maintenance Standards
            </Link>
            <Link href="/safety" className="hover:text-accent transition-colors w-fit">
              Road Safety
            </Link>
          </nav>
        </div>

        {/* Company Links */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Company
          </h2>
          <nav className="flex flex-col gap-2 text-sm text-on-surface-variant" aria-label="Company Navigation">
            <Link href="/about" className="hover:text-accent transition-colors w-fit">
              About Us
            </Link>
            <Link href="/gallery" className="hover:text-accent transition-colors w-fit">
              Media Gallery
            </Link>
            <Link href="/contact" className="hover:text-accent transition-colors w-fit">
              Contact Dispatch
            </Link>
            <Link href="/request-quote" className="hover:text-accent transition-colors w-fit">
              Request a Quote
            </Link>
          </nav>
        </div>

        {/* Direct Dispatch */}
        <div className="md:col-span-3 flex flex-col gap-3">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-accent">
            Direct Dispatch
          </h2>
          <div className="flex flex-col gap-2.5 text-sm">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 text-on-surface hover:text-accent transition-colors font-mono text-xs tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-on-surface-variant hover:text-accent transition-colors font-mono text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-2.5 text-on-surface-variant hover:text-accent transition-colors font-mono text-xs break-all"
            >
              <Mail className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Partner Strip */}
      <div className="border-t border-outline-variant/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center sm:text-left">
            <p className="font-mono text-[11px] text-on-surface-variant tracking-wide">
              © 2026 {COMPANY_INFO.name} — All Rights Reserved.
            </p>
            <AnalyticsConsentControl />
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-[10px] text-chrome uppercase tracking-widest">
              Digital Partner
            </span>
            <SafeImage
              src={MEDIA.digitalPartnerFooter}
              alt="AB Digital Solutions"
              width={140}
              height={64}
              className="h-9 w-auto object-contain"
              fallbackLabel="AB Digital Solutions"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
