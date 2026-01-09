import React from "react";

interface TimingCardProps {
  value: number | string;
  label: string;
}

const TimingCard: React.FC<TimingCardProps> = ({ value, label }) => {
  return (
    <div className="bg-white w-6 lg:w-12 h-6 lg:h-12 text-[#FF0000] rounded flex flex-col justify-center items-center gap-0 lg:gap-1.6">
      <span className="lg:mt-1 text-[10px] lg:text-2xl font-bold leading-[10px] lg:leading-4">{value}</span>
      <span className="text-[6px] lg:text-[10px] font-medium">{label}</span>
    </div>
  );
};

export default TimingCard;

