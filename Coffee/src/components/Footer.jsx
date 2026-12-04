import React from 'react'

const Footer = () => {
  return (
   <footer className="relative isolate h-[600px] bg-[#442808]">

  <img
    className="absolute inset-0 w-full h-full object-cover z-0"
    src="/footer_img.png"
    alt=""
  />

  {/* Dark brown overlay */}
  <div className="absolute inset-0 bg-[#442808]/50 z-10"></div>

  {/* Footer content */}
  <div className="relative z-20">
    {/* Content */}
  </div>

</footer>
  )
}

export default Footer
