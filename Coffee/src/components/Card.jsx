import React from "react";

const Card = () => {
  return (
    <div className="relative w-[280px] bg-[#FFF9F1] border border-[#F9C06A] pb-12">
      <img className="object-cover" src="/cappuccino.png" alt="" />
      <div className=" flex flex-col items-center gap-1 mt-4">
        <h3 className="font-playfair text-[22px] text-[#603809] font-bold">Cappuccino</h3>
        <p className="font-playfair text-base">Coffee 50% | Milk 50%</p>
        <p className="font-playfair text-lg font-bold text-[#603809]">$8.50</p>
      </div>
      <button className="absolute left-16 -bottom-6 rounded-full cursor-pointer font-playfair bg-[#F9C06A] text-base px-8 py-3 text-[#1E1E1E] font-bold">
        Orden Now
      </button>
    </div>
  );
};

export default Card;
