import ParallaxImage from '@/components/ui/ParallaxImage';
import Reveal from '@/components/ui/Reveal';
import { image } from '@/lib/media';

const pillars = [
  ['Discovery', 'We start by understanding what you are looking for, then present properties that genuinely fit.'],
  ['Acquisition', 'Clear guidance from first viewing to completion, with every step explained.'],
  ['Investment', 'Strategic opportunities assessed with care, across residential, land and commercial.'],
  ['Management', 'Attentive stewardship that protects and maintains the value of your property.'],
];

export default function BrandStory() {
  return (
    <section className='overflow-hidden bg-ink py-28 lg:py-40' aria-labelledby='story-title'>
      <div className='mx-auto max-w-[1500px] px-6 lg:px-12'>
        <Reveal>
          <p className='eyebrow mb-8'>Our approach</p>
          <h2 id='story-title' className='max-w-5xl font-serif text-[clamp(2.6rem,8vw,7.5rem)] font-light leading-[0.95] text-ivory'>
            THE ART OF FINDING <span className='italic text-gold'>EXCEPTIONAL</span> PROPERTY.
          </h2>
        </Reveal>

        <div className='mt-20 grid gap-16 lg:mt-28 lg:grid-cols-12 lg:gap-10'>
          <div className='lg:col-span-5'>
            <ParallaxImage src={image('interior-grand-lobby')} alt='Double-height luxury living space with sculptural chandelier' sizes='(min-width:1024px) 40vw, 100vw' className='aspect-[3/4] w-full' />
          </div>
          <div className='flex flex-col justify-between gap-16 lg:col-span-6 lg:col-start-7 lg:pt-24'>
            <Reveal>
              <p className='max-w-xl font-serif text-2xl font-light leading-relaxed text-ivory/90 md:text-3xl'>
                AURESTONE REALTY treats property as a considered decision, never just a transaction. We guide clients through discovery, acquisition, investment and management with clarity at every stage.
              </p>
            </Reveal>
            <ParallaxImage src={image('modern-contemporary-residence')} alt='Contemporary residence with glass balconies' sizes='(min-width:1024px) 30vw, 80vw' className='aspect-[4/3] w-4/5 self-end' />
          </div>
        </div>

        <dl className='mt-24 grid gap-10 border-t border-ivory/10 pt-12 sm:grid-cols-2 lg:grid-cols-4'>
          {pillars.map(([t, d], i) => (
            <Reveal key={t} delay={i * 120}>
              <dt className='eyebrow mb-4'>0{i + 1} — {t}</dt>
              <dd className='text-sm leading-relaxed text-ivory/65'>{d}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
