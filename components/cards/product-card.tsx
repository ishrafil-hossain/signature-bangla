"use client";
/* eslint-disable @next/next/no-img-element */
import { Heart, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FC, useState } from "react";
import Symbol from "../svg/symbol";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import { addToCart, decreaseQty, increaseQty } from "@/redux/slices/cart-slice";

interface ProductCard {
  id: number;
  name: string;
  price: number;
  image: string;
  weight: string;
}

interface Props {
  product: ProductCard;
}

const ProductCard: FC<Props> = ({ product }) => {
  const { id, name, price, image, weight } = product || {};
  const [isHovered, setIsHovered] = useState(false);
  const dispatch = useDispatch();
  const cartItem = useSelector((state: RootState) =>
    state.cart.items.find((item) => item.id === id)
  );

  const handleAddOrIncrease = () => {
    if (!cartItem) {
      dispatch(addToCart({ id, name, price, weight, image, quantity: 1 }));
    } else {
      dispatch(increaseQty(id));
    }
  };

  const handleDecrease = () => {
    dispatch(decreaseQty(id));
  };

  return (
    <Card
      className="p-3 lg:p-4 min-w-[140px] lg:min-w-[236px] relative group cursor-pointer overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Overlay - Only For Large Device */}
      <div
        className={`absolute inset-x-4 top-4 bottom-16 bg-gray-800/85 rounded-lg transition-opacity duration-300 hidden lg:flex flex-col items-center justify-center z-10 space-y-8 ${
          isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <h2 className="text-white text-2xl font-semibold">Add to Cart</h2>

        {/* Quantity button */}
        <div className="bg-cyan-200 rounded-full flex items-center gap-4 px-6 py-2">
          <button
            onClick={handleDecrease}
            className="text-gray-700 hover:text-gray-900"
          >
            <Minus className="w-5 h-5" />
          </button>
          <span className="text-xl font-semibold text-gray-900 min-w-[30px] text-center">
            {cartItem?.quantity ?? 0}
          </span>
          <button
            onClick={handleAddOrIncrease}
            className="text-gray-700 hover:text-gray-900"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Heart Icon */}
      <button className="w-4 lg:w-6 h-4 lg:h-6 absolute top-4 right-4 bg-[#00D2FF1A] text-primary flex justify-center items-center rounded-full z-20">
        <Heart className="w-2.5 lg:w-[15px] h-[9px] lg:h-[13.5px]" />
      </button>

      {/* Product Image */}
      <div className="flex justify-center">
        <div className="w-[84px] lg:w-[150px] h-[84px] lg:h-[106px]">
          <img
            src={image}
            alt="product image"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Quantity Selector - For Small Device */}
      <div>
        <button className="w-4 h-4 rounded-full bg-[#00D2FF1A] text-[#05515E] flex justify-center items-center lg:hidden absolute top-1/2 -translate-y-1/2 right-3">
          <Plus className="w-2 h-2" />
        </button>
      </div>

      {/* Product details */}
      <div className="mt-2.5 space-y-1 lg:space-y-3">
        <p className="text-[8px] lg:text-xs font-medium text-[#00000085]">
          {weight}
        </p>
        <h3 className="text-xs lg:text-sm lg:font-medium text-[#2C2C2C] line-clamp-1 lg:line-clamp-2">
          {name}
        </h3>
        <p className="flex items-center gap-1">
          <span className="mt-0.5">
            <Symbol />
          </span>
          <span className="text-sm lg:text-base font-bold text-[#1B1B1B]">
            {price}
          </span>
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-4 relative lg:h-[36px]">
        {/* Default Buttons */}
        <div
          className={`hidden lg:flex justify-between gap-2 transition-opacity duration-300 absolute inset-0 ${
            isHovered ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Button variant="ghost" className="py-1.5 border border-[#CCCCCC]">
            Details
          </Button>
          <Button className="px-[11px] py-2.5 bg-primary hover:bg-teal-700 text-white">
            Add to Cart
            <Plus className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Hover Details Button (fade in) */}
        <Link
          href="/grocery/tomato"
          className={`w-full hidden lg:block py-1.5 text-center bg-[#EDFCFF] hover:bg-[#B4EBF5] border-[#EBEBEB] rounded-md transition-opacity duration-300 absolute inset-0 ${
            isHovered ? "opacity-100 z-50" : "opacity-0 pointer-events-none"
          }`}
        >
          Details
        </Link>
      </div>
    </Card>
  );
};

export default ProductCard;
