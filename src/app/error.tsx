'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className='flex min-h-[80svh] items-center bg-ink px-5 pb-20 pt-32 sm:px-8 lg:px-12'>
      <div className='mx-auto w-full max-w-[1240px]'>
        <p className='eyebrow mb-4'>Something went wrong</p>
        <h1 className='max-w-xl text-[clamp(1.6rem,3.8vw,3rem)] font-light leading-[1.1] text-ivory'>We hit an <span className='font-script text-[1.5em] font-normal text-gold'>unexpected</span> problem.</h1>
        <p className='mt-5 max-w-md text-sm text-ivory/65'>Please try again. If the problem continues, contact our team and we will help.</p>
        <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
          <button type='button' onClick={reset} className='btn-gold'>Try again</button>
          <a href='/contact' className='btn-ghost'>Contact us</a>
        </div>
      </div>
    </section>
  );
}
