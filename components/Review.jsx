'use client'
import React from 'react'
import ReviewSlider from './ReviewSlider/ReviewSlider'
import { motion } from 'framer-motion';


const Review = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-sky-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
            Client Reviews
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our customers have to say about our water
            softening solutions.
          </p>
          <div className="w-32 h-1 mx-auto mt-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
        </motion.div>

        {/* Review Slider Section */}
        <div className="relative">
          <div className="absolute top-1/2 left-0 w-full h-32 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl -translate-y-1/2"></div>
          <div className="relative z-10">
            <ReviewSlider />
          </div>
        </div>

        {/* Trusted By Section */}

      </div>
    </div>
  )
}

export default Review
