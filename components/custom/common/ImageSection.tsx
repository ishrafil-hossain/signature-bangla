/* eslint-disable @next/next/no-img-element */
import React from "react";

const ImageSection = ({ image }: { image: string }) => {
  return (
    <section className="container mt-6 h-[219px]">
      <img
        className="w-full h-full object-cover rounded-2xl"
        src={image}
        alt=""
      />
    </section>
  );
};

export default ImageSection;
