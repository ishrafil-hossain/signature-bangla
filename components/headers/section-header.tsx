import Link from "next/link";
import React from "react";

const SectionHeader = () => {
  return (
    <div className="flex justify-between">
      <p className="text-2xl text-[#001F25] font-medium">Favorites Items</p>
      <Link href="" className="text-base text-[#001F25] font-medium">See more</Link>
    </div>
  );
};

export default SectionHeader;
