'use client'
import React from 'react';
import { IoWaterSharp } from "react-icons/io5";
import { TbPlant } from "react-icons/tb";
import { FaTools } from "react-icons/fa";
import { AiFillThunderbolt } from "react-icons/ai";
import { CiHeadphones } from "react-icons/ci";
import { IoIosThumbsUp } from "react-icons/io";
import { FaShieldAlt } from "react-icons/fa";
import { GiTwoCoins } from "react-icons/gi";
import Image from 'next/image';
import Product from '@/public/Product1.png'
import Slider from './Slider';

import { easeInOut, motion } from "motion/react"

const Main = () => {

  const features = [
    { icon: <IoWaterSharp className="text-2xl text-blue-500" />, text: "Reduces scale buildup in pipes and equipment" },
    { icon: <TbPlant className="text-2xl text-green-600" />, text: "Improves water quality for plants and gardens" },
    { icon: <FaTools className="text-2xl text-yellow-600" />, text: "Extends lifespan of home appliances" },
    { icon: <AiFillThunderbolt className="text-2xl text-purple-500" />, text: "Energy-efficient and eco-friendly system" },
  ];
  const application = [
    {
      icon: <CiHeadphones className="text-2xl text-blue-500" />,
      heading: "Expert support",
      text: "Contact support team",
    },
    {
      icon: <IoIosThumbsUp className="text-2xl text-green-600" />,
      heading: "Perfect quality",
      text: "Perfect design quality",
    },
    {
      icon: <FaShieldAlt className="text-2xl text-yellow-600" />,
      heading: "Security checkout",
      text: "Safe and trustworthy",
    },
    {
      icon: <GiTwoCoins className="text-2xl text-purple-500" />,
      heading: "Instant discounts",
      text: "Use your coupon now",
    },
  ];

  return (
    <main className="px-6 py-16 min-h-screen bg-[radial-gradient(circle,_white_0%,_#5EC4E6_100%)]">
      <div className="flex flex-col xl:flex-row items-stretch justify-between gap-6 mt-15">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: easeInOut }}
          className="flex-1 max-w-48xl h-[80vh] flex justify-start relative">
          {/* Scrollable content */}
          <div className="w-full h-full backdrop-blur-md bg-[#ffffff70] rounded-2xl shadow-lg border border-white/40 p-6 overflow-y-auto pb-32">
            <h2 className="text-4xl font-semibold text-[#333333] leading-relaxed max-w-2xl mt-4">
              Eco-Friendly Water Softening<br />Technology for a Healthier, Cleaner Home Water System
            </h2>
            <p className="text-lg mt-6 leading-8 text-[#333333]">
              No chemicals. No salts. Just pure, efficient water treatment for industry, agriculture, and home.
            </p>
            <ul className="p-4 space-y-6 mt-12 shadow-2xl">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 1.2,
                    duration: 0.6,
                    delay: index * 0.15, // stagger effect
                    ease: [0.42, 0, 0.58, 1] // easeInOut
                  }}
                  className="w-full flex gap-4 items-center"
                >
                  <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center shadow">
                    {feature.icon}
                  </div>
                  <h2 className="text-[#333] font-medium">{feature.text}</h2>
                </motion.li>
              ))}
            </ul>

          </div>

          {/* SVG Wave at Bottom */}
          <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
              <defs>
                <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5EC4E6" />
                  <stop offset="100%" stopColor="#b1eaef" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGradient)"
                d="M0,32L48,53.3C96,75,192,117,288,138.7C384,160,480,160,576,181.3C672,203,768,245,864,272C960,299,1056,309,1152,298.7C1248,288,1344,256,1392,240L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </svg>
          </div>

        </motion.div>

        {/* Center Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}


          className="flex-1 h-full md:h-[80vh] md:max-w-xl flex justify-center items-center">
          <div className="w-full h-full backdrop-blur-md bg-white/30 shadow-lg border border-white/40 p-6 rounded-t-2xl flex items-center justify-center">

            <div className="flex flex-col w-full h-full md:justify-between md:gap-0 gap-8">

              {/* Top Section - 40% Height on md+, auto on small */}
              <div className="md:h-[40%] flex items-center">
                <div className="self-start rounded-2xl shadow-2xl w-full p-4 flex justify-center">
                  <Image src={Product} width={300} height={200} alt="Product" />
                </div>
              </div>

              {/* Middle Section - 5% Height on md+, auto on small */}
              <div className="md:h-[5%] flex items-center justify-center">
                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl text-lg font-semibold 
                  transform hover:scale-105 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                  View Products
                </button>
              </div>

              {/* Bottom Section - 40% Height on md+, auto on small */}
              <div className="md:h-[40%] flex items-center justify-end">
                <div className="w-full h-full">
                  <Slider />
                </div>
              </div>

            </div>
          </div>
        </motion.div>



        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: easeInOut }}

          className="flex-1 max-w-2xl h-[80vh] flex justify-end relative">
          <div className="w-full h-full backdrop-blur-md bg-[#d1f4e870] rounded-2xl shadow-lg border border-white/40 p-6 flex-col items-center justify-center relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 p-4 md:p-8 shadow rounded-xl ">
              {application.map((item, index) => (
                <div
                  key={index}
                  className="w-full shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-lg p-6 flex flex-col items-center space-y-4 bg-[#ffffffde] "
                >
                  {/* Icon Section */}
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
                    {item.icon}
                  </div>

                  {/* Heading and Text Section */}
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 text-center">
                    {item.heading}
                  </h3>
                  <p className="text-gray-600 text-center text-sm md:text-base">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>


            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-xl text-lg font-semibold 
              transform hover:scale-105 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl">
              Explore More
            </button>
            <button className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-xl text-lg font-semibold 
              transform hover:scale-105 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl md:ml-9">
              Contact Us
            </button>
          </div>

          {/* Decorative SVG */}
          <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1440 320"
              className="transform rotate-y-180 "
            >
              <defs>
                <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#5EC4E6" />
                  <stop offset="100%" stopColor="#b1eaef" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGradient)"
                d="M0,32L48,53.3C96,75,192,117,288,138.7C384,160,480,160,576,181.3C672,203,768,245,864,272C960,299,1056,309,1152,298.7C1248,288,1344,256,1392,240L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </svg>
          </div>

        </motion.div>

      </div>
    </main>
  );
};

export default Main;
