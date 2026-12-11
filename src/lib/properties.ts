import { createPublicClient } from '@/lib/supabase/public';

export type Property = {
  id: string; reference: string; title: string; slug: string; description: string | null;
  category_id: string | null; country_id: string | null;
  transaction_type: 'buy' | 'rent' | 'lease' | 'investment';
  price: number | null; currency: string; price_on_request: boolean;
  size_value: number | null; size_unit: string;
  bedrooms: number | null; bathrooms: number | null; parking_spaces: number | null;
  amenities: string[]; attributes: Record<string, unknown>;
  main_image_url: string | null; video_url: string | null;
  availability: string; is_featured: boolean; is_demo: boolean;
  neighbourhood: string | null; address: string | null;
  latitude: number | null; longitude: number | null;
  seo_title: string | null; seo_description: string | null;
  property_categories: { name: string; slug: string; group_slug: string } | null;
  countries: { name: string; code: string } | null;
  regions: { name: string } | null;
  cities: { name: string } | null;
};

export type GalleryImage = { id: string; url: string; alt_text: string | null };

export type Filters = {
  types?: string[]; groups?: string[]; categories?: string[];
  group?: string; category?: string; country?: string; region?: string; city?: string; neighbourhood?: string;
  currency?: string; min?: number; max?: number; beds?: number; baths?: number;
};

type SP = Record<string, string | string[] | undefined>;

const COLS = 'id,reference,title,slug,description,category_id,country_id,transaction_type,price,currency,price_on_request,size_value,size_unit,bedrooms,bathrooms,parking_spaces,amenities,attributes,main_image_url,video_url,availability,is_featured,is_demo,neighbourhood,address,latitude,longitude,seo_title,seo_description';
const REL = 'property_categories(name,slug,group_slug),countries(name,code),regions(name),cities(name)';
const TYPES = ['buy', 'rent', 'lease', 'investment'];
const CURRENCIES = ['NGN', 'USD', 'GBP', 'AED', 'EUR'];

export const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const clean = (v: string | undefined, max = 60) => (v ?? '').replace(/[%,()*]/g, ' ').trim().slice(0, max) || undefined;
const num = (v: string | undefined) => { const n = Number(v); return v && Number.isFinite(n) && n >= 0 ? n : undefined; };

export function parseFilters(sp: SP, preset: Filters = {}): Filters {
  const f: Filters = { ...preset };
  const type = first(sp.type);
  if (!preset.types && type && TYPES.includes(type)) f.types = [type];
  f.country = clean(first(sp.country));
  f.region = clean(first(sp.region));
  f.city = clean(first(sp.city));
  f.neighbourhood = clean(first(sp.neighbourhood));
  const cat = clean(first(sp.category));
  if (!preset.categories && cat) f.category = cat;
  const group = clean(first(sp.group));
  if (!preset.groups && group) f.group = group;
  const cur = first(sp.currency);
  if (cur && CURRENCIES.includes(cur)) f.currency = cur;
  f.min = num(first(sp.min));
  f.max = num(first(sp.max));
  f.beds = num(first(sp.beds));
  f.baths = num(first(sp.baths));
  return f;
}

export async function searchProperties(f: Filters, page: number, perPage: number): Promise<{ items: Property[]; total: number }> {
  const supabase = createPublicClient();
  if (!supabase) return { items: [], total: 0 };
  const hasCat = Boolean(f.category || f.group || f.groups?.length || f.categories?.length);
  const sel = `${COLS},${hasCat ? 'property_categories!inner' : 'property_categories'}(name,slug,group_slug),${f.country ? 'countries!inner' : 'countries'}(name,code),${f.region ? 'regions!inner' : 'regions'}(name),${f.city ? 'cities!inner' : 'cities'}(name)`;

  let q = supabase.from('properties').select(sel, { count: 'exact' });
  if (f.types?.length) q = q.in('transaction_type', f.types);
  if (f.groups?.length) q = q.in('property_categories.group_slug', f.groups);
  if (f.categories?.length) q = q.in('property_categories.slug', f.categories);
  if (f.group) q = q.eq('property_categories.group_slug', f.group);
  if (f.category) q = q.eq('property_categories.slug', f.category);
  if (f.country) q = q.ilike('countries.name', f.country);
  if (f.region) q = q.ilike('regions.name', `%${f.region}%`);
  if (f.city) q = q.ilike('cities.name', `%${f.city}%`);
  if (f.neighbourhood) q = q.ilike('neighbourhood', `%${f.neighbourhood}%`);
  if (f.currency) q = q.eq('currency', f.currency);
  if (f.min != null) q = q.gte('price', f.min);
  if (f.max != null) q = q.lte('price', f.max);
  if (f.beds != null) q = q.gte('bedrooms', f.beds);
  if (f.baths != null) q = q.gte('bathrooms', f.baths);

  const from = (page - 1) * perPage;
  const res = (await q
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })
    .range(from, from + perPage - 1)) as unknown as { data: Property[] | null; count: number | null };
  return { items: res.data ?? [], total: res.count ?? 0 };
}

export async function fetchProperty(slug: string): Promise<{ property: Property; images: GalleryImage[] } | null> {
  const supabase = createPublicClient();
  if (!supabase) return null;
  const res = (await supabase.from('properties').select(`${COLS},${REL}`).eq('slug', slug).maybeSingle()) as unknown as { data: Property | null };
  if (!res.data) return null;
  const imgs = (await supabase.from('property_images').select('id,url,alt_text').eq('property_id', res.data.id).order('sort_order')) as unknown as { data: GalleryImage[] | null };
  return { property: res.data, images: imgs.data ?? [] };
}

export async function fetchSimilar(p: Property): Promise<Property[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  let q = supabase.from('properties').select(`${COLS},${REL}`).neq('id', p.id).limit(3);
  if (p.category_id) q = q.eq('category_id', p.category_id);
  const res = (await q) as unknown as { data: Property[] | null };
  return res.data ?? [];
}

export function formatPrice(p: Property): string {
  if (p.price_on_request || p.price == null) return 'Price on request';
  let out: string;
  try { out = new Intl.NumberFormat('en', { style: 'currency', currency: p.currency, maximumFractionDigits: 0 }).format(p.price); }
  catch { out = `${p.currency} ${p.price}`; }
  const period = p.attributes && typeof p.attributes.rent_period === 'string' ? p.attributes.rent_period : null;
  return period && (p.transaction_type === 'rent' || p.transaction_type === 'lease') ? `${out} / ${period}` : out;
}

const units: Record<string, string> = { sqm: 'm²', sqft: 'sq ft', acre: 'acres', hectare: 'ha' };
export const sizeLabel = (p: Property) => (p.size_value != null ? `${p.size_value} ${units[p.size_unit] ?? p.size_unit}` : null);
export const availabilityLabel = (a: string) => a.replace('_', ' ');
export const typeLabel = (t: string) => ({ buy: 'For sale', rent: 'For rent', lease: 'For lease', investment: 'Investment' } as Record<string, string>)[t] ?? t;
export const locationLabel = (p: Property) => [p.neighbourhood, p.cities?.name, p.regions?.name, p.countries?.name].filter(Boolean).join(', ');
