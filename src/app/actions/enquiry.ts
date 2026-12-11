'use server';

import { headers } from 'next/headers';
import { createPublicClient } from '@/lib/supabase/public';
import { enquiryCategories, type EnquiryState } from '@/lib/enquiry';

// Best-effort, per-instance throttle. Replace with a shared store (e.g. Upstash) for strict rate limiting.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const txt = (v: FormDataEntryValue | null, max: number) => String(v ?? '').trim().slice(0, max);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never fill this hidden field.
  if (txt(formData.get('company'), 50) !== '') return { ok: true, message: 'Thank you. Our team will be in touch shortly.' };

  const h = await headers();
  const ip = (h.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim();
  if (limited(ip)) return { ok: false, message: 'Too many enquiries from this connection. Please try again in a few minutes.' };

  const full_name = txt(formData.get('full_name'), 120);
  const email = txt(formData.get('email'), 254).toLowerCase();
  const phone = txt(formData.get('phone'), 40);
  const country = txt(formData.get('country'), 80);
  const message = txt(formData.get('message'), 4000);
  const category = txt(formData.get('category'), 40);
  const propertyId = txt(formData.get('property_id'), 40);

  const errors: Record<string, string> = {};
  if (full_name.length < 2) errors.full_name = 'Please enter your full name.';
  if (!EMAIL.test(email)) errors.email = 'Please enter a valid email address.';
  if (message.length < 5) errors.message = 'Please tell us a little more.';
  if (!enquiryCategories.some(([v]) => v === category)) errors.category = 'Please choose an enquiry type.';
  if (Object.keys(errors).length) return { ok: false, message: 'Please check the highlighted fields.', errors };

  const supabase = createPublicClient();
  if (!supabase) return { ok: false, message: 'Enquiries are temporarily unavailable. Please try again shortly.' };

  const { error } = await supabase.from('enquiries').insert({
    full_name, email, phone: phone || null, country: country || null, message, category,
    property_id: UUID.test(propertyId) ? propertyId : null,
  });
  if (error) return { ok: false, message: 'Sorry, we could not send your enquiry. Please try again.' };

  // TODO: email notification once an email provider (e.g. Resend) is configured.
  return { ok: true, message: 'Thank you. Our team will be in touch shortly.' };
}
