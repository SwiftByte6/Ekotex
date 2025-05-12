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
import Product from '@/public/Product1.png';
import Slider from './Slider';
import { easeInOut, motion } from "motion/react";

const Hero = () => {
  const features = [
    { icon: <IoWaterSharp className="text-2xl text-blue-500" />, text: "Reduces scale buildup in pipes and equipment" },
    { icon: <TbPlant className="text-2xl text-green-600" />, text: "Improves water quality for plants and gardens" },
    { icon: <FaTools className="text-2xl text-yellow-600" />, text: "Extends lifespan of home appliances" },
    { icon: <AiFillThunderbolt className="text-2xl text-purple-500" />, text: "Energy-efficient and eco-friendly system" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Water effect background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white opacity-50">
        <div className="absolute inset-0 bg-[url('/water-pattern.png')] opacity-10 animate-float"></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#333333] leading-tight">
                Eco-Friendly Water Softening<br />Technology for a Healthier, Cleaner Home Water System
              </h2>
              <p className="text-lg mt-6 leading-8 text-[#333333] max-w-2xl">
                No chemicals. No salts. Just pure, efficient water treatment for industry, agriculture, and home.
              </p>
            </motion.div>

            {/* Features List */}
            <ul className="space-y-6">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.6,
                    ease: [0.42, 0, 0.58, 1]
                  }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md">
                    {feature.icon}
                  </div>
                  <h2 className="text-[#333] font-medium text-lg">{feature.text}</h2>
                </motion.li>
              ))}
            </ul>

            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex justify-center lg:justify-start"
            >
              <Image src={Product} width={400} height={300} alt="Product" className="rounded-lg shadow-xl" />
            </motion.div>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex justify-center lg:justify-start"
            >
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl text-lg font-semibold 
                  transform hover:scale-105 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                View Products
              </button>
            </motion.div>
          </div>

          <div className="flex-1">
            <Slider />
          </div>
        </div>
      </div>
    </main>
  )
}

export default Hero
