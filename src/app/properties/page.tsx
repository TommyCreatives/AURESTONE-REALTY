import type { Metadata } from 'next';
import ListingView from '@/components/properties/ListingView';

export const metadata: Metadata = {
  title: 'All Properties',
  description: 'Browse verified luxury residential, land, commercial and investment properties across Nigeria, the UK, the US and the UAE.',
  alternates: { canonical: '/properties' },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function PropertiesPage({ searchParams }: Props) {
  return <ListingView basePath='/properties' eyebrow='Properties' title='All Properties' intro='Browse verified listings across our supported markets.' searchParams={await searchParams} />;
}
