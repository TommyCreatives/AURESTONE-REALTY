import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { image } from '@/lib/media';

export default function FinalCTA() {
  return (
    <section className='relative isolate overflow-hidden py-40 lg:py-56' aria-labelledby='cta-title'>
      <Image src={image('interior-classic-living-room')} alt='' fill sizes='100vw' className='-z-10 object-cover' />
      <div className='absolute inset-0 -z-10 bg-ink/75' />
      <Reveal className='mx-auto max-w-4xl px-6 text-center'>
        <p className='eyebrow mb-8'>Property. Elevated.</p>
        <h2 id='cta-title' className='font-serif text-[clamp(2.6rem,7.5vw,6.5rem)] font-light leading-[0.98]'>YOUR NEXT CHAPTER <span className='italic text-gold'>STARTS HERE.</span></h2>
        <p className='mx-auto mt-8 max-w-xl text-lg text-ivory/75'>Discover a better way to buy, sell, invest and experience property.</p>
        <div className='mt-12 flex flex-col justify-center gap-4 sm:flex-row'>
          <Link href='/properties' className='btn-gold'>Explore Properties</Link>
          <Link href='/contact' className='btn-ghost'>Speak With Our Team</Link>
        </div>
      </Reveal>
    </section>
  );
}
