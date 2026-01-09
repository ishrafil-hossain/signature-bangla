/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import ReactImageMagnify from "react-image-magnify";
import ProductCarousel from "@/components/carousel/product-carousel";

const FashionDetails = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  const images = [
    "/assets/categories/chocolate.png",
    "/assets/categories/cookies.png",
    "/assets/categories/fruits.png",
    "/assets/categories/milk.png",
  ];

  return (
    <div>
      <div className="container w-full grid grid-cols-1 lg:grid-cols-2 gap-10 py-10">
        {/* Left Side */}
        <div>
          {/* Main Image with Zoom */}
          <div className="full">
            <ReactImageMagnify
              {...{
                smallImage: {
                  alt: "Tomato",
                  width: 500,
                  height: 400,
                  src: images[activeImage],
                },
                largeImage: {
                  src: images[activeImage],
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

          {/* Thumbnail Images */}
          <div className="flex items-center gap-4 mt-6">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImage(i)}
                className={`w-24 h-24 rounded-md cursor-pointer border ${
                  activeImage === i ? "border-black" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div>
          <h2 className="text-2xl font-bold">Lal Paka Tomato (Read Tomato)</h2>
          <p className="mt-6 text-2xl font-semibold">৳ 26</p>

          {/* Size */}
          <h3 className="mt-6 text-[#6B6B6B] font-semibold mb-2">
            Product Size
          </h3>
          <div className="flex items-center gap-3">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                className="w-8 h-8 text-sm hover:text-white rounded-full border border-[#DBDBDB] flex items-center justify-center bg-white hover:bg-primary transition-colors duration-300"
              >
                {size}
              </button>
            ))}
          </div>

          {/* Color */}
          <h3 className="mt-6 text-[#6B6B6B] font-semibold mb-2">
            Choose Color
          </h3>
          <div className="flex items-center gap-3">
            {["#000", "#f00", "#ff0", "#0f0"].map((clr) => (
              <div
                key={clr}
                className="w-6 h-6 rounded-full border cursor-pointer"
                style={{ backgroundColor: clr }}
              ></div>
            ))}
          </div>

          {/* Quantity */}
          <div className="mt-6 flex gap-4">
            <div className="px-5 py-3 bg-secondary_light rounded-full flex items-center gap-4">
              <button onClick={() => qty > 1 && setQty(qty - 1)} className="">
                <Minus />
              </button>
              <span className="text-xl text-primary font-semibold w-10 text-center">
                {qty}
              </span>
              <button onClick={() => setQty(qty + 1)} className="">
                <Plus />
              </button>
            </div>

            <Button className="px-10 py-6 bg-primary hover:bg-cyan-600 text-white rounded-full text-lg">
              Buy Now
            </Button>
          </div>

          <p className="mt-6 text-[#6A665D]">
            Lorem ipsum dolor sit amet consectetur. Velit turpis tellus vitae
            cras est vel rhoncus elit auctor. Facilisis ipsum lectus malesuada
            facilisis. Ornare porttitor ullamcorper sed semper. Etiam sed elit
            adipiscing semper. Magna aenean et lobortis sodales. Vitae eget
            dignissim parturient. Metus tincidunt donec ultrices adipiscing
            posuere mi eget duis. Ut quis consectetur enim dictum adipiscing. S
            egestas aliquam. tempus.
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

export default FashionDetails;
