'use client'
import React, { useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import ReviewSlider from '@/components/ReviewSlider/ReviewSlider';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';
import Image from 'next/image';
import { metadata } from './metadata';

const Review = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const images = [
    {
      id: 1,
      src: '/gallery/office1.jpeg',
      alt: 'Office Image 1',
      aspectRatio: '4/3',
    },
    {
      id: 2,
      src: '/gallery/office2.jpeg',
      alt: 'Office Image 2',
      aspectRatio: '3/4',
    },
    {
      id: 3,
      src: '/gallery/office3.jpeg',
      alt: 'Office Image 3',
      aspectRatio: '16/9',
    },
    {
      id: 4,
      src: '/gallery/office4.jpeg',
      alt: 'Office Image 4',
      aspectRatio: '1/1',
    },
    {
      id: 5,
      src: '/gallery/office5.jpeg',
      alt: 'Office Image 5',
      aspectRatio: '4/3',
    },
    {
      id: 6,
      src: '/gallery/office6.png',
      alt: 'Office Image 6',
      aspectRatio: '3/4',
    },
    {
      id: 7,
      src: '/gallery/office7.png',
      alt: 'Office Image 7',
      aspectRatio: '16/9',
    },
   
  ];
    const infiniteImages = [...images, ...images, ...images];

  return (
    <>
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
                  <span className="text-2xl font-bold text-[#187B9D]">DK</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">Deepak Kumar</h3>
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
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 py-12 px-4 sm:px-6 lg:px-8">
          {/* Header with Animated Background */}
          <div className="relative overflow-hidden rounded-3xl mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-[#187B9D]/20 to-[#2C9E4B]/20 animate-gradient"></div>
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative text-center py-16 px-4"
            >
              <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#187B9D] to-[#2C9E4B] mb-4">
                Our Gallery
              </h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore our water treatment solutions through our comprehensive gallery of installations, 
                systems, and success stories.
              </p>
            </motion.div>
          </div>
    
          {/* Main Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto mb-16">
            {images.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                          {image.icon}
                        </div>
                        <h3 className="text-lg font-semibold">{image.alt}</h3>
                      </div>
                      <p className="text-sm opacity-90">{image.category}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
    
          {/* Infinite Scroll Section */}
          <div className="relative overflow-hidden py-8 bg-gradient-to-r from-[#187B9D]/10 to-[#2C9E4B]/10 rounded-3xl">
            <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-5"></div>
            <div className="relative">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-[#187B9D]">
                Our Success Stories
              </h2>
              <div className="flex gap-4 animate-scroll">
                {infiniteImages.map((image, index) => (
                  <motion.div
                    key={`${image.id}-${index}`}
                    className="flex-shrink-0 w-64"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                        <div className="absolute bottom-4 left-4 text-white">
                          <div className="flex items-center gap-2">
                            <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                              {image.icon}
                            </div>
                            <h3 className="text-sm font-semibold">{image.alt}</h3>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
    
          {/* Lightbox */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                onClick={() => setSelectedImage(null)}
              >
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.9 }}
                  className="relative max-w-4xl w-full"
                  onClick={e => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
                  >
                    <IoClose size={32} />
                  </button>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                    <Image
                      src={selectedImage.src}
                      alt={selectedImage.alt}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                        {selectedImage.icon}
                      </div>
                      <h3 className="text-xl font-semibold">{selectedImage.alt}</h3>
                    </div>
                    <p className="text-sm opacity-90 mt-2">{selectedImage.category}</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
    </>
  );
};

export default Review;
