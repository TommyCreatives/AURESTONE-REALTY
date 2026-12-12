import Link from 'next/link';

export default function NotFound() {
  return (
    <section className='flex min-h-[80svh] items-center bg-ink px-5 pb-20 pt-32 sm:px-8 lg:px-12'>
      <div className='mx-auto w-full max-w-[1240px]'>
        <p className='eyebrow mb-4'>Error 404</p>
        <h1 className='max-w-xl text-[clamp(1.6rem,3.8vw,3rem)] font-light leading-[1.1] text-ivory'>This page has <span className='font-script text-[1.5em] font-normal text-gold'>moved on.</span></h1>
        <p className='mt-5 max-w-md text-sm text-ivory/65'>The page you are looking for may have been moved, sold or never existed. Let us help you find what you need.</p>
        <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
          <Link href='/properties' className='btn-gold'>Explore Properties</Link>
          <Link href='/' className='btn-ghost'>Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
