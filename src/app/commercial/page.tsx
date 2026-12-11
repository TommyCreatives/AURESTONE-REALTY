import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Commercial Properties', description: 'Offices, retail and commercial real estate opportunities.', alternates: { canonical: '/commercial' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/commercial' eyebrow='Commercial' title='Commercial Properties' intro='Offices, retail and mixed commercial opportunities.' preset={{ groups: ['commercial'] }} searchParams={await searchParams} />;
}
