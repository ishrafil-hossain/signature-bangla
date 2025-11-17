import React from "react";
import ProductCard from "../cards/ProductCard";
import SectionHeader from "../headers/SectionHeader";

const FavoriteItems = () => {
  return (
    <div className="p-6 bg-sectionBg">
      <SectionHeader />
      <div className="grid grid-cols-4 gap-4">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </div>
  );
};

export default FavoriteItems;
