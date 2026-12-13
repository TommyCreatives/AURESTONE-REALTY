import Link from 'next/link';
import MediaImage from '@/components/ui/MediaImage';
import { formatPrice, sizeLabel, locationLabel, availabilityLabel, typeLabel, type Property } from '@/lib/properties';

export default function PropertyCard({ p }: { p: Property }) {
  const facts = [p.bedrooms != null && `${p.bedrooms} bed`, p.bathrooms != null && `${p.bathrooms} bath`, sizeLabel(p)].filter(Boolean).join('  ·  ');
  return (
    <Link href={`/properties/${p.slug}`} className='group block overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(11,11,11,0.05)]'>
      <div className='relative aspect-[4/3] overflow-hidden bg-charcoal'>
        {p.main_image_url && <MediaImage src={p.main_image_url} alt={p.title} sizes='(min-width:1024px) 400px, (min-width:640px) 45vw, 92vw' className='object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105' />}
        <span className='absolute left-3 top-3 z-10 rounded-full bg-ink/80 px-3 py-1 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold backdrop-blur'>{availabilityLabel(p.availability)}</span>
        {p.is_demo && <span className='absolute right-3 top-3 z-10 rounded-full bg-gold px-3 py-1 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-ink'>Sample listing</span>}
      </div>
      <div className='p-5'>
        <p className='eyebrow-dark mb-1.5'>{typeLabel(p.transaction_type)}{p.property_categories ? ` · ${p.property_categories.name}` : ''}</p>
        <h3 className='text-base font-medium text-ink transition-colors group-hover:text-gold-deep'>{p.title}</h3>
        <p className='mt-1 text-xs text-ink/50'>{locationLabel(p) || p.reference}</p>
        <p className='mt-3 text-sm font-medium text-ink'>{formatPrice(p)}</p>
        {facts && <p className='mt-1.5 text-xs text-ink/50'>{facts}</p>}
      </div>
    </Link>
  );
}
