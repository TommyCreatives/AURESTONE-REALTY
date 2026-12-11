import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = {
  title: 'About AURESTONE',
  description: 'AURESTONE REALTY is a full-service real estate agency serving clients across Nigeria, the UK, the US and the UAE.',
  alternates: { canonical: '/about' },
};

const markets = ['Nigeria', 'United Kingdom', 'United States', 'United Arab Emirates'];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow='About' title='Property, elevated.' intro='A full-service real estate agency built around clarity, discretion and exceptional service.' crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      <section className='bg-soft py-14 text-ink lg:py-20'>
        <div className='mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12'>
          <div className='space-y-5 text-sm leading-relaxed text-ink/70 lg:col-span-7'>
            <h2 className='text-xl font-medium text-ink'>Our approach</h2>
            <p>AURESTONE REALTY helps clients buy, sell, rent, invest in and manage property. We treat every instruction as a considered decision, and guide clients with clear information at each stage.</p>
            <p>Our service spans luxury residential property, apartments, land, commercial, industrial and hospitality real estate, as well as investment advisory and property management.</p>
            <div className='pt-3'><Link href='/services' className='btn-dark'>Our services</Link></div>
          </div>
          <div className='lg:col-span-4 lg:col-start-9'>
            <h2 className='mb-4 text-xl font-medium'>Supported markets</h2>
            <ul className='divide-y divide-ink/10 border-y border-ink/10 text-sm'>
              {markets.map((m) => <li key={m}><Link href={`/properties?country=${encodeURIComponent(m)}`} className='block py-3 transition-colors hover:text-gold-deep'>{m}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
