import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/ui/PageHeader';
import Gallery from '@/components/properties/Gallery';
import PropertyCard from '@/components/properties/PropertyCard';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { enquiryCategories } from '@/lib/enquiry';
import { availabilityLabel, fetchProperty, fetchSimilar, formatPrice, locationLabel, sizeLabel, typeLabel } from '@/lib/properties';

export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchProperty(slug);
  if (!data) return { title: 'Property not found' };
  const p = data.property;
  const desc = p.seo_description ?? p.description?.slice(0, 155) ?? `${p.title} — ${locationLabel(p)}`;
  return {
    title: p.seo_title ?? p.title,
    description: desc,
    alternates: { canonical: `/properties/${p.slug}` },
    openGraph: { title: p.seo_title ?? p.title, description: desc, type: 'website', images: p.main_image_url ? [{ url: p.main_image_url }] : undefined },
  };
}

export default async function PropertyPage({ params }: Params) {
  const { slug } = await params;
  const data = await fetchProperty(slug);
  if (!data) notFound();
  const { property: p, images } = data;
  const similar = await fetchSimilar(p);

  const gallery = images.length
    ? images.map((i) => ({ url: i.url, alt: i.alt_text ?? p.title }))
    : p.main_image_url ? [{ url: p.main_image_url, alt: p.title }] : [];

  const specs: [string, string | null][] = [
    ['Reference', p.reference],
    ['Listing', typeLabel(p.transaction_type)],
    ['Category', p.property_categories?.name ?? null],
    ['Bedrooms', p.bedrooms != null ? String(p.bedrooms) : null],
    ['Bathrooms', p.bathrooms != null ? String(p.bathrooms) : null],
    ['Parking', p.parking_spaces != null ? String(p.parking_spaces) : null],
    ['Size', sizeLabel(p)],
    ['Availability', availabilityLabel(p.availability)],
  ];

  const wa = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
  const waLink = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hello, I would like to enquire about ${p.title} (${p.reference}).`)}` : null;
  const hasMap = p.latitude != null && p.longitude != null;
  const mapSrc = hasMap
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${Number(p.longitude) - 0.01}%2C${Number(p.latitude) - 0.01}%2C${Number(p.longitude) + 0.01}%2C${Number(p.latitude) + 0.01}&layer=mapnik&marker=${p.latitude}%2C${p.longitude}`
    : null;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: p.title,
    description: p.description ?? undefined,
    url: `/properties/${p.slug}`,
    image: p.main_image_url ?? undefined,
    offers: p.price != null && !p.price_on_request ? { '@type': 'Offer', price: p.price, priceCurrency: p.currency } : undefined,
  };
  const ldJson = JSON.stringify(ld).split('<').join(String.fromCharCode(92) + 'u003c');

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: ldJson }} />
      <PageHeader
        eyebrow={`${typeLabel(p.transaction_type)}${p.property_categories ? ` · ${p.property_categories.name}` : ''}`}
        title={p.title}
        intro={locationLabel(p) || undefined}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Properties', href: '/properties' }, { label: p.title }]}
      />

      <section className='bg-soft py-10 text-ink lg:py-14'>
        <div className='mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12'>
          <div className='space-y-10 lg:col-span-8'>
            <div className='relative'>
              <Gallery images={gallery} />
              {p.is_demo && <span className='absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-ink'>Sample listing</span>}
            </div>

            {p.description && (
              <div>
                <h2 className='mb-3 text-lg font-medium'>About this property</h2>
                <p className='whitespace-pre-line text-sm leading-relaxed text-ink/70'>{p.description}</p>
              </div>
            )}

            {p.amenities.length > 0 && (
              <div>
                <h2 className='mb-3 text-lg font-medium'>Amenities and features</h2>
                <ul className='flex flex-wrap gap-2'>
                  {p.amenities.map((a) => <li key={a} className='rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs text-ink/70'>{a}</li>)}
                </ul>
              </div>
            )}

            {p.video_url && (
              <div>
                <h2 className='mb-3 text-lg font-medium'>Video tour</h2>
                {p.video_url.endsWith('.mp4')
                  ? <video controls preload='none' poster={p.main_image_url ?? undefined} src={p.video_url} className='w-full rounded-xl bg-ink' />
                  : <a href={p.video_url} target='_blank' rel='noopener noreferrer' className='btn-outline-dark'>Watch video tour</a>}
              </div>
            )}

            {mapSrc && (
              <div>
                <h2 className='mb-3 text-lg font-medium'>Location</h2>
                <iframe title='Property location map' src={mapSrc} loading='lazy' className='h-72 w-full rounded-xl border border-ink/10' />
              </div>
            )}
          </div>

          <aside className='lg:col-span-4'>
            <div className='space-y-6 lg:sticky lg:top-24'>
              <div className='rounded-xl border border-ink/10 bg-white p-6'>
                <p className='eyebrow-dark mb-1.5'>Price</p>
                <p className='text-2xl font-medium'>{formatPrice(p)}</p>
                <p className='mt-1 text-xs text-ink/45'>Asking price in the listing’s original currency.</p>
                <dl className='mt-5 divide-y divide-ink/10 text-sm'>
                  {specs.filter(([, v]) => v).map(([k, v]) => (
                    <div key={k} className='flex justify-between gap-4 py-2'><dt className='text-ink/50'>{k}</dt><dd className='text-right font-medium capitalize'>{v}</dd></div>
                  ))}
                </dl>
              </div>

              <div className='rounded-xl border border-ink/10 bg-white p-6'>
                <h2 className='mb-4 text-base font-medium'>Enquire about this property</h2>
                <EnquiryForm propertyId={p.id} defaultCategory='property_enquiry' options={enquiryCategories.filter(([v]) => v !== 'general')} />
                {waLink && <a href={waLink} target='_blank' rel='noopener noreferrer' className='btn-outline-dark mt-3 w-full'>Enquire on WhatsApp</a>}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {similar.length > 0 && (
        <section className='bg-ivory py-14 text-ink lg:py-20'>
          <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
            <h2 className='mb-8 text-[clamp(1.3rem,2.2vw,1.7rem)] font-medium'>Similar properties</h2>
            <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>{similar.map((s) => <li key={s.id}><PropertyCard p={s} /></li>)}</ul>
            <Link href='/properties' className='btn-outline-dark mt-8'>View all properties</Link>
          </div>
        </section>
      )}
    </>
  );
}
