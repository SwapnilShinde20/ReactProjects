import React from 'react'
import 'remixicon/fonts/remixicon.css';

const Footer = () => {
  return (
    <div className="h-20 w-full bg-[#F2EAEA] flex justify-between items-center shadow-xl ">
      <div className="flex items-center">
        <div className="ml-8 mr-4 relative h-8 w-8 rounded-full bg-[#F87777]/50 ">
          <div className="absolute flex items-center justify-center h-full w-full rounded-full bg-[#F87777] top-[6px] left-[6px]">
            V
          </div>
        </div>
        <h3 className="font-island  text-3xl">Vista Lab</h3>
      </div>
          <p className='text-lg'>© 2025 Swapnil Shinde. All Rights Reserved. </p>

      <div className='flex gap-6 mr-8'>
        <div className="circle h-12 w-12 rounded-full outline-2 outline-[#B8B4BB] flex items-center justify-center group hover:cursor-pointer hover:bg-[#3b5999] hover:outline-none"><i className="ri-facebook-fill text-2xl text-[#0A142F] group-hover:text-white "></i></div>
        <div className="circle h-12 w-12 rounded-full outline-2 outline-[#B8B4BB] flex items-center justify-center group hover:cursor-pointer hover:bg-[#0077b5] hover:outline-none"><i className="ri-linkedin-fill text-2xl text-[#0A142F] group-hover:text-white"></i></div>
        <div className="circle h-12 w-12 rounded-full outline-2 outline-[#B8B4BB] flex items-center justify-center group hover:cursor-pointer hover:bg-[#55acee] hover:outline-none"><i className="ri-twitter-fill text-2xl text-[#0A142F] group-hover:text-white"></i></div>
        <div className="circle h-12 w-12 rounded-full outline-2 outline-[#B8B4BB] flex items-center justify-center group hover:cursor-pointer hover:bg-[#5C9967] hover:outline-none"><i className="ri-github-fill text-2xl text-[#0A142F] group-hover:text-white"></i></div>
        
      </div>
    </div>
  )
}

export default Footer
