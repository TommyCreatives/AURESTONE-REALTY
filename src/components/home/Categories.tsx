import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { image } from '@/lib/media';

const categories = [
  { name: 'Residential', href: '/properties?group=residential', img: 'modern-contemporary-residence' },
  { name: 'Luxury', href: '/luxury', img: 'interior-grand-lobby' },
  { name: 'Commercial', href: '/commercial' },
  { name: 'Land', href: '/land', img: 'aerial-residential-community' },
  { name: 'Industrial', href: '/industrial' },
  { name: 'Hospitality', href: '/properties?group=hospitality', img: 'interior-wood-lounge' },
  { name: 'Mixed-Use', href: '/properties?group=mixed-use' },
  { name: 'Investments', href: '/investments', img: 'waterfront-homes-reflection' },
];

export default function Categories() {
  return (
    <section className='bg-charcoal py-16 lg:py-24' aria-labelledby='cat-title'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <Reveal className='mb-10'>
          <p className='eyebrow mb-3'>Explore by category</p>
          <h2 id='cat-title' className='text-[clamp(1.35rem,2.4vw,1.9rem)] font-light leading-snug'>Every kind of <span className='font-script text-[1.45em] font-normal text-gold'>exceptional</span> property</h2>
        </Reveal>
        <ul className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4'>
          {categories.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 4) * 80}>
                <Link href={c.href} className='group relative block aspect-[4/5] overflow-hidden rounded-lg border border-ivory/10 bg-ink'>
                  {c.img ? (
                    <>
                      <Image src={image(c.img)} alt='' fill sizes='(min-width:1024px) 25vw, 50vw' className='object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105' />
                      <div className='absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent' />
                    </>
                  ) : (
                    <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#26221a_0%,#141210_70%)]' />
                  )}
                  <div className='absolute inset-x-0 bottom-0 p-4 sm:p-5'>
                    <p className='eyebrow mb-1.5'>0{i + 1}</p>
                    <h3 className='text-base font-medium text-ivory transition-colors duration-500 group-hover:text-gold sm:text-lg'>{c.name}</h3>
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
