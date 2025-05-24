'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import ReviewSlider from '@/components/ReviewSlider/ReviewSlider';

const Review = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-b-3xl bg-gradient-to-r from-[#187B9D]/20 to-[#2C9E4B]/20 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#187B9D] to-[#2C9E4B] mb-4">
            Customer Success Stories
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Hear from our satisfied customers about their experience with our water treatment solutions.
          </p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Featured Video Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="relative md:h-[60vh] rounded-2xl overflow-hidden ">
             <video
                        autoPlay
                        controls
                        muted
                        loop
                        className="w-full h-full object-fit"
                    >
                        <source src="/videos/feedback.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#187B9D]/10 to-[#2C9E4B]/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-[#187B9D]">JD</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">John Doe</h3>
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "The water softener has completely transformed our home. Our clothes are softer, 
                our skin feels better, and we've noticed a significant reduction in our water bills. 
                The installation was quick and professional."
              </p>
            </div>
          </motion.div>

          {/* Review Slider Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              More Customer Reviews
            </h2>
            <div className="h-[400px]">
              <ReviewSlider />
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { number: "250+", label: "Happy Customers" },
            { number: "4.9", label: "Average Rating" },
            { number: "98%", label: "Would Recommend" }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#187B9D] to-[#2C9E4B]">
                {stat.number}
              </h3>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#187B9D] to-[#2C9E4B] py-16 px-4 sm:px-6 lg:px-8 mt-12"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join Our Satisfied Customers
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Experience the difference our water treatment solutions can make in your home or business.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-[#187B9D] px-8 py-3 rounded-xl text-lg font-semibold 
              transform hover:shadow-xl transition-all duration-300 shadow-lg"
          >
            Get Started Today
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Review;
