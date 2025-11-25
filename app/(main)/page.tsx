import HeroBanner from "@/components/banner/hero-banner";
import ProductCarousel from "@/components/carousel/product-carousel";
import ProductCarouselBG from "@/components/carousel/product-carousel-bg";
import ImageSection from "@/components/sections/image-section";
import CategorySection from "@/components/home/category-section";
import React from "react";
import HotDealSection from "@/components/sections/hot-deal-section";
import GroceryDetails from "@/components/product-details/grocery/grocery-details";

const page = () => {
  return (
    <div>
      <GroceryDetails/>
      <HeroBanner />
      <CategorySection />
      <ProductCarousel
        title="Favorites Items"
        buttonName="See more"
        buttonUrl="#"
        bgColor="#E9F6FF"
      />
      <HotDealSection />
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
