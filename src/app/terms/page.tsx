import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = { title: 'Terms and Conditions', description: 'Terms of use for the AURESTONE REALTY website.', alternates: { canonical: '/terms' } };

const sections = [
  ['Use of this website', 'This website provides general information about properties and services. By using it you agree to these terms.'],
  ['Listings', 'Property details, prices and availability are provided in good faith and may change without notice. Nothing on this website is an offer or a contract. Please confirm all details with our team before making a decision.'],
  ['Prices and currencies', 'Prices are shown in the original currency of each listing. Any converted figures are indicative only.'],
  ['Intellectual property', 'Content on this website belongs to AURESTONE REALTY or its licensors and may not be reproduced without permission.'],
  ['Liability', 'To the extent permitted by law, we are not liable for losses arising from reliance on information on this website.'],
  ['Changes', 'We may update these terms from time to time. Continued use of the website means you accept the updated terms.'],
];

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow='Legal' title='Terms and Conditions' crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms and Conditions' }]} />
      <section className='bg-soft py-14 text-ink lg:py-20'>
        <div className='mx-auto max-w-3xl space-y-8 px-5 sm:px-8'>
          {sections.map(([t, d]) => <div key={t}><h2 className='mb-2 text-base font-medium'>{t}</h2><p className='text-sm leading-relaxed text-ink/65'>{d}</p></div>)}
        </div>
      </section>
    </>
  );
}
