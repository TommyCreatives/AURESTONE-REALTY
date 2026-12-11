const BASE =
  (process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://qoywddoxzgzbzmyrspqi.supabase.co') +
  '/storage/v1/object/public/property-media';

/** Optimised, licensed site media stored in Supabase Storage (bucket: property-media). */
export const video = (name: string) => `${BASE}/Videos/${name}.mp4`;
export const image = (name: string) => `${BASE}/Images/${name}.webp`;
