import React from 'react'
import Footer from './Footer'

const Subscribe = () => {
  return (
    <div className=' h-full w-full pt-36'>
      <div className="relative flex flex-col z-10 justify-center gap-4 items-center h-[374px] w-full bg-[url('/Banner_bg.png')] bg-cover bg-center bg-no-repeat">
              <div className="absolute z-0 inset-0 bg-[#603809]/80"></div>
              <img className='absolute z-30 bottom-0 left-0 translate-y-1/2' src="/floatingcupl.png" alt="" />
              <img className='absolute z-30 bottom-0 right-0 translate-y-1/2' src="/floatingcupr.png" alt="" />
        <h1 className="w-fit z-10 text-white text-[54px] font-playfair font-bold">Subscribe to get the Latest News</h1>
          <h3 className="z-10 text-white text-xl font-playfair w-fit">
           Don’t miss out on our latest news, updates, tips and special offers
          </h3>
          <form className='flex z-10 mt-4' action="">
            <input className='font-playfair outline-none bg-[#F9C06A]/42 placeholder:text-[#000000]/34 placeholder:text-xl bg-white pl-4 pr-58 py-3 rounded-l-md' type="text" placeholder='Enter your mail'/>
            <button className='rounded-r-md px-6 py-3 bg-[#F9C06A] text-[#603809] text-[22px] font-playfair font-bold cursor-pointer'  type='submit'>Subscribe </button>
          </form>
      </div>
      <Footer/>
    </div>
  )
}

export default Subscribe
