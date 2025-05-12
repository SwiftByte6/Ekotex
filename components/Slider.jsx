"use client"
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './styles.css';

import Img1 from '@/public/sliderImage/image1.jpg'
import Img2 from '@/public/sliderImage/image2.jpg'
import Img3 from '@/public/sliderImage/image3.png'
import Img4 from '@/public/sliderImage/image4.png'

// import required modules
import { Pagination,Autoplay} from 'swiper/modules';
import Image from 'next/image';

export default function Slider() {
  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
       
        modules={[Autoplay,Pagination]}
        className="mySwiper"
      >
        <SwiperSlide><Image src={Img1} width={500} height={400} alt='Slider1'/></SwiperSlide>
        <SwiperSlide><Image src={Img2} width={500} height={400} alt='Slider2'/></SwiperSlide>
        <SwiperSlide><Image src={Img3} width={500} height={400} alt='Slider3'/></SwiperSlide>
        <SwiperSlide><Image src={Img4} width={500} height={400} alt='Slider4'/></SwiperSlide>
        
      </Swiper>
    </>
  );
}
