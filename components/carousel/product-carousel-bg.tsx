/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../cards/product-card";
import Link from "next/link";

interface ProductCarouselBGProps {
  title: string;
  buttonName: string;
  buttonUrl: string;
  bgImage: string;
}

const ProductCarouselBG: FC<ProductCarouselBGProps> = ({
  title,
  buttonName,
  buttonUrl,
  bgImage,
}) => {
  const swiperRef = useRef<any>(null);
  return (
    <section
      className="container mt-6 p-6 rounded-2xl bg-bottom bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* header  */}
      <div className="flex justify-between">
        <p className="text-2xl text-white font-medium">{title}</p>
        <Link
          href={`${buttonUrl}`}
          className="text-base text-white font-medium"
        >
          {buttonName}
        </Link>
      </div>

      {/* Mobile View */}
      <div className="sm:hidden mt-4 overflow-x-auto scrollbar-none flex gap-4">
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

      {/* Desktop View */}
      <div className="hidden sm:block mt-3 my-3 relative">
        <Swiper
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          centeredSlides={false}
          loop={true}
          slidesPerView={3}
          spaceBetween={20}
          navigation={false}
          modules={[Autoplay, Pagination, Navigation]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >
          {Array(10)
            .fill("")
            .map((_, index) => (
              <SwiperSlide key={index} className=" bg-white w-full rounded-lg">
                <ProductCard />
              </SwiperSlide>
            ))}
        </Swiper>

        {/* Buttons */}
        <div>
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="p-2 bg-[#0BAFCB4D] hover:bg-primary hover:text-white rounded-full transition-colors duration-300 absolute top-1/2 -translate-y-1/2 -left-5 z-10"
            aria-label="Previous Slide"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="p-2 bg-[#0BAFCB4D] hover:bg-primary hover:text-white rounded-full transition-colors duration-300 absolute top-1/2 -translate-y-1/2 -right-5 z-10"
            aria-label="Next Slide"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductCarouselBG;
