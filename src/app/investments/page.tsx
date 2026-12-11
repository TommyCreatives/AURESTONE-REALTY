import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Investment Opportunities', description: 'Strategic property investment opportunities.', alternates: { canonical: '/investments' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/investments' eyebrow='Investments' title='Investment Opportunities' intro='Strategic opportunities selected for quality, location and long-term value.' preset={{ types: ['investment'] }} searchParams={await searchParams} />;
}
