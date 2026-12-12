import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import NewsletterForm from '@/components/forms/NewsletterForm';

const col = (title: string, items: { href: string; label: string }[]) => (
  <div>
    <h3 className='eyebrow mb-5'>{title}</h3>
    <ul className='space-y-2.5'>
      {items.map((i) => (
        <li key={i.href + i.label}><Link href={i.href} className='text-[0.82rem] text-ivory/65 transition-colors hover:text-gold'>{i.label}</Link></li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className='border-t border-ivory/10 bg-ink'>
      <div className='mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12'>
        <div className='flex flex-col items-start justify-between gap-6 border-b border-ivory/10 py-12 md:flex-row md:items-center'>
          <div>
            <p className='eyebrow mb-2'>Newsletter</p>
            <p className='max-w-sm text-sm text-ivory/65'>New listings and market insights, delivered occasionally.</p>
          </div>
          <NewsletterForm />
        </div>

        <div className='grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]'>
          <div className='sm:col-span-2 lg:col-span-1'>
            <Logo variant='stacked' className='mb-6 !items-start' />
            <p className='max-w-xs text-[0.82rem] leading-relaxed text-ivory/55'>A full-service real estate agency guiding clients to exceptional properties and opportunities across international markets.</p>
          </div>
          {col('Explore', [{ href: '/properties', label: 'All Properties' }, { href: '/buy', label: 'Buy' }, { href: '/rent', label: 'Rent' }, { href: '/investments', label: 'Investments' }, { href: '/about', label: 'About' }])}
          {col('Categories', [{ href: '/luxury', label: 'Luxury' }, { href: '/land', label: 'Land and Plots' }, { href: '/commercial', label: 'Commercial' }, { href: '/industrial', label: 'Industrial' }])}
          {col('Markets', [{ href: '/locations/nigeria', label: 'Nigeria' }, { href: '/locations/united-kingdom', label: 'United Kingdom' }, { href: '/locations/united-states', label: 'United States' }, { href: '/locations/united-arab-emirates', label: 'United Arab Emirates' }])}
          <div>
            <h3 className='eyebrow mb-5'>Contact</h3>
            <ul className='space-y-2.5 text-[0.82rem] text-ivory/55'>
              <li>Email: to be confirmed</li>
              <li>Phone: to be confirmed</li>
              <li>Offices: to be confirmed</li>
              <li><Link href='/contact' className='text-gold transition-colors hover:text-ivory'>Send an enquiry</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className='border-t border-ivory/10'>
        <div className='mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 text-xs text-ivory/45 sm:flex-row sm:justify-between sm:px-8 lg:px-12'>
          <p>© {new Date().getFullYear()} AURESTONE REALTY. All rights reserved.</p>
          <p className='flex gap-6'>
            <Link href='/privacy-policy' className='hover:text-gold'>Privacy Policy</Link>
            <Link href='/terms' className='hover:text-gold'>Terms and Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
