import HeroBanner from "@/components/custom/banner/HeroBanner";
import ProductCarousel from "@/components/custom/carousel/ProductCarousel";
import ProductCarouselBG from "@/components/custom/carousel/ProductCarouselBG";
import ImageSection from "@/components/custom/sections/ImageSection";
import CategorySection from "@/components/custom/home/CategorySection";
import FloatingCart from "@/components/custom/home/FloatingCart";
import React from "react";
import HotDealSection from "@/components/custom/sections/HotDealSection";

const page = () => {
  return (
    <div>
      <HeroBanner />
      <CategorySection />
      <FloatingCart/>
      <ProductCarousel
        title="Favorites Items"
        buttonName="See more"
        buttonUrl="#"
        bgColor="#E9F6FF"
      />
      <HotDealSection/>
      <ImageSection image="/assets/section-image.png" />
      <ProductCarousel
        title="You Might Need"
        buttonName="See more"
        buttonUrl="#"
        bgColor="#E9F6FF"
      />
      <ProductCarouselBG
        title="Popular Item"
        buttonName="See more"
        buttonUrl="#"
        bgImage="/assets/carousel-bg-image.jpg"
      />
      <ProductCarousel
        title="Flash Sale"
        buttonName="See more"
        buttonUrl="#"
        bgColor="#E9F6FF"
      />
      <ProductCarouselBG
        title="More Item"
        buttonName="See more"
        buttonUrl="#"
        bgImage="/assets/carousel-bg-image-2.jpg"
      />
      <ImageSection image="/assets/section-image-2.png" />
    </div>
  );
};

export default page;
