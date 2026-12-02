import { SEO } from '../components/common/SEO'
import { PageTransition } from '../components/animations/PageTransition'
import { HeroSection } from '../components/home/HeroSection'
import { InfoStripSection } from '../components/home/InfoStripSection'
import { WelcomeSection } from '../components/home/WelcomeSection'
import { MenuShowcaseSection } from '../components/home/MenuShowcaseSection'
import { BakeryFavouritesSection } from '../components/home/BakeryFavouritesSection'
import { BreakfastSection } from '../components/home/BreakfastSection'
import { LunchSection } from '../components/home/LunchSection'
import { CoffeeExperienceSection } from '../components/home/CoffeeExperienceSection'
import { ServicesPreviewSection } from '../components/home/ServicesPreviewSection'
import { TakeawaySection } from '../components/home/TakeawaySection'
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection'
import { HeritageSection } from '../components/home/HeritageSection'
import { GalleryPreviewSection } from '../components/home/GalleryPreviewSection'
import { ReviewsSection } from '../components/home/ReviewsSection'
import { FindUsSection } from '../components/home/FindUsSection'
import { FinalCtaSection } from '../components/home/FinalCtaSection'

export default function Home() {
  return (
    <PageTransition>
      <SEO
        title="The Cornish Kitchen | Bakery & Café in Moonta Bay, South Australia"
        description="Visit The Cornish Kitchen in Moonta Bay for delicious pies, sausage rolls, pasties, breakfast, fresh sandwiches, quality coffee and takeaway food."
        path="/"
        includeLocalBusinessSchema
      />
      <HeroSection />
      <InfoStripSection />
      <WelcomeSection />
      <MenuShowcaseSection />
      <BakeryFavouritesSection />
      <BreakfastSection />
      <LunchSection />
      <CoffeeExperienceSection />
      <ServicesPreviewSection />
      <TakeawaySection />
      <WhyChooseUsSection />
      <HeritageSection />
      <GalleryPreviewSection />
      <ReviewsSection />
      <FindUsSection />
      <FinalCtaSection />
    </PageTransition>
  )
}
