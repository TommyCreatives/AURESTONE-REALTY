'use client';

import { useActionState } from 'react';
import { subscribeNewsletter } from '@/app/actions/newsletter';
import type { NewsletterState } from '@/lib/newsletter';

const initial: NewsletterState = { ok: false, message: '' };

export default function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribeNewsletter, initial);
  if (state.ok) return <p className='text-sm text-gold' role='status'>{state.message}</p>;
  return (
    <form action={action} className='w-full max-w-md' noValidate>
      <div className='absolute left-[-9999px]' aria-hidden='true'><label>Company<input type='text' name='company' tabIndex={-1} autoComplete='off' /></label></div>
      <label htmlFor='nl-email' className='sr-only'>Email address</label>
      <div className='flex items-center gap-2 rounded-full border border-ivory/20 p-1 pl-5 focus-within:border-gold'>
        <input id='nl-email' name='email' type='email' autoComplete='email' placeholder='Your email address' className='min-w-0 flex-1 bg-transparent text-sm text-ivory outline-none placeholder:text-ivory/40' required />
        <button type='submit' disabled={pending} className='btn-gold shrink-0 px-5 py-2.5 disabled:opacity-60'>{pending ? 'Sending…' : 'Subscribe'}</button>
      </div>
      {state.message && <p className='mt-2 text-xs text-red-400' role='alert'>{state.message}</p>}
    </form>
  );
}
