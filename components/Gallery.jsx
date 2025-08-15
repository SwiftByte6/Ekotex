'use client'

import React, { useState } from "react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import { motion } from "framer-motion"
import { IoClose } from "react-icons/io5"

const galleryImages = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  src: `/gallery/${i + 1}.jpg`,
  alt: `Ekotex Gallery Image ${i + 1} - Water treatment and installation photo`
}))

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  // Split images into 3 sliders
  const sliderImages = [
    galleryImages.slice(0, 3),
    galleryImages.slice(4, 8),
    galleryImages.slice(9, 12),
    galleryImages.slice(13, 15),
    galleryImages.slice(16, 18)
 
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
      {sliderImages.map((images, idx) => (
        <Swiper
          key={idx}
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          loop
        >
          {images.map((image) => (
            <SwiperSlide key={image.id}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative aspect-[4/3] min-h-[400px] w-full overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      ))}

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="relative max-w-4xl w-full">
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1200}
              height={800}
              sizes="100vw"
              className="rounded-xl"
            />
            <button
              className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <IoClose size={24} />
            </button>
          </div>
        </motion.div>
      )}
    </section>
  )
}

export default Gallery
