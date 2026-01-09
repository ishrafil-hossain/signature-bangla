import ProductCarousel from "@/components/carousel/product-carousel";
import React from "react";

type Params = {
  params: Promise<{ category: string }>;
};

const page = async ({ params }: Params) => {
  const { category } = await params;

  console.log("category: ", category);

  return (
    <div className="">
      <ProductCarousel
        title="Favorites Items"
        buttonName="See more"
        buttonUrl="#"
        bgColor="#E9F6FF"
      />

      <ProductCarousel
        title="Popular Items"
        buttonName="See more"
        buttonUrl="#"
        bgColor="#E9F6FF"
        showHeader={false}
      />
    </div>
  );
};

export default page;
