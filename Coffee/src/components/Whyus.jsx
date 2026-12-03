import React from "react";
import Card from "./Card";
import Card_2 from "./Card_2";

const Whyus = () => {
  return (
    <div className=" relative h-screen w-full ">
      <img
        className="absolute right-0 -top-28"
        src="/coffee_blast_r.png"
        alt=""
      />

      <h1 className="font-playfair font-bold text-[54px] text-center text-[#603809]">
        Why are we different?
      </h1>
      <h2 className="font-playfair py-4 text-xl text-center text-[#707070]">
        We don’t just make your coffee, we make your day!
      </h2>
      <div className="flex justify-center gap-4 my-10">
        <Card_2 />
        <Card_2 />
        <Card_2 />
        <Card_2 />
      </div>
      <h2 className="font-playfair text-xl text-center py-2 text-[#707070]">
        Great ideas start with great coffee, Lets help you achieve that
      </h2>
      <h1 className="font-playfair font-bold text-3xl text-center text-[#603809]">
        Get started today.
      </h1>
    <div className="flex justify-center">
     <button className="rounded-full cursor-pointer font-playfair bg-[#F9C06A] my-6 text-base px-8 py-3 text-[#1E1E1E] font-bold">Join Us</button>
    </div>        
    </div>
  );
};

export default Whyus;
