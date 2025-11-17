"use client"
/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react';

// Source data for the images - Updated with your provided data
const images = [
  {
    src: '/assets/banner/banner-1.png',
    alt: 'Main Promotion Banner',
  },
  {
    src: '/assets/banner/banner.png',
    alt: 'Special Offer 1',
  },
  {
    src: '/assets/banner/banner-3.png',
    alt: 'Special Offer 2',
  },
];

const HeroBanner = () => {
  // State to track which image is currently in the "main" slot
  // 0 means the first image, 1 means the second, etc.
  const [activeIndex, setActiveIndex] = useState(0);

  const totalImages = images.length;

  if (totalImages === 0) {
    return null;
  }

  // --- Handle 1 or 2 image cases (from your original logic) ---
  if (totalImages < 3) {
    const getImageClass = (index: number) => {
      if (totalImages === 1) {
        return 'col-span-3 row-span-2';
      }
      if (totalImages === 2) {
        return index === 0 ? 'col-span-2 row-span-2' : 'col-span-1 row-span-2';
      }
      return '';
    };

    return (
      <section className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 grid-rows-2 gap-4 w-full aspect-[2/1] md:aspect-[2.5/1]">
          {images.map((image, index) => (
            <div
              key={image.src}
              className={`relative w-full h-full rounded-lg overflow-hidden shadow-md ${getImageClass(
                index
              )}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    );
  }

  // --- Main logic for 3 images (with swap functionality) ---

  // Set the active image based on state
  const handleSetActive = (index: number) => {
    setActiveIndex(index);
  };

  // Figure out which image is main and which are small
  const mainImage = images[activeIndex];
  const smallImages = images.filter((_, i) => i !== activeIndex);

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-3 grid-rows-2 gap-4 w-full aspect-[2/1] md:aspect-[2.5/1]">
        {/* Slot 0: Main Image */}
        <div
          key={mainImage.src}
          className="relative w-full h-full rounded-lg overflow-hidden shadow-md col-span-2 row-span-2"
        >
          <img
            src={mainImage.src}
            alt={mainImage.alt}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-300"
          />
          {/* Carousel Dots */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            {images.map((_, dotIndex) => (
              <button
                key={dotIndex}
                onClick={() => handleSetActive(dotIndex)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === dotIndex
                    ? 'bg-white scale-110'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Show image ${dotIndex + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Slot 1: Small Image 1 */}
        <div
          key={smallImages[0].src}
          className="relative w-full h-full rounded-lg overflow-hidden shadow-md col-span-1 row-span-1 cursor-pointer group"
          onClick={() =>
            handleSetActive(
              images.findIndex((img) => img.src === smallImages[0].src)
            )
          }
        >
          <img
            src={smallImages[0].src}
            alt={smallImages[0].alt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Slot 2: Small Image 2 */}
        <div
          key={smallImages[1].src}
          className="relative w-full h-full rounded-lg overflow-hidden shadow-md col-span-1 row-span-1 cursor-pointer group"
          onClick={() =>
            handleSetActive(
              images.findIndex((img) => img.src === smallImages[1].src)
            )
          }
        >
          <img
            src={smallImages[1].src}
            alt={smallImages[1].alt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-3Full group-hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;