import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/transport-data';

export default function NotFound() {
  return (
    <main className="min-h-[75svh] bg-surface-dim flex items-center pt-28 pb-20">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col gap-6">
        <span className="font-mono text-xs text-amber uppercase tracking-[0.22em]">
          404 · Route Not Found
        </span>
        <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.9] text-white max-w-3xl">
          This Corridor Is Off Route
        </h1>
        <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
          The page you requested could not be found. Return to Aftab &amp; Sons Transport
          or contact dispatch directly for commercial freight bookings.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-hover text-on-primary rounded-sm font-label text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/request-quote"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-surface-container border border-outline-variant hover:border-accent text-white rounded-sm font-mono text-xs uppercase tracking-wider transition-colors"
          >
            <span>Request a Quote</span>
          </Link>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-3 text-amber hover:text-white font-mono text-xs tabular-nums transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </main>
  );
}
