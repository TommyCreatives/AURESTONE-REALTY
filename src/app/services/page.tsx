import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Property sales, acquisition, rentals, land, commercial real estate, property management and investment advisory.',
  alternates: { canonical: '/services' },
};

const services = [
  ['property-sales', 'Property Sales', 'We represent exceptional properties and present them to qualified buyers, with clear guidance on pricing, viewings and negotiation.'],
  ['property-acquisition', 'Property Acquisition', 'We source and secure properties that match your brief, and support you through due diligence to completion.'],
  ['rentals-and-leasing', 'Rentals and Leasing', 'Residential and commercial lettings, handled with care for both landlords and tenants.'],
  ['land-acquisition', 'Land Acquisition', 'We help you identify and verify plots with long-term potential, with attention to documentation and suitability.'],
  ['commercial-real-estate', 'Commercial Real Estate', 'Offices, retail, industrial and mixed-use opportunities for occupiers and investors.'],
  ['property-management', 'Property Management', 'Day-to-day stewardship that protects and maintains the value of your property.'],
  ['investment-advisory', 'Real Estate Investment Advisory', 'Strategic guidance for building a considered property portfolio across our supported markets.'],
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow='Services' title='A complete property partner' intro='From first search to long-term management.' crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
      <section className='bg-soft py-14 text-ink lg:py-20'>
        <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
          <ul className='divide-y divide-ink/10 border-y border-ink/10'>
            {services.map(([id, name, desc], i) => (
              <li key={id} id={id} className='grid scroll-mt-28 gap-3 py-8 md:grid-cols-12'>
                <span className='font-label text-xs tracking-label text-gold-deep md:col-span-1'>0{i + 1}</span>
                <h2 className='text-lg font-medium md:col-span-4'>{name}</h2>
                <p className='text-sm leading-relaxed text-ink/65 md:col-span-6'>{desc}</p>
              </li>
            ))}
          </ul>
          <div className='mt-10 flex flex-wrap gap-3'>
            <Link href='/contact' className='btn-dark'>Speak with our team</Link>
            <Link href='/properties' className='btn-outline-dark'>Explore properties</Link>
          </div>
        </div>
      </section>
    </>
  );
}
