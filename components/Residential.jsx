'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

import WaterQualityChart from './WaterQualityChart'

const Residential = () => {
    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex flex-col md:flex-row gap-10 items-start justify-between">
                
                {/* LEFT CONTENT */}
                <motion.div 
                    className="md:w-1/2 bg-white rounded-xl shadow-md p-8"
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">Residential Water Softening</h1>
                    <p className="text-gray-600 mb-4">
                        Hard water can damage your home's plumbing, reduce the efficiency of water heaters, and leave spots on dishes and fixtures. Our residential water softening systems solve these problems while providing numerous benefits:
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-gray-700 text-[16px] mb-6">
                        <li>Extends the life of appliances and plumbing fixtures</li>
                        <li>Reduces soap and detergent usage by up to 50%</li>
                        <li>Eliminates scale buildup in pipes and water heaters</li>
                        <li>Softer skin and hair, reduced skin irritation</li>
                        <li>Brighter, softer laundry without harsh chemicals</li>
                    </ul>

                    <div className="flex gap-4">
                        <button className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all">
                            Free Home Assessment
                        </button>
                        <button className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all">
                            Learn More
                        </button>
                    </div>
                </motion.div>

                {/* RIGHT CONTENT */}
               <motion.div 
    className="md:w-1/2 flex flex-col gap-6"
    initial={{ x: 100, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.6, delay: 0.3 }}
>
    {/* Images */}
   <div className="flex justify-around items-center gap-6">
  <div className="text-center">
    <Image
      src="/Application/OldTap.jpg"
      height={200}
      width={300}
      alt="Old tap water before softening treatment"
      className="rounded-lg shadow-lg"
    />
    <h2 className="mt-2 text-red-500 font-semibold">Before Treatment</h2>
  </div>
  <div className="text-center">
    <Image
      src="/Application/NewTap.jpg"
      height={200}
      width={300}
      alt="New tap water after softening treatment"
      className="rounded-lg shadow-lg"
    />
    <h2 className="mt-2 text-green-600 font-semibold">After Treatment</h2>
  </div>
</div>


    {/* Chart */}
    <div className="mt-6 w-full bg-white rounded-lg shadow-md p-4">
        <WaterQualityChart />
    </div>
</motion.div>

            </div>
        </div>
    );
};

export default Residential;
