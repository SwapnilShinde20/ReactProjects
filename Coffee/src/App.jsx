import { useState } from 'react'
import Hero from './components/Hero'
import Discover from './components/Discover'
import Menu from './components/Menu'
import Whyus from './components/Whyus'
import Banner from './components/Banner'
import Reviews from './components/Reviews'
import Subscribe from './components/Subscribe'
import Footer from './components/Footer'


function App() {
  
  return (
   <div>
    <Hero/>
    <Discover/>
    <Menu/>
    <Whyus/>
    <Banner/>
    <Reviews/> 
    <Subscribe/>
    {/* <Footer/> */}
   </div>
  )
}

export default App
