/* eslint-disable @next/next/no-img-element */
import React from 'react';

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
      className={`flex flex-col items-center justify-center p-4 rounded-lg shadow-sm transition-transform duration-300 hover:scale-105 ${bgColor}`}
    >
      <div className="w-[146px] h-[72px] mb-3">
        <img
          src={imgSrc}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
      <p className="text-gray-500 text-xs">Item ({itemCount})</p>
    </div>
  );
};

export default CategoryCard;