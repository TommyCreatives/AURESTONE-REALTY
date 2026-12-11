import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { image } from '@/lib/media';

export default function FinalCTA() {
  return (
    <section className='relative isolate overflow-hidden py-24 lg:py-36' aria-labelledby='cta-title'>
      <Image src={image('interior-classic-living-room')} alt='' fill sizes='100vw' className='-z-10 object-cover' />
      <div className='absolute inset-0 -z-10 bg-ink/75' />
      <Reveal className='mx-auto max-w-2xl px-5 text-center'>
        <p className='eyebrow mb-5'>Property. Elevated.</p>
        <h2 id='cta-title' className='text-[clamp(1.6rem,3.8vw,3rem)] font-light uppercase leading-[1.1] tracking-tight'>Your next chapter <span className='font-script text-[1.5em] font-normal normal-case text-gold'>starts here.</span></h2>
        <p className='mx-auto mt-5 max-w-md text-sm text-ivory/75 md:text-base'>Discover a better way to buy, sell, invest and experience property.</p>
        <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
          <Link href='/properties' className='btn-gold'>Explore Properties</Link>
          <Link href='/contact' className='btn-ghost'>Speak With Our Team</Link>
        </div>
      </Reveal>
    </section>
  );
}
