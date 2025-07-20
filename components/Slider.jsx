"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Img1 from "@/public/NewImage/header.png"; // ✅ Ensure path is correct

export default function Slider() {
  return (
    <div className="w-full h-full overflow-hidden">
      <Swiper
        slidesPerView={1}
        loop
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[Autoplay]}
        className="w-full "
      >
       
          <SwiperSlide  className="relative h-full">
            <div className=" w-full ">
              <div className="w-full  flex justify-center items-center bg-gray-100">
                <img
                  src="/NewImage/header.png"
                  alt="Ekotex electronic water descaler product banner - hard water treatment device"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="relative h-full">
            <div className=" w-full ">
              <div className="w-full  flex justify-center items-center bg-gray-100">
                <img
                  src="/NewImage/FramerFinal1.png"
                  alt="Before and after water scale treatment with electronic water descaler"
                  className="max-w-full max-h-full object-contain md:object-center md:object-cover"
                />
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide  className="relative h-full">
            <div className=" w-full ">
              <div className="w-full  flex justify-center items-center bg-gray-100">
                <img
                  src="/NewImage/EkoBanner.png"
                  alt="Eco-friendly limescale remover banner - Ekotex non-chemical water conditioner"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </SwiperSlide>
       
      </Swiper>
    </div>
  );
}
