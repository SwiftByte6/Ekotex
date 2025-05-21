import Image from 'next/image'
import React from 'react'
import Banner from '@/public/NewImage/header.png'
import Slider from './Slider'

const Hero = () => {
  return (
 
      <div className="relative w-full md:w-[90vw] h-[400px] sm:h-[500px] md:h-[500px] lg:h-[600px] m-auto pt-16 sm:pt-20">
        <Slider/>
      </div>
    
  )
}

export default Hero
