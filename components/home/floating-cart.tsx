"use client";
import { openDrawer } from "@/redux/slices/drawer-slice";
import { ShoppingCart } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

const FloatingCart = () => {
  const [cartCount] = useState(3);
  const [cartTotal] = useState(26);
  const dispatch = useDispatch();

  return (
    <div className="fixed right-0 bottom-6 z-50 hidden lg:block">
      <button
        onClick={() => dispatch(openDrawer())}
        className="relative w-20 h-20 rounded-l-2xl shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
        aria-label="Shopping Cart"
      >
        {/* Top section - Teal background */}
        <div className="h-12 bg-primary flex flex-col items-center justify-center text-white">
          <ShoppingCart className="w-5 h-5 mb-0.5" />
          <span className="text-xs font-semibold">{cartCount} Items</span>
        </div>

        {/* Bottom section - Orange background */}
        <div className="h-8 bg-[#FE964A] flex items-center justify-center text-white">
          <span className="text-sm font-bold">৳ {cartTotal}</span>
        </div>
      </button>
    </div>
  );
};

export default FloatingCart;
