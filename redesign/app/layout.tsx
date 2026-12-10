import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import productionHomeSchema from '@/lib/production-home-schema.json';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider';
import { MEDIA } from '@/lib/transport-data';
import { getSiteUrl, isProductionIndexingAllowed } from '@/lib/seo';

const barlowCondensed = localFont({
  src: [
    {
      path: './fonts/barlow-condensed-600.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/barlow-condensed-700.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const manrope = localFont({
  src: './fonts/manrope-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-manrope',
  display: 'swap',
});

const redHatMono = localFont({
  src: './fonts/red-hat-mono-latin.woff2',
  weight: '400 500',
  style: 'normal',
  variable: '--font-red-hat-mono',
  preload: false,
  display: 'swap',
});

const siteUrl = getSiteUrl();
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const allowIndexing = isProductionIndexingAllowed();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aftab & Sons Transport | Australian Road & Interstate Freight',
  description:
    'Aftab & Sons Transport delivers truck transport, B-double linehaul, local deliveries and interstate freight across Australia. Direct dispatch & quick quotes.',
  alternates: {
    canonical: `${siteUrl}/`,
  },
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
  verification: googleVerification ? { google: googleVerification } : undefined,
  icons: {
    icon: MEDIA.favicon,
    shortcut: MEDIA.favicon,
    apple: MEDIA.favicon,
  },
  openGraph: {
    title: 'Aftab & Sons Transport | Australian Road & Interstate Freight',
    description:
      'Aftab & Sons Transport delivers truck transport, B-double linehaul, local deliveries and interstate freight across Australia. Direct dispatch & quick quotes.',
    type: 'website',
    url: `${siteUrl}/`,
    siteName: 'Aftab & Sons Transport',
    images: [
      {
        url: MEDIA.fleetConvoy,
        width: 1472,
        height: 832,
        alt: 'Aftab & Sons Transport B-double convoy cruising an Australian highway at sunrise',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aftab & Sons Transport | Australian Road & Interstate Freight',
    description:
      'Aftab & Sons Transport delivers truck transport, B-double linehaul, local deliveries and interstate freight across Australia. Direct dispatch & quick quotes.',
    images: [MEDIA.fleetConvoy],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {


  return (
    <html
      lang="en-AU"
      className={`${barlowCondensed.variable} ${manrope.variable} ${redHatMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary min-h-screen flex flex-col"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productionHomeSchema).replace(/</g, '\\u003c'),
          }}
        />
        <SiteHeader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
