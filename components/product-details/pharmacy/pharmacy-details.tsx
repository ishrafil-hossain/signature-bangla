"use client";
import React, { useState } from "react";
import ReactImageMagnify from "react-image-magnify";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/cards/product-card";
import Link from "next/link";

const PharmacyDetails = () => {
  const [qty, setQty] = useState(1);

  return (
    <div>
      <div className="container lg:pt-11 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: Zoom Image */}
        <div>
          {/* image  */}
          <div className="w-full bg-[#0000000A]">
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

          {/* related products  */}
          <div className="mt-6">
            {/* Header */}
            <div className="flex justify-between">
              <p className="text-2xl text-[#001F25] font-medium">
                Similar Product
              </p>
              <Link
                href=""
                className="text-base text-[#FC6604] lg:text-[#001F25] font-medium"
              >
                See more
              </Link>
            </div>
            {/* product list  */}
            <div className="mt-3 grid grid-cols-2 gap-5">
              {Array(10)
                .fill("")
                .map((_, index) => (
                  <div
                    key={index}
                    className="min-w-[140px] bg-white rounded-2xl shadow-sm"
                  >
                    <ProductCard />
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-5">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-gray-800">Napa</h1>
            <p className="pt-2 text-[#00000085] text-sm">500 gm</p>
            <p className="text-[#6B6B6B] text-sm">
              Generic Name: <span className="text-primary">Paracetamol</span>
            </p>
            <p className="text-[#6B6B6B] text-sm">
              Manufacturer: <span className="text-primary">Manufacturer</span>
            </p>
            <p className="text-[#6B6B6B] text-sm">
              Type: <span className="text-primary">Tablets</span>
            </p>
            <p className="text-[#6B6B6B] text-sm">
              Prescription: <span className="text-primary">N/A</span>
            </p>
            <p className="text-3xl font-bold">৳ 26</p>
          </div>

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
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor amet libero sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor amet libero sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor amet libero sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor amet libero sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor amet libero sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PharmacyDetails;
