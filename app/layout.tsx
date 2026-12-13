import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000';

const SITE_TITLE = 'TNDS Laser Engraving | Veteran-Owned Custom Engraving in St. Augustine, FL';
const SITE_DESCRIPTION =
  'Veteran-owned laser engraving in St. Augustine, FL. Personalized gifts, engraving on items you bring, and branded client and employee gifts for businesses across St. Johns County and Jacksonville.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: SITE_TITLE, template: '%s | TNDS Laser Engraving' },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'TNDS Laser Engraving',
    images: [{ url: '/tnds-logo-new.jpg' }],
  },
  // Google Search Console / Business Profile ownership check. Keep this.
  verification: { google: 'cP54zio1yGafRLB6wiE4zxMKEajZWtLuB1oVrS10a8M' },
};

// Tells Google who the business is and where it serves (shows up in local search).
const BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'TNDS Laser Engraving',
  alternateName: 'Top Notch Design Studio',
  description: SITE_DESCRIPTION,
  url: 'https://tndslaserengraving.com',
  image: 'https://tndslaserengraving.com/tnds-logo-new.jpg',
  email: 'tndslaserengraving@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'St. Augustine', addressRegion: 'FL', addressCountry: 'US' },
  founder: { '@type': 'Person', name: 'TN Dickinson Scholfield' },
  areaServed: ['St. Augustine, FL', 'St. Johns County, FL', 'Jacksonville, FL', 'Duval County, FL', 'Northeast Florida'],
  sameAs: [
    'https://www.instagram.com/tndslaserengraving',
    'https://www.youtube.com/@TNDSLaserEngraving',
    'https://www.tiktok.com/@tnds.laser.engrav',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Logo fonts — Abril Fatface, Anton, Oswald, Playfair Display */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=Oswald:wght@600;700&family=Playfair+Display:ital,wght@1,700;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_JSON_LD) }}
        />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-1XKTDW0S6E" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-1XKTDW0S6E');
        `}</Script>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
