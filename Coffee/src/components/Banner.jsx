import React from "react";

const Banner = () => {
  return (
    <div className="relative h-screen w-full bg-[url('/Banner_bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="absolute inset-0 bg-[#603809]/80"></div>
      <img
        className="w-2xl absolute right-0 bottom-0"
        src="/coffee_bean.png"
        alt=""
      />

      <div className="relative h-full flex justify-between items-center pl-34 pr-54">
        <div className=" ">
          <h1 className="w-2xl text-white text-[54px] font-playfair font-bold">Get a chance to have an Amazing morning</h1>
          <h3 className=" text-white text-xl font-playfair w-lg">
            We are giving you are one time opportunity to experience a better
            life with coffee.
          </h3>
          <div>
            <button className="rounded-full cursor-pointer font-playfair bg-[#F9C06A] my-6 text-base px-8 py-3 text-[#1E1E1E] font-bold">
            Order Now
          </button>
          </div>
        </div>
        <div className=" mt-28 ">
            <img className="w-sm drop-shadow-[0px_10px_12px_rgba(0,0,0,0.34)]" src="/cup_2.png" alt="" />
        </div>

      </div>
    </div>
  );
};

export default Banner;
