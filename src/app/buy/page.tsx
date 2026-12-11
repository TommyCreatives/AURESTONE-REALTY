import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Properties for Sale', description: 'Exceptional properties for sale across Nigeria, the UK, the US and the UAE.', alternates: { canonical: '/buy' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/buy' eyebrow='Buy' title='Properties for Sale' intro='Residences, apartments and opportunities available to purchase.' preset={{ types: ['buy'] }} searchParams={await searchParams} />;
}
