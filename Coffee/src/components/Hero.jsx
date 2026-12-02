import React from "react";

const Hero = () => {
  return (
    <div className="relative h-screen w-full bg-[#1a120e] bg-[url('/coffee_image.png')] bg-[length:100%_100%] bg-no-repeat">
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E1E1E] via-[#1E1E1E]/20 to-transparent">
      </div>
    </div>
  );
};

export default Hero;