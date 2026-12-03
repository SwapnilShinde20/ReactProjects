import React from "react";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <div className="relative h-screen w-full bg-[#1a120e] bg-[url('/coffee_image.png')] bg-[length:100%_100%] bg-no-repeat">
      <div className="absolute z-0  inset-0 bg-gradient-to-r from-[#1E1E1E] via-[#1E1E1E]/20 to-transparent"></div>
      <Navbar />
      <div className="relative z-10 text-white px-16 w-2xl mt-18">  
        <p className="text-[22px] font-playfair font-medium">We’ve got your morning covered with</p>
        <h1 className="text-[220px] font-clicker">Coffee</h1>
        <p className="font-playfair text-xl leading-[34px]">
          It is best to start your day with a cup of coffee. Discover the best
          flavours coffee you will ever have. We provide the best for our
          customers.
        </p>
        <button className="rounded-full cursor-pointer font-playfair bg-[#F9C06A] my-6 text-base px-8 py-3 text-[#1E1E1E] font-bold">Order Now</button>
      </div>
    </div>
  );
};

export default Hero;
