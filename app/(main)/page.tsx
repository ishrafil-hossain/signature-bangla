import HeroBanner from "@/components/custom/banner/HeroBanner";
import CategorySection from "@/components/custom/home/CategorySection";
import FavoriteItems from "@/components/custom/sections/FavoriteItems";
import React from "react";

const page = () => {
  return (
    <div className="mb-20">
      <HeroBanner />
      <CategorySection />
      <FavoriteItems />
    </div>
  );
};

export default page;
