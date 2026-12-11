import FilmHero from '@/components/home/FilmHero';
import PropertySearch from '@/components/home/PropertySearch';
import FeaturedProperties from '@/components/home/FeaturedProperties';
import BrandStory from '@/components/home/BrandStory';
import Categories from '@/components/home/Categories';
import Services from '@/components/home/Services';
import WhyAurestone from '@/components/home/WhyAurestone';
import BrandFilm from '@/components/home/BrandFilm';
import InternationalReach from '@/components/home/InternationalReach';
import FinalCTA from '@/components/home/FinalCTA';

export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <FilmHero />
      <PropertySearch />
      <FeaturedProperties />
      <BrandStory />
      <Categories />
      <Services />
      <WhyAurestone />
      <BrandFilm />
      <InternationalReach />
      <FinalCTA />
    </>
  );
}
