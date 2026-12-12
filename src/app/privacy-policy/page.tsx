import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'How AURESTONE REALTY collects, uses and protects your personal information.', alternates: { canonical: '/privacy-policy' } };

const sections = [
  ['Information we collect', 'When you make an enquiry we collect your name, email address, phone number, country, message and the property you asked about. If you subscribe to our newsletter we collect your email address.'],
  ['How we use it', 'We use this information to respond to your enquiry, arrange viewings, provide our services and improve our website.'],
  ['Who we share it with', 'We share information only with the team members and service providers (such as hosting and database providers) needed to operate the website and respond to you. We do not sell personal information.'],
  ['Retention', 'We keep enquiry information only as long as needed for the purposes above or as required by law.'],
  ['Your rights', 'Depending on where you live, you may have rights to access, correct or delete your personal information. Use the contact form on this website to make a request.'],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow='Legal' title='Privacy Policy' crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
      <section className='bg-soft py-14 text-ink lg:py-20'>
        <div className='mx-auto max-w-3xl space-y-8 px-5 sm:px-8'>
          {sections.map(([t, d]) => <div key={t}><h2 className='mb-2 text-base font-medium'>{t}</h2><p className='text-sm leading-relaxed text-ink/65'>{d}</p></div>)}
        </div>
      </section>
    </>
  );
}
