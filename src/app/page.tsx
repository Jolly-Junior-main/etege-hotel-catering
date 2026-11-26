import { getCateringPackages, getGallery, getTestimonials, getRooms } from "@/lib/storage/store";
import { HeroSection } from "@/components/home/HeroSection";
import { TwoWorldsSection } from "@/components/home/TwoWorldsSection";
import { TraditionIntro } from "@/components/home/TraditionIntro";
import { CulinaryShowcase } from "@/components/home/CulinaryShowcase";
import { FeaturedRoomsSection } from "@/components/home/FeaturedRoomsSection";
import { CateringHighlights } from "@/components/home/CateringHighlights";
import { ExperienceShowcase } from "@/components/home/ExperienceShowcase";
import { WhyChooseEtege } from "@/components/home/WhyChooseEtege";
import { HomeGalleryPreview } from "@/components/home/HomeGalleryPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BranchLocationsSection } from "@/components/home/BranchLocationsSection";
import { SplitCTASection } from "@/components/home/SplitCTASection";

export default async function HomePage() {
  const [packages, gallery, testimonials, rooms] = await Promise.all([
    getCateringPackages(),
    getGallery(),
    getTestimonials(),
    getRooms(),
  ]);

  return (
    <>
      <HeroSection />
      <TwoWorldsSection />
      <TraditionIntro />
      <CulinaryShowcase />
      <FeaturedRoomsSection rooms={rooms} />
      <CateringHighlights packages={packages} />
      <ExperienceShowcase />
      <WhyChooseEtege />
      <HomeGalleryPreview gallery={gallery} />
      <TestimonialsSection testimonials={testimonials} />
      <BranchLocationsSection />
      <SplitCTASection />
    </>
  );
}
