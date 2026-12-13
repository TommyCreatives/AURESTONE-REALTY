'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { image, video } from '@/lib/media';

type Chapter = { clip: string; still?: boolean; title?: string; line?: string };

const chapters: Chapter[] = [
  { clip: 'villa-exterior-golden-hour', still: true },
  { clip: 'villa-facade-stone', still: true, title: 'From discovery…', line: 'Every journey begins with finding the right place.' },
  { clip: 'agent-family-arrival', title: '…to viewing…', line: 'Private viewings, guided by people who know the property.' },
  { clip: 'kitchen-marble-island', still: true, title: '…to the details…', line: 'Every finish and specification understood before you decide.' },
  { clip: 'living-room-pool-view', still: true, title: '…to living…', line: 'Spaces chosen for how you want to live.' },
  { clip: 'agent-family-handover', title: '…to home.', line: 'Property. Elevated.' },
];

export default function FilmHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = conn?.saveData === true;
    const vids = Array.from(el.querySelectorAll<HTMLVideoElement>('video[data-vid]'));
    const n = chapters.length;

    const prefetch = (v?: HTMLVideoElement) => {
      if (!v || saveData) return;
      if (!v.getAttribute('src') && v.dataset.src) { v.preload = 'auto'; v.src = v.dataset.src; v.load(); }
    };
    const ensure = (v: HTMLVideoElement) => {
      if (saveData) return;
      prefetch(v);
      void v.play().catch(() => undefined);
    };

    if (saveData && vids[0]) { vids[0].pause(); vids[0].removeAttribute('src'); vids[0].load(); }
    if (reduce) {
      gsap.set(el.querySelectorAll('.hero-in'), { opacity: 1 });
      vids[0]?.pause();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const counter = el.querySelector<HTMLElement>('[data-count]');
    const total = n - 1 + 0.95;
    let current = -1;
    const timer = window.setTimeout(() => prefetch(vids[1]), 2500);

    const ctx = gsap.context(() => {
      const enter = () => {
        gsap.fromTo('.hero-in', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.14, ease: 'power3.out' });
      };
      if (document.documentElement.dataset.preloader === 'done') enter();
      else window.addEventListener('ar:preloader-done', enter, { once: true });

      const layers = gsap.utils.toArray<HTMLElement>('[data-ch]', el);
      const caps = gsap.utils.toArray<HTMLElement>('[data-cap]', el);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * (n - 1) * (window.innerWidth < 768 ? 0.8 : 1.05))}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const t = self.progress * total;
            const idx = Math.min(n - 1, Math.round(Math.min(t, n - 1)));
            if (idx === current) return;
            current = idx;
            if (counter) counter.textContent = String(idx + 1).padStart(2, '0');
            vids.forEach((v, k) => { if (Math.abs(k - idx) <= 1) ensure(v); else v.pause(); });
          },
        },
      });

      tl.to('.hero-copy', { opacity: 0, y: -40, duration: 0.3 }, 0.05);
      tl.to('[data-hint]', { opacity: 0, duration: 0.2 }, 0.05);

      layers.forEach((layer, i) => {
        if (i === 0) return;
        tl.fromTo(layer, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.35 }, i - 1);
      });

      caps.forEach((cap, idx) => {
        const i = idx + 1;
        const s = i - 1;
        const title = cap.querySelector('[data-captitle]');
        tl.fromTo(cap, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25 }, s + 0.3);
        if (title) tl.fromTo(title, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.4 }, s + 0.3);
        if (i < n - 1) tl.to(cap, { opacity: 0, y: -24, duration: 0.15 }, s + 0.85);
      });

      tl.to({}, { duration: 0.6 }, n - 1 + 0.35);
      tl.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, duration: total }, 0);
    }, el);

    ensure(vids[0]);
    return () => { window.clearTimeout(timer); ctx.revert(); };
  }, []);

  return (
    <section ref={root} className='relative h-[100svh] w-full overflow-hidden bg-ink' aria-label='AURESTONE REALTY introduction film'>
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,#2a2419_0%,#141210_45%,#0B0B0B_80%)]' />

      {chapters.map((c, i) => (
        <div key={c.clip} data-ch className='absolute inset-0' style={{ opacity: i === 0 ? 1 : 0 }}>
          <video
            data-vid
            className='absolute inset-0 h-full w-full object-cover'
            muted loop playsInline aria-hidden='true'
            preload={i === 0 ? 'auto' : 'none'}
            autoPlay={i === 0}
            poster={c.still ? image(c.clip) : undefined}
            src={i === 0 ? video(c.clip) : undefined}
            data-src={video(c.clip)}
          />
          <div className='absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/55' />
        </div>
      ))}

      <div className='hero-copy absolute inset-0 z-10 flex items-end pb-28 pt-32 lg:items-center lg:pb-0'>
        <div className='mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12'>
          <p className='hero-in eyebrow mb-5 opacity-0'>Property. Elevated.</p>
          <h1 className='max-w-xl text-ivory'>
            <span className='hero-in block text-[clamp(1.6rem,3.8vw,3rem)] font-medium leading-[1.1] tracking-tight opacity-0'>BEYOND PROPERTY.</span>
            <span className='hero-in mt-1 block font-script text-[clamp(2rem,4.6vw,3.6rem)] font-normal leading-[1.15] text-gold opacity-0'>A higher standard of living.</span>
          </h1>
          <p className='hero-in mt-6 max-w-md text-[0.85rem] leading-relaxed text-ivory/80 opacity-0 md:text-sm'>
            Discover exceptional properties, extraordinary opportunities and a more elevated approach to real estate with AURESTONE REALTY.
          </p>
          <div className='hero-in mt-8 flex flex-col gap-3 opacity-0 sm:flex-row'>
            <Link href='/properties' className='btn-gold'>Explore Properties</Link>
            <Link href='/about' className='btn-ghost'>Discover Aurestone</Link>
          </div>
        </div>
      </div>

      {chapters.slice(1).map((c, idx) => {
        const last = idx === chapters.length - 2;
        return (
          <div key={c.clip} data-cap className='pointer-events-none absolute inset-x-0 bottom-24 z-10 opacity-0 lg:bottom-28'>
            <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
              <p data-captitle className='font-script text-[clamp(2.4rem,6.4vw,4.8rem)] font-normal leading-none text-gold' style={{ clipPath: 'inset(0 100% 0 0)' }}>{c.title}</p>
              <p className='mt-3 max-w-sm text-[0.85rem] text-ivory/85 md:text-sm'>{c.line}</p>
              {last && (
                <div className='pointer-events-auto mt-6 flex flex-col gap-3 sm:flex-row'>
                  <Link href='/properties' className='btn-gold'>Explore Properties</Link>
                  <Link href='/contact' className='btn-ghost'>Speak With Our Team</Link>
                </div>
              )}
            </div>
          </div>
        );
      })}

      <div className='absolute bottom-6 left-5 z-20 flex items-center gap-3 font-label text-[0.6rem] tracking-label text-ivory/70 sm:left-8 lg:left-12'>
        <span data-count className='text-gold'>01</span>
        <span>/ {String(chapters.length).padStart(2, '0')}</span>
        <span className='relative block h-px w-20 bg-ivory/25 sm:w-32'>
          <span data-progress className='absolute inset-0 origin-left bg-gold' style={{ transform: 'scaleX(0)' }} />
        </span>
      </div>

      <div data-hint className='absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex' aria-hidden='true'>
        <svg viewBox='0 0 40 40' className='h-7 w-7 text-gold' fill='none' stroke='currentColor' strokeWidth='1'>
          <circle cx='20' cy='20' r='17' />
          <path d='M20 7 L24 20 L20 33 L16 20 Z' />
          <circle cx='20' cy='20' r='1.5' fill='currentColor' />
        </svg>
        <span className='font-label text-[0.52rem] uppercase tracking-[0.35em] text-ivory/70'>Scroll to explore</span>
      </div>
    </section>
  );
}
