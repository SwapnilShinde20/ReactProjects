import React from "react";

const Header = () => {
  return (
    <div className="h-20 w-full bg-[#F2EAEA] flex justify-between items-center shadow-xl ">
      <div className="flex items-center">
        <div className="ml-8 mr-4 relative h-14 w-14 rounded-full bg-[#F87777]/50 ">
          <div className="absolute flex items-center justify-center h-full w-full rounded-full bg-[#F87777] top-[6px] left-[6px]">
            V
          </div>
        </div>
        <h3 className="font-island  text-5xl">Vista Lab</h3>
      </div>
        <img className="h-14 w-14 rounded-full mr-4" src="/assets/p.png" alt="" />
    </div>
  );
};

export default Header;
