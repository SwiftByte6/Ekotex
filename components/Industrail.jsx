'use client'
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import IndustrialImg from '@/public/Application/factory.jpg' // Replace with actual image path

const Industrail = () => {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-50 to-white">
         <section className="relative h-[60vh] w-full overflow-hidden">
              <Image
                src={Banner}
                alt="EKOTEX commercial installation in India"
                layout="fill"
                objectFit="cover"
                priority
                className="brightness-75"
              />
              <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center text-white text-center px-4">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-2">EKOTEX for Commercial Buildings in India</h1>
                  <p className="text-lg md:text-xl">Revolutionizing scale-free water for sustainable Indian infrastructure</p>
                </div>
              </div>
            </section>
      {/* SECTION 1: INTRO + FEATURES */}
      <div className="flex flex-col md:flex-row gap-10 items-start justify-between">
        {/* LEFT COLUMN */}
        <motion.div
          className="md:w-1/2 bg-white rounded-xl shadow-lg p-8"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Industrial Water Solutions</h1>
          <p className="text-gray-600 mb-6">
            Manufacturing and industrial processes require specialized water treatment solutions to ensure operational efficiency, equipment protection, and regulatory compliance. Our industrial systems are built for reliability and performance.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 text-lg mb-6">
            <li>Custom-engineered solutions for specific industries</li>
            <li>Prevents scale formation in industrial equipment</li>
            <li>Reduces energy consumption in heating systems</li>
            <li>Improves product quality in manufacturing</li>
            <li>Ensures compliance with environmental regulations</li>
          </ul>
          <div className="flex gap-4">
            <button className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md shadow-md transition-all">
              Industrial Assessment
            </button>
            <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-md transition-all">
              Technical Specifications
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN - IMAGE */}
        <motion.div
          className="md:w-1/2"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Image src={IndustrialImg} width={600} height={300} alt="Industrial water descaler installation - Ekotex hard water treatment device" className="rounded-lg shadow-lg" />
        </motion.div>
      </div>

      {/* SECTION 2: INDUSTRIAL APPLICATIONS */}
      <motion.div
        className="mt-16 bg-white rounded-xl shadow-lg p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Industrial Applications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Application Cards */}
          <div className="p-4 bg-gray-100 rounded-md shadow-sm">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Manufacturing</h3>
            <p className="text-gray-600">
              Precision water quality for production processes and equipment protection.
            </p>
          </div>

          <div className="p-4 bg-gray-100 rounded-md shadow-sm">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Pharmaceutical</h3>
            <p className="text-gray-600">
              Ultra-pure water systems for pharmaceutical production and research.
            </p>
          </div>

          <div className="p-4 bg-gray-100 rounded-md shadow-sm">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Power Generation</h3>
            <p className="text-gray-600">
              Boiler feed water treatment and cooling tower solutions.
            </p>
          </div>

          <div className="p-4 bg-gray-100 rounded-md shadow-sm">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Food & Beverage</h3>
            <p className="text-gray-600">
              Food-grade water treatment for production and processing.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Industrail
