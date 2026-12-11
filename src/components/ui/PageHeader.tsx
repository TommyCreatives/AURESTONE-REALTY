import Link from 'next/link';

type Crumb = { label: string; href?: string };
type Props = { eyebrow?: string; title: string; intro?: string; crumbs?: Crumb[] };

export default function PageHeader({ eyebrow, title, intro, crumbs }: Props) {
  return (
    <section className='bg-ink pb-10 pt-28 lg:pb-14 lg:pt-36'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        {crumbs && (
          <nav aria-label='Breadcrumb' className='mb-5 text-[0.7rem] text-ivory/50'>
            <ol className='flex flex-wrap items-center gap-2'>
              {crumbs.map((c, i) => (
                <li key={c.label} className='flex items-center gap-2'>
                  {c.href ? <Link href={c.href} className='transition-colors hover:text-gold'>{c.label}</Link> : <span className='text-ivory/80'>{c.label}</span>}
                  {i < crumbs.length - 1 && <span aria-hidden='true'>/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className='eyebrow mb-3'>{eyebrow}</p>}
        <h1 className='max-w-3xl text-[clamp(1.5rem,3.2vw,2.5rem)] font-light leading-tight text-ivory'>{title}</h1>
        {intro && <p className='mt-4 max-w-xl text-sm leading-relaxed text-ivory/65'>{intro}</p>}
      </div>
    </section>
  );
}
