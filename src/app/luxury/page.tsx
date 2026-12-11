import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = { title: 'Luxury Properties', description: 'Luxury residences, mansions and penthouses.', alternates: { canonical: '/luxury' } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  return <ListingView basePath='/luxury' eyebrow='Luxury' title='Luxury Properties' intro='Mansions, penthouses and exceptional residences.' preset={{ categories: ['luxury-residential', 'mansion', 'penthouse'] }} searchParams={await searchParams} />;
}
