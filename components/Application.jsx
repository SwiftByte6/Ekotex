'use client'
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Happy from '@/public/NewImage/Resisdentail.jpg'
import Hotel from '@/public/Application/Hotel.jpg'
import factory from '@/public/NewImage/Factory.jpg'
import Agri from '@/public/NewImage/agriculture.png'

const categories = [
  {
    id: 1,
    title: "Housing Societies",
    img: Happy,
    desc: "Complete hard water treatment for apartments. Protect unified building pipelines, storage tanks, and individual geysers from limescale damage without salt refills or chemicals.",
    link: "/solutions/pipeline-descaling-system-apartments"
  },
  {
    id: 2,
    title: "Commercial",
    img: Hotel,
    desc: "Scale-free solutions for hotels, hospitals, and office buildings. Protect industrial boilers, cooling towers, and chillers while reducing energy consumption by up to 15%.",
    link: "/application/Commercial"
  },
  {
    id: 3,
    title: "Industrial",
    img: factory,
    desc: "Advanced industrial anti scaling system for heavy-duty protection. Prevent scale in heat exchangers, CNC machines, and massive pipeline networks with zero downtime.",
    link: "/application/Industrial"
  },
  {
    id: 4,
    title: "Agriculture",
    img: Agri,
    desc: "The definitive borewell water scaling solution for farmers. Prevent calcium buildup in drip irrigation lines and submersible pumps to ensure uniform water delivery.",
    link: "/application/Agricultural"
  },
];

const Application = () => {
  const [active, setActive] = useState(2);
  const Router = useRouter();

  return (
    <section id="applications" className="min-h-screen py-20 px-4 bg-gray-50 flex items-center">
      <div className="max-w-7xl mx-auto w-full">

        {/* Header Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Applications
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            Discover innovative solutions that transform your experience across every sector.
          </p>
        </div>

        {/* Accordion Grid */}
        <div className="flex flex-col md:flex-row md:h-[600px] h-auto gap-2 md:gap-4">
          {categories.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setActive(item.id)}
              onClick={() => Router.push(item.link)}
              className={`relative cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 ease-out
                ${active === item.id ? 'md:flex-[3] flex-[3]' : 'md:flex-[1] flex-[1]'}
                group h-full min-h-[200px]
              `}
            >
              {/* Background Image */}
              <Image
                src={item.img}
                alt={`${item.title} - Ekotex Electronic Water Descaler Application`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
                quality={85}
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className={`absolute inset-0 bg-white/20 transition-opacity duration-300
                ${active === item.id ? 'opacity-90' : 'opacity-60 hover:opacity-80'}
              `} />
              <div className={`absolute inset-0  bg-gradient-to-b from-transparent via-transparent  to-black transition-opacity duration-300
                ${active === item.id ? 'opacity-90' : 'opacity-60 hover:opacity-80'}
              `} />

              {/* Content */}
              <div className={`absolute bottom-0 left-0 p-6 md:p-8 w-full transition-all duration-300`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-white text-2xl md:text-3xl font-bold">
                      {item.title}
                    </h3>

                    {/* Description - Only visible if active */}
                    <div className={`overflow-hidden transition-all duration-500 ${active === item.id ? 'max-h-32 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                      <p className="text-white text-sm md:text-base leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Icon Circle */}
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 flex-shrink-0 ml-4
                    ${active === item.id ? 'hover:bg-white hover:rotate-45 transition-colors duration-300 hover:border-none hover:text-black border text-white rotate-45' : 'bg-white/30 text-gray-900'}
                  `}>
                    <ArrowUpRight size={24} className='hover:-rotate-45' />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Application;
