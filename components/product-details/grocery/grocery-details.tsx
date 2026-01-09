"use client";
import React, { useState } from "react";
import ReactImageMagnify from "react-image-magnify";
import { Button } from "@/components/ui/button";
import ProductCarousel from "@/components/carousel/product-carousel";

const GroceryDetails = () => {
  const [qty, setQty] = useState(1);

  return (
    <div>
      <div className="container py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* LEFT: Zoom Image */}
        <div className="w-full">
          <ReactImageMagnify
            {...{
              smallImage: {
                alt: "Tomato",
                isFluidWidth: true,
                src: "/assets/products/product.png",
              },
              largeImage: {
                src: "/assets/section-image.png",
                width: 1200,
                height: 1200,
              },
              enlargedImageContainerDimensions: {
                width: "170%",
                height: "100%",
              },
            }}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-5">
          <h1 className="text-3xl font-bold text-gray-800">
            Lal Paka Tomato (Red Tomato)
          </h1>

          <p className="text-gray-500">500 gm</p>

          <p className="text-3xl font-bold">৳ 26</p>

          {/* Quantity + Buy */}
          <div className="flex items-center gap-4">
            {/* Qty Box */}
            <div className="flex items-center bg-[#D6F5FA] px-6 py-3 rounded-full gap-6">
              <button
                onClick={() => qty > 1 && setQty(qty - 1)}
                className="text-2xl font-bold text-gray-600"
              >
                –
              </button>

              <span className="text-xl font-semibold">{qty}</span>

              <button
                onClick={() => setQty(qty + 1)}
                className="text-2xl font-bold text-gray-600"
              >
                +
              </button>
            </div>

            {/* Buy Now */}
            <Button className="bg-[#00B9D2] hover:bg-[#00A5BD] text-white px-10 py-6 text-lg rounded-full">
              Buy Now
            </Button>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor amet libero sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales.
          </p>
        </div>
      </div>

      {/* related products  */}
      <div>
        <ProductCarousel
          title="Favorites Items"
          buttonName="See more"
          buttonUrl="#"
          bgColor="#E9F6FF"
        />
      </div>
    </div>
  );
};

export default GroceryDetails;
