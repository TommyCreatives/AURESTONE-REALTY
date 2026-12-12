import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader';
import PropertyCard from '@/components/properties/PropertyCard';
import { searchProperties } from '@/lib/properties';

export const revalidate = 300;

const markets: Record<string, { name: string; currency: string; blurb: string }> = {
  nigeria: { name: 'Nigeria', currency: 'NGN', blurb: 'Residences, land and commercial opportunities in Nigeria, presented by AURESTONE REALTY.' },
  'united-kingdom': { name: 'United Kingdom', currency: 'GBP', blurb: 'Homes and investment opportunities across the United Kingdom, presented by AURESTONE REALTY.' },
  'united-states': { name: 'United States', currency: 'USD', blurb: 'Residences and opportunities across the United States, presented by AURESTONE REALTY.' },
  'united-arab-emirates': { name: 'United Arab Emirates', currency: 'AED', blurb: 'Apartments, penthouses and commercial space in the United Arab Emirates, presented by AURESTONE REALTY.' },
};

type Params = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return Object.keys(markets).map((country) => ({ country }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { country } = await params;
  const m = markets[country];
  if (!m) return { title: 'Not found' };
  const title = `Property in ${m.name}`;
  return {
    title,
    description: m.blurb,
    alternates: { canonical: `/locations/${country}` },
    openGraph: { title: `${title} | AURESTONE REALTY`, description: m.blurb, url: `/locations/${country}` },
  };
}

export default async function LocationPage({ params }: Params) {
  const { country } = await params;
  const m = markets[country];
  if (!m) notFound();
  const { items, total } = await searchProperties({ country: m.name }, 1, 12);

  return (
    <>
      <PageHeader eyebrow='Market' title={`Property in ${m.name}`} intro={m.blurb} crumbs={[{ label: 'Home', href: '/' }, { label: 'Properties', href: '/properties' }, { label: m.name }]} />
      <section className='bg-soft py-10 text-ink lg:py-14'>
        <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
          <p className='mb-6 text-sm text-ink/55'>{total} {total === 1 ? 'property' : 'properties'} in {m.name}. Prices are shown in each listing’s original currency ({m.currency} is typical here).</p>
          {items.length === 0 ? (
            <div className='rounded-xl border border-ink/10 bg-white/60 px-6 py-14 text-center'>
              <p className='text-base font-medium text-ink/80'>No listings in {m.name} right now.</p>
              <p className='mx-auto mt-2 max-w-sm text-sm text-ink/50'>New properties are added regularly. <Link href='/contact' className='text-gold-deep underline underline-offset-4'>Speak with our team</Link> about upcoming opportunities.</p>
            </div>
          ) : (
            <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>{items.map((p) => <li key={p.id}><PropertyCard p={p} /></li>)}</ul>
          )}
          <div className='mt-10 flex flex-wrap gap-3'>
            <Link href={`/properties?country=${encodeURIComponent(m.name)}`} className='btn-dark'>Refine your search</Link>
            <Link href='/contact' className='btn-outline-dark'>Speak with our team</Link>
          </div>
          <div className='mt-14 border-t border-ink/10 pt-8'>
            <p className='eyebrow-dark mb-4'>Other markets</p>
            <ul className='flex flex-wrap gap-2'>
              {Object.entries(markets).filter(([k]) => k !== country).map(([k, v]) => (
                <li key={k}><Link href={`/locations/${k}`} className='block rounded-full border border-ink/15 px-5 py-2 text-xs text-ink/70 transition-colors hover:border-gold-deep hover:text-gold-deep'>{v.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
