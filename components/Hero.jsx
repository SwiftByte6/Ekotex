'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Hero = () => {
  const router=useRouter()
  return (
    <div className="h-screen bg-[url('/Hero.png')] bg-cover bg-center bg-no-repeat relative flex items-center justify-center">
      {/* Optional glass overlay for better text contrast */}
      <div className="absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 text-white max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          India’s No.1 Salt-Free Water Descaler for Homes, Farms & More
        </h1>
        <h2 className="text-lg md:text-2xl font-medium text-green-400 mb-8">
          Energizing Future, eMpowering Excellence.....
        </h2>
        <div className="flex justify-center gap-4">
          <button 
          onClick={()=>router.push('/our-product')}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-full shadow-lg transition">
            View Products
          </button>
          <button
          onClick={()=>router.push('/#contact')}
          className="bg-white hover:bg-gray-200 text-black font-semibold py-2 px-6 rounded-full shadow-lg transition">
            Contact us
          </button>
        </div>
     

  
        <div className="w-full md:w-[85%] mt-10 bg-white/30 backdrop-blur-md border-t-2 border-gray-200 rounded-2xl shadow-md">
          <div className="max-w-6xl mx-auto h-auto sm:h-20 flex flex-col sm:flex-row items-center justify-center sm:justify-between px-6 py-4 gap-4 sm:gap-6">

            {/* Warranty Badge */}
            <div className="flex items-center justify-center">
              <Image
                src="/Warranty.png" // Ensure this image exists in public/
                alt="10 Years Warranty"
                width={100}
                height={40}
                className="object-contain"
              />
            </div>

            {/* Feature List */}
            <ul className="flex flex-wrap justify-center gap-3">
              {["No Salt", "No Chemical", "Zero Maintenance"].map((item, index) => (
                <li
                  key={index}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1.5 rounded-full text-sm sm:text-base font-semibold shadow-md"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        


      </div>
    </div>
  );
};

export default Hero;
