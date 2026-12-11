import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import LazyVideo from '@/components/ui/LazyVideo';
import SafeImage from '@/components/ui/SafeImage';
import { image } from '@/lib/media';

type Market = { country: string; currency: string; clip?: string; img?: string };

const markets: Market[] = [
  { country: 'Nigeria', currency: 'NGN', img: 'lagos-ikoyi-aerial-lowres' },
  { country: 'United Kingdom', currency: 'GBP', clip: 'london-skyline-shard' },
  { country: 'United States', currency: 'USD', img: 'new-york-night-skyline' },
  { country: 'United Arab Emirates', currency: 'AED', clip: 'dubai-marina-waterfront' },
];

export default function InternationalReach() {
  return (
    <section className='bg-ink py-28 lg:py-36' aria-labelledby='intl-title'>
      <div className='mx-auto max-w-[1500px] px-6 lg:px-12'>
        <Reveal className='mb-16 max-w-3xl'>
          <p className='eyebrow mb-4'>International reach</p>
          <h2 id='intl-title' className='font-serif text-[clamp(2.2rem,5vw,4.6rem)] font-light leading-tight'>Property across four markets</h2>
          <p className='mt-6 max-w-xl text-ivory/60'>Discover properties in each of our supported markets, with prices shown in their original currency.</p>
        </Reveal>
        <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {markets.map((m, i) => (
            <li key={m.country}>
              <Reveal delay={i * 100}>
                <Link href={`/properties?country=${encodeURIComponent(m.country)}`} className='group relative block aspect-[3/4] overflow-hidden border border-ivory/10 bg-charcoal'>
                  <div className='absolute inset-0'>
                    {m.clip && <LazyVideo name={m.clip} className='h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105' />}
                    {m.img && <SafeImage src={image(m.img)} className='h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105' />}
                    <div className='absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40' />
                  </div>
                  <div className='absolute inset-x-0 bottom-0 p-6'>
                    <p className='eyebrow mb-2'>{m.currency}</p>
                    <h3 className='font-serif text-3xl text-ivory transition-colors group-hover:text-gold'>{m.country}</h3>
                    <span className='mt-4 block h-px w-8 bg-gold transition-all duration-700 group-hover:w-20' />
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
