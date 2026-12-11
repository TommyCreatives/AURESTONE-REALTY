import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Industrial Properties', description: 'Industrial properties and warehouses.', alternates: { canonical: '/industrial' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/industrial' eyebrow='Industrial' title='Industrial Properties' intro='Industrial premises and warehousing.' preset={{ groups: ['industrial'] }} searchParams={await searchParams} />;
}
