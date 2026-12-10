'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

type Props = { videoUrl?: string; posterUrl?: string };

export default function Hero({ videoUrl, posterUrl }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { gsap.set(el.querySelectorAll('.hero-in'), { opacity: 1 }); return; }

    const ctx = gsap.context(() => {
      const play = () => {
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .fromTo('.hero-bg', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
          .fromTo('.hero-in', { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.14 }, 0.1);
      };
      if (document.documentElement.dataset.preloader === 'done') play();
      else window.addEventListener('ar:preloader-done', play, { once: true });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink pb-24 pt-40 lg:items-center lg:pb-0">
      <div className="hero-bg absolute inset-0">
        {/* Fallback art direction: renders whenever no licensed video/poster is configured or autoplay is blocked. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,#2a2419_0%,#141210_45%,#0B0B0B_80%)]" />
        <div className="absolute inset-y-0 right-[12%] hidden w-px bg-gold/20 lg:block" />
        <div className="absolute inset-y-0 right-[30%] hidden w-px bg-gold/10 lg:block" />
        {posterUrl && <img src={posterUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        {videoUrl && (
          <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={posterUrl} aria-hidden="true">
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/70" />
      </div>

      <div className="relative mx-auto w-full max-w-[1500px] px-6 lg:px-12">
        <p className="hero-in eyebrow mb-8 opacity-0">Property. Elevated.</p>
        <h1 className="font-serif font-light leading-[0.98] text-ivory">
          <span className="hero-in block text-[clamp(2.6rem,7.2vw,6.6rem)] opacity-0">BEYOND PROPERTY.</span>
          <span className="hero-in mt-2 block text-[clamp(1.6rem,4.2vw,3.9rem)] italic text-gold opacity-0">A HIGHER STANDARD OF LIVING.</span>
        </h1>
        <p className="hero-in mt-10 max-w-xl text-base leading-relaxed text-ivory/75 opacity-0 md:text-lg">
          Discover exceptional properties, extraordinary opportunities and a more elevated approach to real estate with AURESTONE REALTY.
        </p>
        <div className="hero-in mt-12 flex flex-col gap-4 opacity-0 sm:flex-row">
          <Link href="/properties" className="btn-gold">Explore Properties</Link>
          <Link href="/about" className="btn-ghost">Discover Aurestone</Link>
        </div>
      </div>

      <div className="hero-in absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 opacity-0 lg:flex" aria-hidden="true">
        <span className="font-label text-[0.55rem] uppercase tracking-[0.4em] text-ivory/50">Scroll</span>
        <span className="scroll-line block h-12 w-px bg-gold" />
      </div>
    </section>
  );
}
