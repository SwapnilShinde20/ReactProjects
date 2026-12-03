import { useState } from 'react'
import Hero from './components/Hero'
import Discover from './components/Discover'
import Menu from './components/Menu'
import Whyus from './components/Whyus'
import Banner from './components/Banner'


function App() {
  
  return (
   <div>
    <Hero/>
    <Discover/>
    <Menu/>
    <Whyus/>
    <Banner/>
   </div>
  )
}

export default App
