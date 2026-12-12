'use server';

import { headers } from 'next/headers';
import { createPublicClient } from '@/lib/supabase/public';
import type { NewsletterState } from '@/lib/newsletter';

// Best-effort, per-instance throttle. Replace with a shared store for strict rate limiting.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 4;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const THANKS = 'Thank you. You are subscribed.';

export async function subscribeNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  if (String(formData.get('company') ?? '').trim() !== '') return { ok: true, message: THANKS };

  const h = await headers();
  const ip = (h.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim();
  if (limited(ip)) return { ok: false, message: 'Too many attempts. Please try again shortly.' };

  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return { ok: false, message: 'Please enter a valid email address.' };

  const supabase = createPublicClient();
  if (!supabase) return { ok: false, message: 'Signup is temporarily unavailable.' };

  const { error } = await supabase.from('newsletter_subscribers').insert({ email, source: 'footer' });
  // 23505 = already subscribed. Treated as success so the form never reveals who is on the list.
  if (error && error.code !== '23505') return { ok: false, message: 'Sorry, we could not subscribe you. Please try again.' };
  return { ok: true, message: THANKS };
}
