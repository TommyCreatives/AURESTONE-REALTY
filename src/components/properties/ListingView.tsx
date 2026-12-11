import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import PropertyCard from '@/components/properties/PropertyCard';
import { first, parseFilters, searchProperties, type Filters } from '@/lib/properties';
import { categoryOptions, countryOptions, currencyOptions } from '@/lib/options';

type SP = Record<string, string | string[] | undefined>;
type Props = { basePath: string; title: string; eyebrow: string; intro: string; preset?: Filters; searchParams: SP };

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className='block'>
      <span className='mb-0.5 block text-[0.6rem] font-medium uppercase tracking-[0.14em] text-ink/45'>{label}</span>
      {children}
    </label>
  );
}

export default async function ListingView({ basePath, title, eyebrow, intro, preset = {}, searchParams }: Props) {
  const filters = parseFilters(searchParams, preset);
  const page = Math.max(1, Math.floor(Number(first(searchParams.page))) || 1);
  const perPage = 12;
  const { items, total } = await searchProperties(filters, page, perPage);
  const pages = Math.max(1, Math.ceil(total / perPage));
  const v = (k: string) => first(searchParams[k]) ?? '';

  const link = (p: number) => {
    const q = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, val]) => { const s = first(val); if (k !== 'page' && s) q.set(k, s); });
    if (p > 1) q.set('page', String(p));
    const s = q.toString();
    return s ? `${basePath}?${s}` : basePath;
  };

  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} crumbs={[{ label: 'Home', href: '/' }, { label: title }]} />
      <section className='bg-soft py-10 text-ink lg:py-14'>
        <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
          <form action={basePath} method='get' className='rounded-xl border border-ink/10 bg-white p-5'>
            <div className='grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4'>
              {!preset.types && (
                <L label='Type'><select name='type' defaultValue={v('type')} className='field-light'><option value=''>Any</option><option value='buy'>Buy</option><option value='rent'>Rent</option><option value='lease'>Lease</option><option value='investment'>Investment</option></select></L>
              )}
              <L label='Country'><select name='country' defaultValue={v('country')} className='field-light'><option value=''>Any country</option>{countryOptions.map((c) => <option key={c}>{c}</option>)}</select></L>
              <L label='State or region'><input name='region' defaultValue={v('region')} className='field-light' placeholder='Any region' /></L>
              <L label='City'><input name='city' defaultValue={v('city')} className='field-light' placeholder='Any city' /></L>
              <L label='Neighbourhood'><input name='neighbourhood' defaultValue={v('neighbourhood')} className='field-light' placeholder='Any neighbourhood' /></L>
              {!preset.categories && !preset.groups && (
                <L label='Category'><select name='category' defaultValue={v('category')} className='field-light'><option value=''>All categories</option>{categoryOptions.map(([s, n]) => <option key={s} value={s}>{n}</option>)}</select></L>
              )}
              <L label='Currency'><select name='currency' defaultValue={v('currency')} className='field-light'><option value=''>Any</option>{currencyOptions.map((c) => <option key={c}>{c}</option>)}</select></L>
              <L label='Minimum price'><input name='min' type='number' min='0' defaultValue={v('min')} className='field-light' placeholder='No minimum' /></L>
              <L label='Maximum price'><input name='max' type='number' min='0' defaultValue={v('max')} className='field-light' placeholder='No maximum' /></L>
              <L label='Bedrooms'><select name='beds' defaultValue={v('beds')} className='field-light'><option value=''>Any</option>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+</option>)}</select></L>
              <L label='Bathrooms'><select name='baths' defaultValue={v('baths')} className='field-light'><option value=''>Any</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select></L>
            </div>
            <div className='mt-5 flex flex-wrap items-center gap-3'>
              <button type='submit' className='btn-dark px-6 py-2.5'>Apply filters</button>
              <Link href={basePath} className='text-xs text-ink/55 underline-offset-4 hover:text-gold-deep hover:underline'>Clear all</Link>
            </div>
          </form>

          <p className='mb-6 mt-8 text-sm text-ink/55'>{total} {total === 1 ? 'property' : 'properties'} found. Prices are shown in each listing’s original currency.</p>

          {items.length === 0 ? (
            <div className='rounded-xl border border-ink/10 bg-white/60 px-6 py-16 text-center'>
              <p className='text-base font-medium text-ink/80'>No properties match these filters.</p>
              <p className='mx-auto mt-2 max-w-sm text-sm text-ink/50'>Try widening your search, or <Link href='/contact' className='text-gold-deep underline underline-offset-4'>speak with our team</Link> about off-market opportunities.</p>
            </div>
          ) : (
            <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {items.map((p) => <li key={p.id}><PropertyCard p={p} /></li>)}
            </ul>
          )}

          {pages > 1 && (
            <nav aria-label='Pagination' className='mt-10 flex items-center justify-center gap-4 text-sm'>
              {page > 1 ? <Link href={link(page - 1)} className='btn-outline-dark px-5 py-2'>Previous</Link> : <span />}
              <span className='text-ink/55'>Page {page} of {pages}</span>
              {page < pages ? <Link href={link(page + 1)} className='btn-outline-dark px-5 py-2'>Next</Link> : <span />}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
