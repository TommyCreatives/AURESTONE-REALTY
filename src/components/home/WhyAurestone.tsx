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
    <section className='bg-ink py-16 lg:py-24' aria-labelledby='why-title'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <Reveal className='mb-12 max-w-xl'>
          <p className='eyebrow mb-3'>Why AURESTONE</p>
          <h2 id='why-title' className='text-[clamp(1.35rem,2.4vw,1.9rem)] font-light leading-snug'>Standards we hold <span className='font-script text-[1.45em] font-normal text-gold'>ourselves</span> to</h2>
        </Reveal>
        <ul className='grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
          {values.map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={(i % 3) * 100}>
                <div className='border-t border-gold/60 pt-5'>
                  <h3 className='text-base font-medium text-ivory'>{t}</h3>
                  <p className='mt-2 text-[0.82rem] leading-relaxed text-ivory/60'>{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
