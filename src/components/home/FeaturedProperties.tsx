import Link from 'next/link';
import PropertyCard from '@/components/properties/PropertyCard';
import { searchProperties } from '@/lib/properties';

export default async function FeaturedProperties() {
  const { items } = await searchProperties({}, 1, 6);
  const featured = items.filter((p) => p.is_featured);
  const shown = (featured.length ? featured : items).slice(0, 6);

  return (
    <section className='bg-ivory py-16 text-ink lg:py-24' aria-labelledby='featured-title'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <div className='mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end'>
          <div>
            <p className='eyebrow-dark mb-3'>Featured</p>
            <h2 id='featured-title' className='text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-snug'>Exceptional <span className='font-script text-[1.45em] font-normal text-gold-deep'>properties</span></h2>
          </div>
          <Link href='/properties' className='btn-outline-dark self-start sm:self-auto'>View all properties</Link>
        </div>

        {shown.length === 0 ? (
          <div className='rounded-xl border border-ink/10 bg-white/60 px-6 py-14 text-center'>
            <p className='text-base font-medium text-ink/80'>New listings are on their way.</p>
            <p className='mx-auto mt-2 max-w-sm text-sm text-ink/50'>Speak with our team about upcoming opportunities.</p>
          </div>
        ) : (
          <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {shown.map((p) => <li key={p.id}><PropertyCard p={p} /></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
