import type { Metadata, Viewport } from 'next';
import { Poppins, Pinyon_Script } from 'next/font/google';
import './globals.css';
import Preloader from '@/components/layout/Preloader';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Cursor from '@/components/layout/Cursor';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-poppins', display: 'swap' });
const script = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurestone-realty.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'AURESTONE REALTY — Property. Elevated.', template: '%s | AURESTONE REALTY' },
  description: 'Discover exceptional properties, extraordinary opportunities and a more elevated approach to real estate with AURESTONE REALTY.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'AURESTONE REALTY', locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0B0B0B', width: 'device-width', initialScale: 1 };

const orgLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'AURESTONE REALTY',
  url: siteUrl,
  slogan: 'Property. Elevated.',
  areaServed: ['Nigeria', 'United Kingdom', 'United States', 'United Arab Emirates'],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${poppins.variable} ${script.variable}`}>
      <body className='font-sans text-[0.9rem] font-light'>
        <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:text-ink'>Skip to content</a>
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: orgLd }} />
        <Preloader />
        <Navbar />
        <Cursor />
        <main id='main'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
