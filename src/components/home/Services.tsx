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
    <section className='bg-ink py-28 lg:py-36' aria-labelledby='services-title'>
      <div className='mx-auto grid max-w-[1500px] gap-16 px-6 lg:grid-cols-12 lg:px-12'>
        <Reveal className='lg:col-span-4'>
          <p className='eyebrow mb-4'>Services</p>
          <h2 id='services-title' className='font-serif text-[clamp(2.2rem,4.5vw,4.2rem)] font-light leading-tight'>A complete property partner</h2>
          <Link href='/services' className='btn-ghost mt-10'>All services</Link>
        </Reveal>
        <ul className='border-t border-ivory/10 lg:col-span-7 lg:col-start-6'>
          {services.map(([slug, name, desc], i) => (
            <li key={slug} className='border-b border-ivory/10'>
              <Link href={`/services#${slug}`} className='group flex items-baseline gap-6 py-7 transition-colors hover:bg-charcoal/60 md:gap-10'>
                <span className='font-label text-xs tracking-label text-gold'>0{i + 1}</span>
                <span className='flex-1'>
                  <span className='block font-serif text-2xl text-ivory transition-colors group-hover:text-gold md:text-3xl'>{name}</span>
                  <span className='mt-2 block max-w-md text-sm text-ivory/55'>{desc}</span>
                </span>
                <span aria-hidden='true' className='translate-x-0 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-2 group-hover:opacity-100'>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
