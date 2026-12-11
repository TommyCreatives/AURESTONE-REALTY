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
    <section className='overflow-hidden bg-ink py-16 lg:py-28' aria-labelledby='story-title'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <Reveal>
          <p className='eyebrow mb-5'>Our approach</p>
          <h2 id='story-title' className='max-w-3xl text-[clamp(1.5rem,3.4vw,2.8rem)] font-light uppercase leading-[1.15] tracking-tight text-ivory'>
            The art of finding <span className='font-script text-[1.5em] font-normal normal-case text-gold'>exceptional</span> property.
          </h2>
        </Reveal>

        <div className='mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10'>
          <div className='lg:col-span-5'>
            <ParallaxImage src={image('interior-grand-lobby')} alt='Double-height luxury living space with sculptural chandelier' sizes='(min-width:1024px) 40vw, 100vw' className='aspect-[4/5] w-full rounded-lg' />
          </div>
          <div className='flex flex-col justify-between gap-10 lg:col-span-6 lg:col-start-7 lg:pt-16'>
            <Reveal>
              <p className='max-w-md text-[0.95rem] font-light leading-relaxed text-ivory/85 md:text-base'>
                AURESTONE REALTY treats property as a considered decision, never just a transaction. We guide clients through discovery, acquisition, investment and management with clarity at every stage.
              </p>
            </Reveal>
            <ParallaxImage src={image('modern-contemporary-residence')} alt='Contemporary residence with glass balconies' sizes='(min-width:1024px) 30vw, 80vw' className='aspect-[4/3] w-4/5 self-end rounded-lg' />
          </div>
        </div>

        <dl className='mt-16 grid gap-8 border-t border-ivory/10 pt-10 sm:grid-cols-2 lg:grid-cols-4'>
          {pillars.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100}>
              <dt className='eyebrow mb-3'>0{i + 1} — {t}</dt>
              <dd className='text-[0.82rem] leading-relaxed text-ivory/60'>{d}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
