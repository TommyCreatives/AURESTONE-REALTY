'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = { src: string; alt: string; sizes: string; className?: string; priority?: boolean };

export default function ParallaxImage({ src, alt, sizes, className = '', priority = false }: Props) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector('img'),
        { yPercent: -7 },
        { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className={`relative overflow-hidden bg-charcoal ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className='scale-[1.16] object-cover' />
    </div>
  );
}
