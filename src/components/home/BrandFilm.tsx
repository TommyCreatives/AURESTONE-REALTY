'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { image, video } from '@/lib/media';

export default function BrandFilm() {
  const box = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const b = box.current;
    const v = vid.current;
    if (!b || !v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute('src')) { v.src = video('villa-pool-exterior'); v.load(); }
          if (!reduce) void v.play().catch(() => undefined);
        } else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(b);
    return () => { io.disconnect(); v.removeEventListener('play', onPlay); v.removeEventListener('pause', onPause); };
  }, []);

  const toggle = () => { const v = vid.current; if (!v) return; if (v.paused) void v.play().catch(() => undefined); else v.pause(); };
  const fullscreen = () => { void vid.current?.requestFullscreen?.(); };

  return (
    <section ref={box} className='relative h-[70svh] min-h-[420px] w-full overflow-hidden bg-ink' aria-label='AURESTONE brand film'>
      <Image src={image('modern-contemporary-residence')} alt='' fill sizes='100vw' className='object-cover' />
      <video ref={vid} muted loop playsInline preload='none' aria-hidden='true' className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${playing ? 'opacity-100' : 'opacity-0'}`} />
      <div className='absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/45' />
      <div className='absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-5 px-5 pb-8 sm:flex-row sm:items-end sm:px-8 lg:px-12'>
        <div>
          <p className='eyebrow mb-3'>The AURESTONE standard</p>
          <p className='max-w-md text-[clamp(1.2rem,2.4vw,1.8rem)] font-light leading-snug text-ivory'>Architecture, light and space, <span className='font-script text-[1.5em] font-normal text-gold'>considered</span> in every detail.</p>
        </div>
        <div className='flex shrink-0 gap-2'>
          <button type='button' onClick={toggle} className='btn-ghost px-5 py-2.5' aria-label={playing ? 'Pause film' : 'Play film'}>{playing ? 'Pause' : 'Play'}</button>
          <button type='button' onClick={fullscreen} className='btn-ghost hidden px-5 py-2.5 sm:inline-flex' aria-label='Full screen'>Full screen</button>
        </div>
      </div>
    </section>
  );
}
