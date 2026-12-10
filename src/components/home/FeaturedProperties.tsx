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
    <section className="bg-ink py-24 lg:py-32" aria-labelledby="featured-title">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4">Featured</p>
            <h2 id="featured-title" className="font-serif text-[clamp(2rem,4.5vw,4rem)] font-light leading-tight">Exceptional properties</h2>
          </div>
          <Link href="/properties" className="btn-ghost self-start sm:self-auto">View all properties</Link>
        </div>

        {items.length === 0 ? (
          <div className="border border-ivory/10 px-8 py-20 text-center">
            <p className="font-serif text-2xl text-ivory/80">Featured listings will appear here.</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-ivory/50">Verified properties marked as featured in the admin dashboard are displayed automatically.</p>
          </div>
        ) : (
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <li key={p.id}>
                <Link href={`/properties/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
                    {p.main_image_url && <img src={p.main_image_url} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />}
                    <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 font-label text-[0.6rem] uppercase tracking-label text-gold backdrop-blur">{p.availability.replace('_', ' ')}</span>
                    {p.is_demo && <span className="absolute right-4 top-4 bg-gold px-3 py-1.5 font-label text-[0.6rem] uppercase tracking-label text-ink">Sample listing</span>}
                  </div>
                  <div className="pt-6">
                    <p className="eyebrow mb-2">{p.neighbourhood ?? p.reference}</p>
                    <h3 className="font-serif text-2xl transition-colors group-hover:text-gold">{p.title}</h3>
                    <p className="mt-2 text-lg text-ivory">{price(p)}</p>
                    <p className="mt-3 text-sm text-ivory/55">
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
