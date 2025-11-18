/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../cards/ProductCard";
import Link from "next/link";

const ProductCarousel = () => {
  const swiperRef = useRef<any>(null);
  return (
    <div className="p-6 bg-sectionBg rounded-2xl">
      {/* header  */}
      <div className="flex justify-between">
        <p className="text-2xl text-[#001F25] font-medium">Favorites Items</p>
        <Link href="" className="text-base text-[#001F25] font-medium">
          See more
        </Link>
      </div>

      {/* carousel  */}
      <div className="mt-3 my-3 relative">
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
    </div>
  );
};

export default ProductCarousel;
