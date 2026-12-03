import React from 'react'
import Card from './Card'

const Menu = () => {
  return (
    <div className='h-screen'>
      <h1 className='font-playfair font-bold text-[54px] text-center text-[#603809]'>Enjoy a new blend of coffee style</h1>
      <h2 className='font-playfair py-4 text-xl text-center text-[#707070]'>Explore all flavours of coffee with us. There is always a new cup worth experiencing</h2>
      <div className='flex justify-center gap-4 mt-10'>
        <Card/>
        <Card/>
        <Card/>
        <Card/>
      </div>

    </div>
  )
}

export default Menu
