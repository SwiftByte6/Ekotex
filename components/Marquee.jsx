'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const Marquee = () => {
  const marqueeImages = [
    '/Marqueeimage/01.svg',
    '/Marqueeimage/02.svg',
    '/Marqueeimage/03.svg',
    '/Marqueeimage/04.svg',
    '/Marqueeimage/05.svg',
    '/Marqueeimage/06.svg',
    '/Marqueeimage/07.svg',
    '/Marqueeimage/08.svg',
    '/Marqueeimage/09.svg',
    '/Marqueeimage/10.svg',
  ];

  return (
    <div className="w-full overflow-hidden bg-sky-500 py-4">
      <motion.div
        className="flex w-max gap-20"
        initial={{ x: 0 }}
        animate={{ x: '-50%' }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Duplicated set for smooth loop */}
        {[...marqueeImages, ...marqueeImages].map((image, index) => (
          <div key={index} className="flex-shrink-0">
            <Image
              src={image}
              alt={`Ekotex electronic water descaler feature icon ${index + 1}`}
              width={100}
              height={100}
              className="object-contain"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
