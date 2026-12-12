import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { enquiryCategories } from '@/lib/enquiry';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Speak with the AURESTONE REALTY team about buying, selling, renting, investing or managing property.',
  alternates: { canonical: '/contact' },
};

const steps = [
  ['Tell us what you need', 'Share a few details about the property or service you are interested in.'],
  ['We respond personally', 'A member of our team reviews your enquiry and gets back to you.'],
  ['We take it from there', 'Viewings, consultations and next steps, arranged around you.'],
];

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow='Contact' title='Speak with our team' intro='Tell us what you are looking for and we will respond personally.' crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <section className='bg-ink pb-20 lg:pb-28'>
        <div className='mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12'>
          <div className='lg:col-span-5'>
            <h2 className='mb-6 text-lg font-medium text-ivory'>What happens next</h2>
            <ol className='space-y-6'>
              {steps.map(([t, d], i) => (
                <li key={t} className='flex gap-4'>
                  <span className='font-label text-xs tracking-label text-gold'>0{i + 1}</span>
                  <div><p className='text-sm font-medium text-ivory'>{t}</p><p className='mt-1 text-[0.82rem] leading-relaxed text-ivory/55'>{d}</p></div>
                </li>
              ))}
            </ol>
            <p className='mt-10 max-w-sm text-[0.82rem] leading-relaxed text-ivory/50'>We support enquiries for Nigeria, the United Kingdom, the United States and the United Arab Emirates.</p>
          </div>
          <div className='lg:col-span-7'>
            <EnquiryForm tone='dark' defaultCategory='general' options={enquiryCategories} submitLabel='Send message' />
          </div>
        </div>
      </section>
    </>
  );
}
