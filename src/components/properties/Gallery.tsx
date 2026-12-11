'use client';

import { useState } from 'react';

type Img = { url: string; alt: string };

export default function Gallery({ images }: { images: Img[] }) {
  const [i, setI] = useState(0);
  if (images.length === 0) {
    return <div className='flex aspect-[16/10] items-center justify-center rounded-xl bg-charcoal text-sm text-ivory/50'>Photography coming soon</div>;
  }
  const go = (d: number) => setI((v) => (v + d + images.length) % images.length);
  return (
    <div>
      <div className='relative aspect-[16/10] overflow-hidden rounded-xl bg-charcoal'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={i} src={images[i].url} alt={images[i].alt} className='h-full w-full object-cover' />
        {images.length > 1 && (
          <>
            <button type='button' onClick={() => go(-1)} aria-label='Previous image' className='absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory backdrop-blur transition-colors hover:bg-gold hover:text-ink'>‹</button>
            <button type='button' onClick={() => go(1)} aria-label='Next image' className='absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory backdrop-blur transition-colors hover:bg-gold hover:text-ink'>›</button>
            <span className='absolute bottom-3 right-3 rounded-full bg-ink/70 px-3 py-1 text-[0.65rem] text-ivory'>{i + 1} / {images.length}</span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className='mt-3 flex gap-2 overflow-x-auto pb-1'>
          {images.map((im, k) => (
            <button key={im.url} type='button' onClick={() => setI(k)} aria-label={`Show image ${k + 1}`} aria-current={k === i} className={`h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-colors ${k === i ? 'border-gold-deep' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={im.url} alt='' loading='lazy' className='h-full w-full object-cover' />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
