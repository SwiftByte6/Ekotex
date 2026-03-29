'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Hero = () => {
  const router = useRouter()
  
const whatsappLink = "https://wa.me/919011189549"
  return (


    <>
      <div className="h-screen relative flex flex-col items-center justify-center overflow-hidden">
        {/* LCP Optimization: Use next/image with priority instead of CSS background */}
        <Image
          src="/Hero.png"
          alt="Ekotex Water Descaler System"
          fill
          priority
          sizes="100vw"
          className="object-cover z-0"
        />
        
        {/* Optional glass overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40 z-5" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 text-white max-w-4xl">
          <h1 className="text-2xl md:text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 to-blue-600 tracking-tight leading-tight">
            Stop Hard Water Damage in Your Pipelines Without Chemicals or Salt
          </h1>
          <h2 className="text-base md:text-xl font-bold text-white mb-8">
            Advanced Water Descaling Technology for Housing Societies, Industries, and Commercial Buildings. <br className="hidden md:block" /> No Salt, No Chemicals, Zero Maintenance.
          </h2>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => router.push('/our-product')}
              className="bg-green-500 hover:bg-green-600 text-white font-black py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105">
              View Product
            </button>
            <button
              onClick={() => router.push('/#contact')}
              className="bg-white hover:bg-gray-200 text-black font-black py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105">
              Contact Us
            </button>
          </div>

          <div className="w-full md:w-[85%] mt-10 bg-white/30 backdrop-blur-md border-t-2 border-gray-200 rounded-2xl shadow-md mx-auto">
            <div className="max-w-6xl mx-auto h-auto sm:h-20 flex flex-col sm:flex-row items-center justify-center sm:justify-between px-6 py-4 gap-4 sm:gap-6">

              {/* Warranty Badge */}
              <div className="flex items-center justify-center">
                <Image
                  src="/Warranty.png"
                  alt="10 Years Warranty"
                  width={100}
                  height={40}
                  loading="eager"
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

        {/* Bottom Explore Card */}
        <div className='w-full flex justify-center md:justify-end relative z-20 pointer-events-auto mt-4'>
          <div className="bg-white/30 right-5 m-4 border-2 border-white min-w-[150px] rounded-xl shadow-lg shadow-white/50 px-4 py-3 flex items-center gap-4">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
              <Image
                src="/mockup.png"
                alt="New Product"
                width={80}
                height={80}
                loading="lazy"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xs font-bold text-gray-800 uppercase">New Launch Product</h3>
              <p className="text-sm font-semibold text-gray-600">Ekotex 2.0</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 bg-green-500 hover:bg-green-600 cursor-pointer text-white text-xs font-bold py-1 px-4 rounded-md transition inline-block text-center"
              >
                EXPLORE
              </a>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Hero;
