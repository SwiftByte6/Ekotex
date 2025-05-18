import Image from 'next/image'
import React from 'react'
import Banner from '@/public/NewImage/header.png'

const Hero = () => {
  return (
    <div className='h-auto bg-white'>
      <div className="relative md:w-[90vw] h-[200px] sm:h-[300px] md:h-[400px] lg:h-[520px] m-auto">
        <Image
          src={Banner}
          alt="Hero Banner"
          fill
          className="object-fit"
          priority
        />
      </div>
    </div>
  )
}

export default Hero
