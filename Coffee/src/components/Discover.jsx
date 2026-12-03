import React from "react";

const Discover = () => {
  return (
    <div className="h-screen w-full relative">
      <img
        className="absolute bottom-0 left-0"
        src="/coffee_blast.png"
        alt=""
      />
      <div className="relative pt-16 flex px-26 items-center">
        <div className="flex-[6]">
          <h1 className="font-playfair text-[54px] font-bold text-[#603809]">Discover the best coffee</h1>
          <p className="text-[#707070] text-xl font-playfair leading-[34px] w-xl">
            Bean Scene is a coffee shop that provides you with quality coffee
            that helps boost your productivity and helps build your mood. Having
            a cup of coffee is good, but having a cup of real coffee is greater.
            There is no doubt that you will enjoy this coffee more than others
            you have ever tasted.
          </p>
          <button className="rounded-full cursor-pointer font-playfair bg-[#F9C06A] my-6 text-base px-8 py-3 text-[#1E1E1E] font-bold">Learn more</button>
        </div>
             <img
        className="flex-[4]"
        src="/cup.png"
        alt=""
      />
      </div>
    </div>
  );
};

export default Discover;
