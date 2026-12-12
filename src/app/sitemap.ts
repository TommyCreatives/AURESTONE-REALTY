import type { MetadataRoute } from 'next';
import { createPublicClient } from '@/lib/supabase/public';

const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurestone-realty.vercel.app';
const staticPaths = ['', '/properties', '/buy', '/rent', '/land', '/commercial', '/industrial', '/luxury', '/investments', '/property-management', '/services', '/about', '/contact', '/privacy-policy', '/terms', '/locations/nigeria', '/locations/united-kingdom', '/locations/united-states', '/locations/united-arab-emirates'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({ url: `${site}${p}`, lastModified: now }));
  const supabase = createPublicClient();
  if (!supabase) return entries;
  const res = (await supabase.from('properties').select('slug,updated_at')) as unknown as { data: { slug: string; updated_at: string }[] | null };
  return [...entries, ...(res.data ?? []).map((r) => ({ url: `${site}/properties/${r.slug}`, lastModified: new Date(r.updated_at) }))];
}
