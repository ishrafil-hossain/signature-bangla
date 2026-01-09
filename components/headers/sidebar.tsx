"use client";
import React from "react";
import {
  Heart,
  Award,
  Zap,
  ShoppingBasket,
  Pill,
  Shirt,
  Sparkles,
  Tag,
  Star,
  ChevronLeft,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import useStickyUntilFooter from "@/hooks/useStickyUntilFooter";
import Link from "next/link";

const Sidebar = ({ closeSidebar }: { closeSidebar?: () => void }) => {
  const isFixed = useStickyUntilFooter("footer-sentinel");
  const menuItems = [
    { icon: Heart, label: "Favorites Items", color: "text-cyan-500" },
    { icon: Award, label: "Popular Items", color: "text-yellow-600" },
    { icon: Zap, label: "Flash Sales", color: "text-yellow-500" },
  ];

  const categories = [
    {
      icon: ShoppingBasket,
      label: "Grocery",
      category: "grocery",
      children: [
        {
          id: 1,
          name: "Fruits & Vegetables",
          path: "fruits-vegetables",
          sub_children: [
            { id: 101, name: "Fresh Vegetable", path: "fresh-vegetable" },
            { id: 102, name: "Fresh Fruits", path: "fresh-fruits" },
            { id: 103, name: "Organic Items", path: "organic-items" },
          ],
        },
        {
          id: 2,
          name: "Snacks",
          path: "snacks",
          sub_children: [
            { id: 201, name: "Chips", path: "chips" },
            { id: 202, name: "Biscuits", path: "biscuits" },
            { id: 203, name: "Noodles", path: "noodles" },
          ],
        },
      ],
    },

    {
      icon: Pill,
      label: "Pharmacy",
      category: "pharmacy",
      children: [
        {
          id: 3,
          name: "Medicine",
          path: "medicine",
          sub_children: [
            { id: 301, name: "Pain Killer", path: "pain-killer" },
            { id: 302, name: "Antibiotics", path: "antibiotics" },
          ],
        },
        {
          id: 4,
          name: "Baby Care",
          path: "baby-care",
          sub_children: [
            { id: 401, name: "Lotion", path: "lotion" },
            { id: 402, name: "Oils", path: "oils" },
          ],
        },
      ],
    },

    {
      icon: Shirt,
      label: "Fashion",
      category: "fashion",
      children: [
        {
          id: 5,
          name: "Men",
          path: "men",
          sub_children: [
            { id: 501, name: "T-Shirts", path: "t-shirts" },
            { id: 502, name: "Shirts", path: "shirts" },
          ],
        },
        {
          id: 6,
          name: "Women",
          path: "women",
          sub_children: [
            { id: 601, name: "Saree", path: "saree" },
            { id: 602, name: "Kurtis", path: "kurtis" },
          ],
        },
      ],
    },
  ];

  const bottomItems = [
    { icon: Sparkles, label: "New Arrival" },
    { icon: Tag, label: "Offers" },
    { icon: Star, label: "Premium care" },
  ];

  return (
    <div
      className={`w-[200px] bg-white p-3 border-r rounded-lg overflow-y-auto scrollbar-custom
        ${isFixed ? "lg:fixed xl:left-4 lg:top-32 lg:bottom-4" : "lg:static"}
      `}
    >
      <div className="">
        <div>
          <button
            onClick={closeSidebar}
            className="lg:hidden mb-4 text-gray-700 hover:text-black font-medium flex items-center gap-2"
          >
            <ChevronLeft
              size={30}
              className="p-1.5 bg-[#E6EBF180] rounded-md"
            />{" "}
            Menu
          </button>
          {/* Top Menu Items */}
          <div className="space-y-1 mb-4">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center gap-3 lg:px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-left"
              >
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="border-t my-3"></div>

          {/* Accordion Section */}
          <Accordion type="single" collapsible className="space-y-1">
            {categories.map((category) => (
              <AccordionItem
                key={category.category}
                value={category.category}
                className="border-none"
              >
                <AccordionTrigger className="hover:no-underline hover:bg-gray-50 lg:px-3 py-2.5 rounded-lg [&[data-state=open]]:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <category.icon className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-medium text-gray-700">
                      {category.label}
                    </span>
                  </div>
                </AccordionTrigger>

                {/* CHILDREN LEVEL */}
                <AccordionContent className="px-3 pb-2 pt-1">
                  <div className="pl-6 space-y-1">
                    {category.children.map((child) => (
                      <Accordion
                        key={child.id}
                        type="single"
                        collapsible
                        className="ml-2"
                      >
                        <AccordionItem
                          value={child.path}
                          className="border-none"
                        >
                          <AccordionTrigger className="text-sm text-gray-700 py-1 hover:no-underline hover:bg-gray-50 rounded">
                            {child.name}
                          </AccordionTrigger>

                          {/* SUB-CHILDREN LEVEL */}
                          <AccordionContent className="pl-6 space-y-1">
                            {child.sub_children.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/${sub.path}`}
                                className="block text-sm text-gray-600 py-1.5 hover:text-gray-900 cursor-pointer"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="border-t my-3"></div>

          {/* Bottom Menu Items */}
          <div className="space-y-1">
            {bottomItems.map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center gap-3 lg:px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-left"
              >
                <item.icon className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:hidden flex flex-col mt-20">
          <button className="py-2.5 text-sm text-start w-fit font-medium">
            Support
          </button>
          <button className="py-2.5 text-sm text-start w-fit font-medium">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
