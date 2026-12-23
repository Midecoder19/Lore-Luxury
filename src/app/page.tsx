"use client";

import { AnnouncementBar } from "@/components/homepage/announcement-bar";
import { HeroSection } from "@/components/homepage/hero-section";
import { FeaturedCollections } from "@/components/homepage/featured-collections";
import { BestsellingProducts } from "@/components/homepage/bestselling-products";
import { WhyChooseUs } from "@/components/homepage/why-choose-us";
import { PromotionalSection } from "@/components/homepage/promotional-section";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { Testimonials } from "@/components/homepage/testimonials";
import { InstagramSection } from "@/components/homepage/instagram-section";
import { NewsletterSection } from "@/components/homepage/newsletter-section";
import { useDemoStore } from "@/hooks/use-demo-store";

export default function HomePage() {
  const { database } = useDemoStore();

  return (
    <div className="min-h-screen bg-ivory">
      {database.settings.announcementBar && (
        <AnnouncementBar settings={{ announcementBar: database.settings.announcementBar }} />
      )}
      <HeroSection
        headline={database.settings.homepageContent.heroHeadline}
        description={database.settings.homepageContent.heroDescription}
      />
      <FeaturedCollections />
      <BestsellingProducts products={database.products.filter((product) => product.isPublished && product.isBestSeller).slice(0, 4)} />
      <WhyChooseUs />
      <PromotionalSection />
      <NewArrivals products={database.products.filter((product) => product.isPublished).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3)} />
      <Testimonials />
      <InstagramSection />
      <NewsletterSection />
    </div>
  );
}
