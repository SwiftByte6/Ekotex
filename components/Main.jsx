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
import Slider from './Slider';
import { motion, easeInOut } from "framer-motion"; // Correct import

const Main = () => {
  const features = [
    { icon: <IoWaterSharp className="text-2xl text-blue-500" />, text: "Reduces scale buildup in pipes and equipment" },
    { icon: <TbPlant className="text-2xl text-green-600" />, text: "Improves water quality for plants and gardens" },
    { icon: <FaTools className="text-2xl text-yellow-600" />, text: "Extends lifespan of home appliances" },
    { icon: <AiFillThunderbolt className="text-2xl text-purple-500" />, text: "Energy-efficient and eco-friendly system" },
  ];

  const application = [
    { icon: <CiHeadphones className="text-2xl text-blue-500" />, heading: "Expert support", text: "Contact support team" },
    { icon: <IoIosThumbsUp className="text-2xl text-green-600" />, heading: "Perfect quality", text: "Perfect design quality" },
    { icon: <FaShieldAlt className="text-2xl text-yellow-600" />, heading: "Security checkout", text: "Safe and trustworthy" },
    { icon: <GiTwoCoins className="text-2xl text-purple-500" />, heading: "Instant discounts", text: "Use your coupon now" },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle,_white_0%,_#5EC4E6_100%)] px-4 sm:px-8 py-10">
      <div className="container mx-auto flex flex-col lg:flex-row gap-8 mt-20">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: easeInOut }}
          className="flex-1 bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg border border-white/40 p-6 flex flex-col gap-8 max-h-[85vh] overflow-y-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#333] leading-snug">
            Eco-Friendly Water Softening<br className="hidden sm:block" />Technology for a Healthier Home
          </h2>
          <p className="text-lg text-[#333] mt-2">
            No chemicals. No salts. Just pure, efficient water treatment for industry, agriculture, and home.
          </p>

          <ul className="space-y-4">
            {features.map((feature, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-white/70 rounded-full shadow">
                  {feature.icon}
                </div>
                <p className="text-[#333] font-medium">{feature.text}</p>
              </motion.li>
            ))}
          </ul>

          <div className="flex justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:scale-105 transition">
              View Products
            </button>
          </div>

          
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: easeInOut }}
          className="flex-1 bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg border border-white/40 p-6 max-h-[85vh] overflow-y-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {application.map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow hover:shadow-xl transition"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center">{item.heading}</h3>
                <p className="text-sm text-gray-600 text-center">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl font-medium hover:scale-105 transition">
              Explore More
            </button>
            <button className="border-2 border-blue-600 text-blue-600 bg-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 hover:text-white hover:scale-105 transition">
              Contact Us
            </button>
          </div>
          <div className="mt-4 h-[45%]">
            <Slider />
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Main;
