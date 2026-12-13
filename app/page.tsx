export const dynamic = 'force-dynamic';

import Hero from '@/components/home/Hero';
import StatsBar from '@/components/home/StatsBar';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import CustomOrderBand from '@/components/home/CustomOrderBand';
import BusinessBand from '@/components/home/BusinessBand';
import ProcessSteps from '@/components/home/ProcessSteps';
import GalleryTeaser from '@/components/home/GalleryTeaser';
import VeteranStory from '@/components/home/VeteranStory';
import ReviewsSection from '@/components/home/ReviewsSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <BusinessBand />
      <FeaturedProducts />
      <CustomOrderBand />
      <ProcessSteps />
      <GalleryTeaser />
      <VeteranStory />
      <ReviewsSection />
    </>
  );
}
