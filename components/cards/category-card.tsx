/* eslint-disable @next/next/no-img-element */
import React from "react";

interface CategoryCardProps {
  imgSrc: string;
  title: string;
  itemCount: number;
  bgColor: string;
}

const CategoryCard = ({
  imgSrc,
  title,
  itemCount,
  bgColor,
}: CategoryCardProps) => {
  return (
    <div
      className={`min-w-[100px] flex flex-col items-center justify-center p-2 lg:p-4 rounded-lg shadow-sm transition-transform duration-300 hover:scale-105 shrink-0`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="w-[51px] lg:w-[146px] h-7 lg:h-[72px] mb-3">
        <img src={imgSrc} alt={title} className="w-full h-full object-cover" />
      </div>
      <h3 className="font-medium lg:font-semibold text-gray-800 text-[10px] lg:text-sm">{title}</h3>
      <p className="text-gray-500 text-[8px] lg:text-xs">Item ({itemCount})</p>
    </div>
  );
};

export default CategoryCard;
