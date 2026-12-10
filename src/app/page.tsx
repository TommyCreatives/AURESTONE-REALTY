import Hero from '@/components/home/Hero';
import PropertySearch from '@/components/home/PropertySearch';
import FeaturedProperties from '@/components/home/FeaturedProperties';

export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <Hero
        videoUrl={process.env.NEXT_PUBLIC_HERO_VIDEO_URL || undefined}
        posterUrl={process.env.NEXT_PUBLIC_HERO_POSTER_URL || undefined}
      />
      <PropertySearch />
      <FeaturedProperties />
    </>
  );
}
