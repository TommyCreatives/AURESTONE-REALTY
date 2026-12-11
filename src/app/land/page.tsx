import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Land and Plots', description: 'Land and plots with long-term potential.', alternates: { canonical: '/land' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/land' eyebrow='Land' title='Land and Plots' intro='Plots and parcels suited to development and long-term investment.' preset={{ groups: ['land'] }} searchParams={await searchParams} />;
}
