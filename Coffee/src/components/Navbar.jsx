import React from "react";

const Navbar = () => {
  return (
    <nav className="relative z-10 flex w-full items-center justify-between text-white px-16 py-6">
      {/*name*/}
      <div className="font-clicker text-4xl text-white">
        Bean Scene
      </div>

      {/*navitems*/}
        <ul className="flex items-center gap-10 text-base font-playfair">
            <li><a href="">Home</a></li>
            <li><a href="">Menu</a></li>
            <li><a href="">About Us</a></li>
            <li><a href="">Contact Us</a></li>
        </ul>

      {/*buttons*/}
      <div className="flex gap-8 text-base font-playfair">
        <button className="cursor-pointer">Sign In</button>
        <button className="bg-[#F9C06A] cursor-pointer rounded-full px-8 py-3 text-[#1E1E1E] ">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;
