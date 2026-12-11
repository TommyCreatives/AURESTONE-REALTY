import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';

const services = [
  ['property-sales', 'Property Sales', 'Representing exceptional properties to the right buyers.'],
  ['property-acquisition', 'Property Acquisition', 'Sourcing and securing properties aligned with your brief.'],
  ['rentals-and-leasing', 'Rentals and Leasing', 'Residential and commercial lettings, handled with care.'],
  ['land-acquisition', 'Land Acquisition', 'Identifying and verifying plots with long-term potential.'],
  ['commercial-real-estate', 'Commercial Real Estate', 'Offices, retail, industrial and mixed-use opportunities.'],
  ['property-management', 'Property Management', 'Protecting and maintaining the value of your asset.'],
  ['investment-advisory', 'Real Estate Investment Advisory', 'Strategic guidance for building a considered property portfolio.'],
];

export default function Services() {
  return (
    <section className='bg-soft py-16 text-ink lg:py-24' aria-labelledby='services-title'>
      <div className='mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12'>
        <Reveal className='lg:col-span-4'>
          <p className='eyebrow-dark mb-3'>Services</p>
          <h2 id='services-title' className='text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-snug'>A complete <span className='font-script text-[1.45em] font-normal text-gold-deep'>property</span> partner</h2>
          <Link href='/services' className='btn-outline-dark mt-7'>All services</Link>
        </Reveal>
        <ul className='border-t border-ink/10 lg:col-span-7 lg:col-start-6'>
          {services.map(([slug, name, desc], i) => (
            <li key={slug} className='border-b border-ink/10'>
              <Link href={`/services#${slug}`} className='group flex items-baseline gap-4 py-5 transition-colors hover:bg-ivory/60 md:gap-8'>
                <span className='font-label text-[0.65rem] tracking-label text-gold-deep'>0{i + 1}</span>
                <span className='flex-1'>
                  <span className='block text-base font-medium text-ink transition-colors group-hover:text-gold-deep md:text-lg'>{name}</span>
                  <span className='mt-1 block max-w-md text-[0.8rem] text-ink/55'>{desc}</span>
                </span>
                <span aria-hidden='true' className='text-gold-deep opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100'>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
