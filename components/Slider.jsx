"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Img1 from "@/public/NewImage/header.png";

export default function Slider() {
  return (
    <div className="w-full overflow-hidden">
      <Swiper
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className="w-full"
      >
        {[1, 2].map((_, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
              <Image
                src={Img1}
                alt={`Slide ${idx + 1}`}
                fill
                className="object-contain "
                priority
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
