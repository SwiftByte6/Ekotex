import Image from 'next/image'
import React from 'react'
import Banner from '@/public/NewImage/header.png'
import Slider from './Slider'

const Hero = () => {
  return (

    <div className="relative w-full md:w-[90vw] h-[180px] sm:h-[300px] md:h-[400px] lg:h-[600px] m-auto  ">
      <Slider />
    </div>


  )
}

export default Hero
