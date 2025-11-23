"use client";
import { Button } from "@/components/ui/button"; // Adjust path as needed
import { Input } from "@/components/ui/input";
import { Search, Heart, User, AppWindow, Menu } from "lucide-react";
import Image from "next/image";
import Sidebar from "./Sidebar";
import { useState } from "react";
import ShoppingCart from "../cards/ShoppingCart";

const TopHeader = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(true);
  const buttonTextColor = "text-teal-700";
  return (
    <div className="bg-primary fixed top-0 left-0 w-full">
      {/* For Large Device  */}
      <nav
        className={`container py-2 hidden lg:flex items-center justify-between w-full`}
        aria-label="Main navigation"
      >
        <div className="flex items-center">
          <Image
            src="/header-logo.png"
            alt="Signature Bangla Logo"
            className="object-cover"
            width={170}
            height={46}
          />
        </div>

        {/* Search Bar */}
        <div className="relative flex-grow max-w-lg mx-8">
          <Input
            type="search"
            placeholder="Search for item"
            className="w-full pr-12 rounded-full h- text-base text-white focus-visible:ring-white placeholder:text-white"
            aria-label="Search for items"
          />
          <Button
            type="submit"
            size="icon"
            variant="ghost"
            className="absolute top-1/2 right-2 -translate-y-1/2 text-white hover:text-gray-800"
            aria-label="Search"
          >
            <Search className="w-6 h-6" />
          </Button>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3">
          {/* Wishlist Button */}
          <Button
            variant="default"
            size="icon"
            className="rounded-full bg-white hover:bg-gray-100"
            aria-label="Wishlist"
          >
            <Heart className={`w-6 h-6 ${buttonTextColor}`} />
          </Button>

          {/* Sign in / Sign up Button */}
          <Button
            variant="default"
            className={`px-[15px] py-3 rounded-full bg-white hover:bg-gray-100 ${buttonTextColor}`}
          >
            <User className={`w-5 h-5 text-[#7A7A7A]`} />
            <span className="font-semibold text-[#7A7A7A]">
              Sign in | Sign up
            </span>
          </Button>

          {/* Download App Button */}
          <Button
            variant="default"
            className={`px-[15px] py-3 rounded-full bg-white hover:bg-gray-100 ${buttonTextColor}`}
          >
            <AppWindow className={`w-5 h-5 ${buttonTextColor}`} />
            <span className="font-semibold text-secondary">
              Download App Now
            </span>
          </Button>
        </div>
      </nav>

      {/* For Small Device  */}
      <nav className="container w-full p-4 lg:hidden">
        <div className="flex items-center justify-between">
          <button onClick={() => setIsOpen(true)}>
            <Menu className="text-white" />
          </button>
          <div className="flex items-center gap-3">
            <Button
              variant="default"
              size="icon"
              className="rounded-full bg-white hover:bg-gray-100"
              aria-label="Wishlist"
            >
              <Heart className={`w-3.5 h-3 ${buttonTextColor}`} />
            </Button>
            <Button
              variant="default"
              className={`px-2.5 py-3 rounded-full bg-white hover:bg-gray-100 ${buttonTextColor}`}
            >
              <User className={`w-4 h-4 text-[#7A7A7A]`} />
            </Button>
            <Button
              variant="default"
              className={`px-3 py-3 rounded-full bg-white hover:bg-gray-100 ${buttonTextColor}`}
            >
              <AppWindow className={`w-4 h-4 ${buttonTextColor}`} />
              <span className="text-xs font-medium text-secondary">
                Download App Now
              </span>
            </Button>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          {/* Search Bar */}
          <div className="relative flex-grow max-w-lg">
            <Input
              type="search"
              placeholder="Search for item"
              className="w-full rounded-full text-xs text-white focus-visible:ring-white placeholder:text-white"
              aria-label="Search for items"
            />
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              className="absolute top-1/2 right-1 -translate-y-1/2 text-white hover:text-gray-800"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
          <button
            className={`bg-white text-xs text-[#FF7E2D] rounded-full py-1.5 px-3 font-medium shadow-sm hover:bg-gray-100 transition-colors`}
          >
            Track your order
          </button>
        </div>

        {/* Sidebar Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setIsOpen(false)}
          >
            {/* Sidebar Panel */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`absolute top-0 left-0 bottom-0 w-[200px] bg-white shadow-lg transform transition-transform duration-300 overflow-y-auto ${
                isOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <Sidebar closeSidebar={() => setIsOpen(false)} />
            </div>
          </div>
        )}
      </nav>

      {/* shopping cart  */}
       {isCartOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setIsOpen(false)}
          >
            {/* Sidebar Panel */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`absolute top-[130px] right-0 bottom-0 bg-white shadow-lg transform transition-transform duration-300 overflow-y-auto ${
                isCartOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <ShoppingCart closeSoppingCart={() => setIsCartOpen(false)} />
            </div>
          </div>
        )}
    </div>
  );
};

export default TopHeader;
