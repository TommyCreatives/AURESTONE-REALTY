import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Properties to Rent and Lease', description: 'Residential and commercial properties to rent or lease.', alternates: { canonical: '/rent' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/rent' eyebrow='Rent and lease' title='Properties to Rent' intro='Residential and commercial properties available to rent or lease.' preset={{ types: ['rent', 'lease'] }} searchParams={await searchParams} />;
}
