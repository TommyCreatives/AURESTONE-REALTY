import Reveal from '@/components/ui/Reveal';

const values = [
  ['Professional Guidance', 'Informed advice at every decision, from first enquiry to final signature.'],
  ['Trusted Relationships', 'Long-term partnerships built on honesty and discretion.'],
  ['Transparent Transactions', 'Clear information on price, process and obligations, with no surprises.'],
  ['Exceptional Service', 'Attentive, responsive support shaped around your needs.'],
  ['Strategic Property Opportunities', 'Opportunities selected for quality, location and long-term value.'],
  ['Client-Focused Experience', 'Your priorities lead the search, never ours.'],
];

export default function WhyAurestone() {
  return (
    <section className='bg-charcoal py-28 lg:py-36' aria-labelledby='why-title'>
      <div className='mx-auto max-w-[1500px] px-6 lg:px-12'>
        <Reveal className='mb-20 max-w-3xl'>
          <p className='eyebrow mb-4'>Why AURESTONE</p>
          <h2 id='why-title' className='font-serif text-[clamp(2.2rem,5vw,4.6rem)] font-light leading-tight'>Standards we hold ourselves to</h2>
        </Reveal>
        <ul className='grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3'>
          {values.map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={(i % 3) * 110}>
                <div className='border-t border-gold/60 pt-6'>
                  <h3 className='font-serif text-2xl text-ivory'>{t}</h3>
                  <p className='mt-3 text-sm leading-relaxed text-ivory/60'>{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
