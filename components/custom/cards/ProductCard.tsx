"use client";
/* eslint-disable @next/next/no-img-element */
import { Heart, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

const ProductCard = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <Card
      className="p-4 relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Overlay with Add to Cart */}
      <div
        className={`absolute inset-0 bg-gray-800/80 rounded-lg transition-opacity duration-300 flex flex-col items-center justify-center z-10 ${
          isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <h2 className="text-white text-2xl font-semibold mb-6">Add to Cart</h2>

        {/* Quantity Selector */}
        <div className="bg-cyan-200 rounded-full flex items-center gap-4 px-6 py-2 mb-4">
          <button
            onClick={decrementQuantity}
            className="text-gray-700 hover:text-gray-900"
          >
            <Minus className="w-5 h-5" />
          </button>
          <span className="text-xl font-semibold text-gray-900 min-w-[30px] text-center">
            {quantity}
          </span>
          <button
            onClick={incrementQuantity}
            className="text-gray-700 hover:text-gray-900"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Details Button */}
        <Button
          variant="ghost"
          className="text-white hover:text-white hover:bg-white/10"
        >
          Details
        </Button>
      </div>

      {/* Heart Icon */}
      <button className="absolute top-4 right-4 text-teal-600 hover:text-teal-700 z-20">
        <Heart className="w-5 h-5" />
      </button>

      {/* Product Image */}
      <div className="flex justify-center">
        <div className="w-[150px] h-[106px]">
          <img
            src="/assets/products/product.png"
            alt="product image"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* product details  */}
      <div className="mt-2.5 space-y-3">
        <p className="text-xs font-medium text-[#00000085]">500 gm</p>
        <h3 className="text-sm font-medium text-[#2C2C2C]">
          Lal Paka Tomato (Read Tomato)
        </h3>
        <p className="text-base font-bold text-[#1B1B1B]"><span className="w-2.5 h-3">৳</span> 26.</p>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex gap-2">
        <Button
          variant="outline"
          className="border-[#CCCCCC] text-[#CCCCCC] hover:bg-teal-50"
        >
          Details
        </Button>
        <Button className="px-[11px] py-2.5 bg-primary hover:bg-teal-700 text-white">
          Add to Cart
          <Plus className="w-3.5 h-3.5 ml-1" />
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
