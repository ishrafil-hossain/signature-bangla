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
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Sidebar = ({ closeSidebar }: { closeSidebar?: () => void }) => {
  const menuItems = [
    { icon: Heart, label: "Favorites Items", color: "text-cyan-500" },
    { icon: Award, label: "Popular Items", color: "text-yellow-600" },
    { icon: Zap, label: "Flash Sales", color: "text-yellow-500" },
  ];

  const accordionItems = [
    { icon: ShoppingBasket, label: "Grocery", value: "grocery" },
    { icon: Pill, label: "Pharmacy", value: "pharmacy" },
    { icon: Shirt, label: "Fashion", value: "fashion" },
  ];

  const bottomItems = [
    { icon: Sparkles, label: "New Arrival" },
    { icon: Tag, label: "Offers" },
    { icon: Star, label: "Premium care" },
  ];

  return (
    <div className="mt-6 w-[200px] bg-white p-4 border-r rounded-lg lg:fixed left-4 top-32 bottom-0 overflow-y-auto scrollbar-custom">
      <div>
        <button
          onClick={closeSidebar}
          className="lg:hidden mb-4 text-gray-700 hover:text-black font-medium"
        >
          ✕ Close
        </button>
        {/* Top Menu Items */}
        <div className="space-y-1 mb-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-left"
            >
              <item.icon className={`w-5 h-5 ${item.color}`} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t my-4"></div>

        {/* Accordion Section */}
        <Accordion type="single" collapsible className="space-y-1">
          {accordionItems.map((item) => (
            <AccordionItem
              key={item.value}
              value={item.value}
              className="border-none"
            >
              <AccordionTrigger className="hover:no-underline hover:bg-gray-50 px-3 py-2.5 rounded-lg [&[data-state=open]]:bg-gray-50">
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium text-gray-700">
                    {item.label}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-3 pb-2 pt-1">
                <div className="pl-8 space-y-1">
                  <div className="text-sm text-gray-600 py-1.5 hover:text-gray-900 cursor-pointer">
                    Subcategory 1
                  </div>
                  <div className="text-sm text-gray-600 py-1.5 hover:text-gray-900 cursor-pointer">
                    Subcategory 2
                  </div>
                  <div className="text-sm text-gray-600 py-1.5 hover:text-gray-900 cursor-pointer">
                    Subcategory 3
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="border-t my-4"></div>

        {/* Bottom Menu Items */}
        <div className="space-y-1">
          {bottomItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-left"
            >
              <item.icon className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
