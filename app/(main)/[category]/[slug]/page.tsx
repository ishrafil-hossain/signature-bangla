import FashionDetails from "@/components/product-details/fashion/fashion-details";
import GroceryDetails from "@/components/product-details/grocery/grocery-details";
import PharmacyDetails from "@/components/product-details/pharmacy/pharmacy-details";
import React from "react";

type Params = {
  params: Promise<{ category: string; slug: string }>;
};

const page = async ({ params }: Params) => {
  const { category, slug } = await params;
  console.log("slug", slug);
  
  if (category === "grocery") {
    return <GroceryDetails />;
  }

  if (category === "fashion") {
    return <FashionDetails />;
  }

  if (category === "pharmacy") {
    return <PharmacyDetails />;
  }

  return <div>Category Not Found</div>;
};

export default page;
