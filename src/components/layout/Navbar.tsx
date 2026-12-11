'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from '@/components/brand/Logo';

const links = [
  { href: '/', label: 'Home' },
  {
    href: '/properties',
    label: 'Properties',
    children: [
      { href: '/properties', label: 'All Properties' },
      { href: '/luxury', label: 'Luxury' },
      { href: '/industrial', label: 'Industrial' },
      { href: '/property-management', label: 'Property Management' },
      { href: '/services', label: 'Our Services' },
    ],
  },
  { href: '/buy', label: 'Buy' },
  { href: '/rent', label: 'Rent' },
  { href: '/land', label: 'Land' },
  { href: '/commercial', label: 'Commercial' },
  { href: '/investments', label: 'Investments' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-ink/95 py-3 backdrop-blur' : 'bg-transparent py-5'}`}>
        <div className='mx-auto flex max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-12'>
          <Link href='/' aria-label='AURESTONE REALTY home' className='relative z-[60]'><Logo /></Link>

          <nav className='hidden items-center gap-7 xl:flex' aria-label='Primary'>
            {links.map((l) => (
              <div key={l.label} className='group relative'>
                <Link href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`relative font-label text-[0.62rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 hover:text-gold ${isActive(l.href) ? 'text-gold' : 'text-ivory'}`}>
                  {l.label}
                  <span className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-500 ${isActive(l.href) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
                {l.children && (
                  <div className='invisible absolute left-1/2 top-full w-52 -translate-x-1/2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100'>
                    <ul className='rounded-lg border border-ivory/10 bg-ink/95 py-2 backdrop-blur'>
                      {l.children.map((c) => (
                        <li key={c.href}><Link href={c.href} className='block px-5 py-2 text-[0.8rem] text-ivory/80 transition-colors hover:text-gold'>{c.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className='relative z-[60] flex items-center gap-4'>
            <Link href='/contact' className='btn-gold hidden px-5 py-2.5 xl:inline-flex'>Contact Us</Link>
            <button type='button' onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className='flex h-9 w-9 flex-col items-center justify-center gap-1.5 xl:hidden'>
              <span className={`h-px w-6 bg-ivory transition-transform duration-500 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-6 bg-ivory transition-transform duration-500 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 bg-ink transition-[clip-path] duration-700 ease-[cubic-bezier(.76,0,.24,1)] xl:hidden ${open ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]'}`} aria-hidden={!open}>
        <nav className='flex h-full flex-col justify-center gap-0.5 px-6' aria-label='Mobile'>
          {links.map((l, i) => (
            <Link key={l.label} href={l.href} tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${200 + i * 50}ms` : '0ms' }}
              className={`py-1.5 text-2xl font-light transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${isActive(l.href) ? 'text-gold' : 'text-ivory'}`}>
              {l.label}
            </Link>
          ))}
          <Link href='/contact' tabIndex={open ? 0 : -1} className='btn-gold mt-7 self-start'>Contact Us</Link>
        </nav>
      </div>
    </>
  );
}
