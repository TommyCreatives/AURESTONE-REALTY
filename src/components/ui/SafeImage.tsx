'use client';

import { useState } from 'react';

/** Plain image that quietly hides itself if the file is missing (so a not-yet-uploaded asset never shows a broken icon). */
export default function SafeImage({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading='lazy' onError={() => setFailed(true)} className={className} />;
}
