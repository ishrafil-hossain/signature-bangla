import HeroBanner from "@/components/custom/banner/HeroBanner";
import ProductCarousel from "@/components/custom/carousel/ProductCarousel";
import CategorySection from "@/components/custom/home/CategorySection";
import React from "react";

const page = () => {
  return (
    <div className="mb-20">
      <HeroBanner />
      <CategorySection />
      <ProductCarousel />
    </div>
  );
};

export default page;
