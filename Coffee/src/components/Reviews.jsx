import React from "react";
import Card_2 from "./Card_2";
import { ArrowLeft, ArrowRight } from "lucide-react";
const Reviews = () => {
  return (
    <div className="relative flex flex-col items-center h-screen w-full ">
      <img
        className="absolute right-0 top-20 z-10"
        src="/coffee_blast_r.png"
        alt=""
      />
      <img
        className="absolute left-0 bottom-0 z-10"
        src="/coffee_blast_lb.png"
        alt=""
      />

      <h1 className="mt-8 font-playfair font-bold text-[54px] text-center text-[#603809]">
        Our coffee perfection feedback
      </h1>
      <h2 className="font-playfair py-4 text-xl text-center text-[#707070]">
        Our customers has amazing things to say about us
      </h2>

      
<div className="relative h-[524px] flex flex-col items-center mt-4 border border-[#F9C06A]/42 bg-[#FFF9F1] w-[80%] px-6 py-4">

  {/* Quote */}
  <p className="absolute top-2 left-8 font-playfair font-bold text-[120px] leading-none text-[#603809]">
    “
  </p>

  <button
    className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20
    w-[82px] h-[82px] rounded-xl bg-[#F9C06A]
    flex items-center justify-center shadow-md cursor-pointer
    hover:bg-[#eeb65f] transition"
  >
    <ArrowLeft size={22} color="#603809" />
  </button>

  <button
    className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-20
    w-[82px] h-[82px] rounded-xl bg-[#F9C06A]
    flex items-center justify-center shadow-md cursor-pointer
    hover:bg-[#eeb65f] transition"
  >
    <ArrowRight size={22} color="#603809" />
  </button>

  {/* Review */}
  <p className="font-playfair font-semibold text-center text-lg text-[#707070] max-w-3xl leading-8 mt-20">
    I have always loved coffee, but finding a place that serves the
    perfect cup along with a welcoming atmosphere is truly special. Every
    visit here has been an amazing experience. The coffee is freshly
    brewed, rich in flavour, and has just the right balance of aroma and
    taste. From the first sip to the last, you can genuinely feel the
    quality and care that goes into every cup.
  </p>

  {/* Customer Name */}
  <h2 className="font-playfair text-3xl font-bold text-[#603809] mt-6">
    Swapnil Shinde
  </h2>

  {/* Designation */}
  <p className="font-playfair text-xl text-[#707070] mt-2">
    Project Manager
  </p>

  {/* Customer Image */}
  <img
    src="/Customer.jpg"
    className="absolute bottom-0 -translate-x-1/2 translate-y-1/2 left-1/2  w-[112px] h-[112px] object-cover rounded-xl"
    alt="Customer"
  />
</div>

    </div>
  );
};

export default Reviews;
