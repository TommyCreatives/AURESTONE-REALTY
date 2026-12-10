import Link from 'next/link';
import Logo from '@/components/brand/Logo';

const col = (title: string, items: { href: string; label: string }[]) => (
  <div>
    <h3 className="eyebrow mb-6">{title}</h3>
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i.href + i.label}><Link href={i.href} className="text-sm text-ivory/70 transition-colors hover:text-gold">{i.label}</Link></li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-ink">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr] lg:px-12">
        <div>
          <Logo variant="stacked" className="mb-8" />
          <p className="max-w-xs text-sm leading-relaxed text-ivory/60">A full-service real estate agency guiding clients to exceptional properties and opportunities across international markets.</p>
        </div>
        {col('Explore', [{ href: '/properties', label: 'All Properties' }, { href: '/buy', label: 'Buy' }, { href: '/rent', label: 'Rent' }, { href: '/investments', label: 'Investments' }, { href: '/about', label: 'About' }])}
        {col('Categories', [{ href: '/luxury', label: 'Luxury' }, { href: '/land', label: 'Land and Plots' }, { href: '/commercial', label: 'Commercial' }, { href: '/industrial', label: 'Industrial' }])}
        {col('Services', [{ href: '/services', label: 'Our Services' }, { href: '/property-management', label: 'Property Management' }, { href: '/investments', label: 'Investment Advisory' }])}
        <div>
          <h3 className="eyebrow mb-6">Contact</h3>
          <ul className="space-y-3 text-sm text-ivory/60">
            <li>Email: to be confirmed</li>
            <li>Phone: to be confirmed</li>
            <li>Offices: to be confirmed</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-6 py-8 text-xs text-ivory/50 sm:flex-row sm:justify-between lg:px-12">
          <p>© {new Date().getFullYear()} AURESTONE REALTY. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms and Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
