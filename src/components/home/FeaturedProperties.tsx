import Link from 'next/link';
import { createPublicClient } from '@/lib/supabase/public';

type Featured = {
  id: string; slug: string; title: string; reference: string;
  price: number | null; currency: string; price_on_request: boolean;
  bedrooms: number | null; bathrooms: number | null;
  size_value: number | null; size_unit: string;
  availability: string; main_image_url: string | null; is_demo: boolean; neighbourhood: string | null;
};

const unitLabel: Record<string, string> = { sqm: 'm²', sqft: 'sq ft', acre: 'acres', hectare: 'ha' };

function price(p: Featured) {
  if (p.price_on_request || p.price == null) return 'Price on request';
  try { return new Intl.NumberFormat('en', { style: 'currency', currency: p.currency, maximumFractionDigits: 0 }).format(p.price); }
  catch { return `${p.currency} ${p.price}`; }
}

async function load(): Promise<Featured[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('properties')
    .select('id,slug,title,reference,price,currency,price_on_request,bedrooms,bathrooms,size_value,size_unit,availability,main_image_url,is_demo,neighbourhood')
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(6);
  if (error || !data) return [];
  return data as Featured[];
}

export default async function FeaturedProperties() {
  const items = await load();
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

        {items.length === 0 ? (
          <div className='rounded-xl border border-ink/10 bg-white/60 px-6 py-14 text-center'>
            <p className='text-base font-medium text-ink/80'>Featured listings will appear here.</p>
            <p className='mx-auto mt-2 max-w-sm text-sm text-ink/50'>Verified properties marked as featured in the admin dashboard are displayed automatically.</p>
          </div>
        ) : (
          <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {items.map((p) => (
              <li key={p.id}>
                <Link href={`/properties/${p.slug}`} className='group block overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(11,11,11,0.05)]'>
                  <div className='relative aspect-[4/3] overflow-hidden bg-charcoal'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.main_image_url && <img src={p.main_image_url} alt={p.title} loading='lazy' className='h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105' />}
                    <span className='absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold backdrop-blur'>{p.availability.replace('_', ' ')}</span>
                    {p.is_demo && <span className='absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-ink'>Sample listing</span>}
                  </div>
                  <div className='p-5'>
                    <p className='eyebrow-dark mb-1.5'>{p.neighbourhood ?? p.reference}</p>
                    <h3 className='text-base font-medium text-ink transition-colors group-hover:text-gold-deep'>{p.title}</h3>
                    <p className='mt-1.5 text-sm font-medium text-ink'>{price(p)}</p>
                    <p className='mt-2 text-xs text-ink/50'>
                      {[p.bedrooms != null && `${p.bedrooms} bed`, p.bathrooms != null && `${p.bathrooms} bath`, p.size_value != null && `${p.size_value} ${unitLabel[p.size_unit] ?? p.size_unit}`].filter(Boolean).join('  ·  ')}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
