'use client'

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './styles.css';
import { motion } from 'framer-motion';

import { testimonials } from '@/data/Testimonial';

export default function ReviewSlider() {
    return (
        <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            }}
            pagination={{ 
                clickable: true,
                dynamicBullets: true,
            }}
            autoplay={{
                delay: 3000,
                disableOnInteraction: false,
            }}
            effect="fade"
            className="mySwiper"
        >
            {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-6 md:p-8 transform hover:scale-105 transition-all duration-300"
                    >
                        {/* Quote Icon */}
                        <div className="text-blue-500/20 mb-4">
                            <FaQuoteLeft className="text-4xl" />
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <FaStar 
                                    key={i}
                                    className={`text-lg ${
                                        i < testimonial.rating 
                                            ? 'text-yellow-400' 
                                            : 'text-gray-300'
                                    }`}
                                />
                            ))}
                        </div>

                        {/* Review Text */}
                        <p className="text-gray-700 text-base md:text-lg mb-6 line-clamp-4">
                            "{testimonial.text}"
                        </p>

                        {/* Reviewer Info */}
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                                {testimonial.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-800">
                                    {testimonial.name}
                                </h4>
                                <p className="text-sm text-gray-500">
                                    {testimonial.role}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
