import Image from 'next/image';

const HOST = (() => {
  try { return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://qoywddoxzgzbzmyrspqi.supabase.co').hostname; }
  catch { return 'qoywddoxzgzbzmyrspqi.supabase.co'; }
})();

type Props = { src: string; alt: string; sizes: string; className?: string; priority?: boolean };

/** Fills its (relatively positioned) parent. Uses Next image optimisation for our own storage; plain img for any other host. */
export default function MediaImage({ src, alt, sizes, className = '', priority = false }: Props) {
  let ours = false;
  try { ours = new URL(src).hostname === HOST; } catch { ours = false; }
  if (ours) return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} className={`absolute inset-0 h-full w-full ${className}`} />;
}
