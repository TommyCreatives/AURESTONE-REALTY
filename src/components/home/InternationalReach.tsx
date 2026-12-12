import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import LazyVideo from '@/components/ui/LazyVideo';
import SafeImage from '@/components/ui/SafeImage';
import { image } from '@/lib/media';

type Market = { slug: string; country: string; currency: string; clip?: string; img?: string };

const markets: Market[] = [
  { slug: 'nigeria', country: 'Nigeria', currency: 'NGN', img: 'lagos-ikoyi-aerial-lowres' },
  { slug: 'united-kingdom', country: 'United Kingdom', currency: 'GBP', clip: 'london-skyline-shard' },
  { slug: 'united-states', country: 'United States', currency: 'USD', img: 'new-york-night-skyline' },
  { slug: 'united-arab-emirates', country: 'United Arab Emirates', currency: 'AED', clip: 'dubai-marina-waterfront' },
];

export default function InternationalReach() {
  return (
    <section className='bg-ivory py-16 text-ink lg:py-24' aria-labelledby='intl-title'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <Reveal className='mb-10 max-w-xl'>
          <p className='eyebrow-dark mb-3'>International reach</p>
          <h2 id='intl-title' className='text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-snug'>Property across <span className='font-script text-[1.45em] font-normal text-gold-deep'>four</span> markets</h2>
          <p className='mt-3 text-sm text-ink/55'>Discover properties in each supported market, with prices shown in their original currency.</p>
        </Reveal>
        <ul className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {markets.map((m, i) => (
            <li key={m.slug}>
              <Reveal delay={i * 90}>
                <Link href={`/locations/${m.slug}`} className='group relative block aspect-[3/4] overflow-hidden rounded-lg bg-charcoal'>
                  <div className='absolute inset-0'>
                    {m.clip && <LazyVideo name={m.clip} className='h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105' />}
                    {m.img && <SafeImage src={image(m.img)} className='h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105' />}
                    <div className='absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/35' />
                  </div>
                  <div className='absolute inset-x-0 bottom-0 p-4 sm:p-5'>
                    <p className='eyebrow mb-1.5'>{m.currency}</p>
                    <h3 className='text-base font-medium text-ivory transition-colors group-hover:text-gold sm:text-lg'>{m.country}</h3>
                    <span className='mt-3 block h-px w-6 bg-gold transition-all duration-700 group-hover:w-14' />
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
