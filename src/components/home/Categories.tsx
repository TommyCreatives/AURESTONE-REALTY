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
    <section className='bg-charcoal py-28 lg:py-36' aria-labelledby='cat-title'>
      <div className='mx-auto max-w-[1500px] px-6 lg:px-12'>
        <Reveal className='mb-16'>
          <p className='eyebrow mb-4'>Explore by category</p>
          <h2 id='cat-title' className='font-serif text-[clamp(2rem,4.5vw,4rem)] font-light leading-tight'>Every kind of exceptional property</h2>
        </Reveal>
        <ul className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {categories.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 4) * 90}>
                <Link href={c.href} className='group relative block aspect-[4/5] overflow-hidden border border-ivory/10 bg-ink'>
                  {c.img ? (
                    <>
                      <Image src={image(c.img)} alt='' fill sizes='(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw' className='object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105' />
                      <div className='absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent' />
                    </>
                  ) : (
                    <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#26221a_0%,#141210_70%)]' />
                  )}
                  <div className='absolute inset-x-0 bottom-0 p-6'>
                    <p className='eyebrow mb-2'>0{i + 1}</p>
                    <h3 className='font-serif text-3xl text-ivory transition-colors duration-500 group-hover:text-gold'>{c.name}</h3>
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
