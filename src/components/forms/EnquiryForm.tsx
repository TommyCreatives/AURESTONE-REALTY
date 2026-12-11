'use client';

import { useActionState } from 'react';
import { submitEnquiry } from '@/app/actions/enquiry';
import type { EnquiryState } from '@/lib/enquiry';

type Props = {
  tone?: 'light' | 'dark';
  propertyId?: string;
  options: readonly (readonly [string, string])[];
  defaultCategory: string;
  submitLabel?: string;
};

const initial: EnquiryState = { ok: false, message: '' };

export default function EnquiryForm({ tone = 'light', propertyId, options, defaultCategory, submitLabel = 'Send enquiry' }: Props) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const light = tone === 'light';
  const f = light ? 'field-light' : 'field';
  const l = `mb-0.5 block text-[0.6rem] font-medium uppercase tracking-[0.14em] ${light ? 'text-ink/45' : 'text-ivory/50'}`;
  const err = (k: string) => (state.errors?.[k] ? <p className='mt-1 text-xs text-red-500' role='alert'>{state.errors[k]}</p> : null);

  if (state.ok) {
    return <div className={`rounded-lg border p-5 text-sm ${light ? 'border-ink/10 bg-ivory/50 text-ink' : 'border-ivory/15 text-ivory'}`} role='status'>{state.message}</div>;
  }

  return (
    <form action={action} className='space-y-4' noValidate>
      {propertyId && <input type='hidden' name='property_id' value={propertyId} />}
      <div className='absolute left-[-9999px]' aria-hidden='true'>
        <label>Company<input type='text' name='company' tabIndex={-1} autoComplete='off' /></label>
      </div>
      <label className='block'><span className={l}>Full name</span><input name='full_name' autoComplete='name' className={f} required />{err('full_name')}</label>
      <label className='block'><span className={l}>Email</span><input name='email' type='email' autoComplete='email' className={f} required />{err('email')}</label>
      <div className='grid gap-4 sm:grid-cols-2'>
        <label className='block'><span className={l}>Phone</span><input name='phone' type='tel' autoComplete='tel' className={f} /></label>
        <label className='block'><span className={l}>Country</span><input name='country' autoComplete='country-name' className={f} /></label>
      </div>
      <label className='block'><span className={l}>Enquiry type</span>
        <select name='category' defaultValue={defaultCategory} className={f}>{options.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select>{err('category')}</label>
      <label className='block'><span className={l}>Message</span><textarea name='message' rows={4} className={`${f} resize-none`} required />{err('message')}</label>
      {state.message && !state.ok && <p className='text-xs text-red-500' role='alert'>{state.message}</p>}
      <button type='submit' disabled={pending} className={`${light ? 'btn-dark' : 'btn-gold'} w-full disabled:opacity-60`}>{pending ? 'Sending…' : submitLabel}</button>
    </form>
  );
}
