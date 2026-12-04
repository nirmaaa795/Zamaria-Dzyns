import React from "react";
import { commerce } from "../lib/commerce";
import { HeroSection } from "../components/home/HeroSection";
import { CategoriesCarousel } from "../components/carousels/CategoriesCarousel";
import { BestsellersCarousel } from "../components/carousels/BestsellersCarousel";
import { OccasionCarousel } from "../components/carousels/OccasionCarousel";
import { CinematicBannerSection } from "../components/home/CinematicBannerSection";
import { SareeEditCarousel } from "../components/carousels/SareeEditCarousel";
import { BrandBenefitsSection } from "../components/home/BrandBenefitsSection";
import { JewelleryShowcaseSection } from "../components/home/JewelleryShowcaseSection";
import { ContactSection } from "../components/home/ContactSection";

export const revalidate = 60;

export default async function HomePage() {
  const { products } = await commerce.getProducts({ limit: 20 });

  return (
    <>
      {/* 03 — First Hero Image */}
      <HeroSection />

      {/* 04 — All Categories Carousel */}
      <CategoriesCarousel />

      {/* 05 — Bestsellers Product Carousel */}
      <BestsellersCarousel products={products} />

      {/* 06 — Shop by Occasion Carousel */}
      <OccasionCarousel />

      {/* 07 — Second Hero Image (Cinematic Full-Width) */}
      <CinematicBannerSection />

      {/* 08 — Shop by Saree Type Carousel */}
      <SareeEditCarousel />

      {/* 09 — Icons with Text (Brand Benefits) */}
      <BrandBenefitsSection />

      {/* 10 — Two Jewellery Types (Editorial Showcase) */}
      <JewelleryShowcaseSection />

      {/* 11 — Contact Section */}
      <ContactSection />
    </>
  );
}
