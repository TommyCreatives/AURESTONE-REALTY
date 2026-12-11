import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = {
  title: 'Property Management',
  description: 'Attentive property management that protects and maintains the value of your asset.',
  alternates: { canonical: '/property-management' },
};

const points = [
  ['Tenant and occupier liaison', 'A single point of contact for the people who live in or use your property.'],
  ['Maintenance coordination', 'Issues reported, assessed and resolved with trusted contractors.'],
  ['Clear reporting', 'Straightforward updates on the condition and performance of your asset.'],
  ['Lettings support', 'Marketing, viewings and tenant selection when a property becomes available.'],
];

export default function PropertyManagementPage() {
  return (
    <>
      <PageHeader eyebrow='Property management' title='Care for your property, handled' intro='Attentive stewardship that protects and maintains the value of your asset.' crumbs={[{ label: 'Home', href: '/' }, { label: 'Property Management' }]} />
      <section className='bg-soft py-14 text-ink lg:py-20'>
        <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
          <ul className='grid gap-8 sm:grid-cols-2'>
            {points.map(([t, d]) => (
              <li key={t} className='border-t border-gold-deep/50 pt-5'>
                <h2 className='text-base font-medium'>{t}</h2>
                <p className='mt-2 text-sm leading-relaxed text-ink/60'>{d}</p>
              </li>
            ))}
          </ul>
          <Link href='/contact' className='btn-dark mt-10'>Discuss your property</Link>
        </div>
      </section>
    </>
  );
}
