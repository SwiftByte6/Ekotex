'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Industry from '@/public/Application/Hotel.jpg'
import WaterQualityChart from './WaterQualityChart'

const Commercial = () => {
    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex flex-col md:flex-row gap-10 items-start justify-between">
                
                {/* LEFT CONTENT */}
                <motion.div 
                    className="md:w-1/2 bg-white rounded-xl shadow-lg p-8"
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">Commercial Water Treatment</h1>
                    <p className="text-gray-600 mb-6">
                        Businesses face unique water quality challenges that can impact operations, customer satisfaction, and equipment longevity. Our commercial solutions are designed for restaurants, hotels, office buildings, and retail spaces.
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-gray-700 text-lg mb-6">
                        <li>Reduces maintenance costs for water-using equipment</li>
                        <li>Improves efficiency of water heaters and boilers</li>
                        <li>Enhances food and beverage quality in restaurants</li>
                        <li>Reduces cleaning time and chemical usage</li>
                        <li>Extends the life of linens and towels in hospitality</li>
                    </ul>

                    <div className="flex gap-4">
                        <button className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all">
                            Business Consultation
                        </button>
                        <button className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all">
                            ROI Calculator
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
                    {/* Image */}
                    <div className="flex justify-center items-center mb-6">
                        <Image src={Industry} width={600} height={300} alt="Hotel Image" className="rounded-lg shadow-lg" />
                    </div>

                    {/* Success Story */}
                    <div className="mt-6 w-full bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-2xl font-semibold text-blue-700 mb-4">Success Story: Grand Hotel</h2>
                        <p className="text-gray-600 mb-4">
                            The Grand Hotel was spending over $45,000 annually on maintenance for their water systems, with frequent equipment failures and guest complaints about water quality.
                        </p>
                        <div className="text-gray-700">
                            <p><strong>Annual Maintenance Cost</strong> Reduced by 78%</p>
                            <p><strong>Equipment Lifespan</strong> Increased by 65%</p>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default Commercial;
