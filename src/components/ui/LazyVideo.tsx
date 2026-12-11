'use client';

import { useEffect, useRef } from 'react';
import { video } from '@/lib/media';

/** Loads only when near the viewport. Shows its first frame, plays on hover (or when mostly visible on touch devices). */
export default function LazyVideo({ name, className = '' }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hover = window.matchMedia('(hover: hover)').matches;
    const card = v.parentElement ?? v;
    const play = () => { if (!reduce) void v.play().catch(() => undefined); };
    const stop = () => v.pause();

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !v.getAttribute('src')) { v.src = `${video(name)}#t=0.1`; v.load(); }
        if (!hover) { if (e.isIntersecting && e.intersectionRatio > 0.6) play(); else stop(); }
      },
      { threshold: [0, 0.6], rootMargin: '200px' },
    );
    io.observe(card);
    if (hover) { card.addEventListener('pointerenter', play); card.addEventListener('pointerleave', stop); }
    return () => { io.disconnect(); card.removeEventListener('pointerenter', play); card.removeEventListener('pointerleave', stop); };
  }, [name]);

  return <video ref={ref} muted loop playsInline preload='metadata' aria-hidden='true' className={className} />;
}
