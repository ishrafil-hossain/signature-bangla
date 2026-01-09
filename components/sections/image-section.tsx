/* eslint-disable @next/next/no-img-element */
import React from "react";

const ImageSection = ({ image }: { image: string }) => {
  return (
    <section className="py-4 lg:py-0 bg-white lg:bg-transparent">
      <div className="container lg:px-0 lg:mt-6 h-[118px] lg:h-[219px]">
        <img
          className="w-full h-full object-cover rounded-2xl"
          src={image}
          alt=""
        />
      </div>
    </section>
  );
};

export default ImageSection;
