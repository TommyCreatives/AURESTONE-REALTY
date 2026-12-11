import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { enquiryCategories } from '@/lib/enquiry';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Speak with the AURESTONE REALTY team about buying, selling, renting, investing or managing property.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow='Contact' title='Speak with our team' intro='Tell us what you are looking for and we will respond personally.' crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
      <section className='bg-ink pb-20 lg:pb-28'>
        <div className='mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12'>
          <div className='lg:col-span-5'>
            <h2 className='mb-5 text-lg font-medium text-ivory'>Contact details</h2>
            <ul className='space-y-3 text-sm text-ivory/65'>
              <li>Email: to be confirmed</li>
              <li>Phone: to be confirmed</li>
              <li>Offices: to be confirmed</li>
            </ul>
            <p className='mt-8 max-w-sm text-sm leading-relaxed text-ivory/55'>We support enquiries for Nigeria, the United Kingdom, the United States and the United Arab Emirates.</p>
          </div>
          <div className='lg:col-span-7'>
            <EnquiryForm tone='dark' defaultCategory='general' options={enquiryCategories} submitLabel='Send message' />
          </div>
        </div>
      </section>
    </>
  );
}
