import type { Metadata, Viewport } from 'next';
import { Poppins, Pinyon_Script } from 'next/font/google';
import './globals.css';
import Preloader from '@/components/layout/Preloader';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-poppins', display: 'swap' });
const script = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurestone-realty.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'AURESTONE REALTY — Property. Elevated.', template: '%s | AURESTONE REALTY' },
  description: 'Discover exceptional properties, extraordinary opportunities and a more elevated approach to real estate with AURESTONE REALTY.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'AURESTONE REALTY',
    title: 'AURESTONE REALTY — Property. Elevated.',
    description: 'International luxury real estate across Nigeria, the UK, the US and the UAE.',
    url: siteUrl,
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0B0B0B', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${poppins.variable} ${script.variable}`}>
      <body className='font-sans text-[0.9rem] font-light'>
        <Preloader />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
