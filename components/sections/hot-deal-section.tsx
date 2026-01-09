import React from "react";
import ProductCard from "../cards/product-card";
import Link from "next/link";
import TimingCard from "../cards/timing-card";
import { products } from "@/dummy-data/products";

const HotDealSection = () => {
  return (
    <div className="container lg:mt-6 px-0">
      <div className="bg-black lg:bg-[#E9F6FF] lg:rounded-2xl pb-6 lg:pb-9">
        {/* timer section  */}
        <section className="p-6 bg-black lg:bg-[#FF0000] h-[235px] lg:rounded-t-2xl flex justify-between items-start">
          <div className="flex items-center gap-5 lg:gap-8">
            <p className="text-base lg:text-[30px] text-[#FF0000] lg:text-white italic font-extrabold">
              HOT DEAL
            </p>
            <div className="flex gap-2">
              <TimingCard value={12} label="Days" />
              <TimingCard value="05" label="Hours" />
              <TimingCard value="06" label="Minutes" />
              <TimingCard value={34} label="Seconds" />
              <p className="bg-white w-6 lg:w-12 h-6 lg:h-12 text-[#FF0000] text-[10px] lg:text-2xl font-semibold italic rounded flex flex-col justify-center items-center gap-1.5">
                Left
              </p>
            </div>
          </div>
          <Link
            href=""
            className="text-xs lg:text-base text-[#FC6604] lg:text-white font-medium"
          >
            See more
          </Link>
        </section>

        {/* product list  */}
        <section className="-mt-44 lg:-mt-40">
          <div className="px-4 mt-4 overflow-x-auto scrollbar-hide flex gap-4">
            {products.slice(0, 5)?.map((product, index) => (
              <div key={index}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HotDealSection;
