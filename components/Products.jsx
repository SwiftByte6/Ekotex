'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import React from 'react'


import Product from '@/data/ProductData'

const Products = () => {
  const whatsappLink = "https://wa.me/919011189549"

  const title = ["ALL", "Residential", "Commercial", "Industrial", "Agriculture"]
  const [activeIndex, setActiveIndex] = useState(0)

  const handleClick = (index) => {
    setActiveIndex(index)
  }

  const SmartKissan = [
    
    {
      id: 1,
      name: "Smart Kisan Two Phase DOL Auto Switch",
      category: "Agriculture",
      image: "/k2.webp", // replace with actual path
      description: "Auto switch for 2-phase irrigation, supports unbalance trip & auto delay.",
      price: "₹210",
      phase: "Two Phase",
      delay: "1 Min Auto ON / 5 Min Trip"
    },
    {
      id: 2,
      name: "Smart Kisan 3 Phase Mini Auto Switch",
      category: "Agriculture",
      image: "/k2.webp", // replace with actual path
      description: "Compact 3-phase switch for smart farming with pump automation features.",
      price: "₹110",
      phase: "Single Phase",
      delay: "1 Min Auto / 5 Min Trip"
    },
    {
      id: 3,
      name: "Smart Kisan Three Phase Semi Auto Switch",
      category: "Agriculture",
      image: "/k3.webp", // replace with actual path
      description: "Semi-auto switch with 3-min unbalanced trip setting, ideal for 3-phase loads.",
      price: "₹270",
      phase: "Three Phase",
      delay: "5 Min Trip / 3 Min Unbalance"
    },
    
  ]

  const filteredProducts = Product.filter((item) => {
    if (activeIndex === 0) return true;

    const selectedCategory = title[activeIndex];
    return item.category.includes(selectedCategory);
  });



  return (
    <div className='min-h-screen mt-25 flex flex-col items-center justify-center'>

      <div className='flex flex-wrap gap-4 justify-center mb-8'>
        {title.map((items, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={`text-lg font-semibold px-4 py-2 rounded-lg transition-colors duration-300 ${activeIndex === index ? 'bg-[#5ca934] text-white' : 'bg-gray-200 text-gray-700'
              }`}
          >
            {items}
          </button>
        ))}
      </div>


      {filteredProducts.map((device, id) => (
        <div
          key={id}
          className="bg-white rounded-xl shadow-md  overflow-hidden flex flex-col sm:flex-row w-full md:gap-10 max-w-5xl mx-auto my-4"
        >
          <div className="relative w-full sm:w-1/2 h-64 sm:h-auto">
            <Image
              src={device.image}
              alt={`Ekotex ${device.name} - ${device.category} electronic water descaler`}
              fill
              className="object-contain"
            />
          </div>

          <div className="p-4 sm:w-1/2 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-[#5ca934]">
                {device.name} <span className="text-sm text-gray-500">({device.category})</span>
              </h2>

              <p className="text-sm text-gray-600 mb-4">{device.description}</p>

              <ul className="text-sm text-gray-700 space-y-1.5">
                <li><strong>Device ID:</strong> {device.id}</li>
                <li><strong>Pipe Diameter:</strong> {device.pipe_diameter}</li>
                <li><strong>Capacity:</strong> {device.max_capacity}</li>
                <li><strong>Voltage:</strong> {device.voltage}</li>
             

                <li><strong>Band Width:</strong> {device.band_width}</li>
              
                <li><strong>Frequency Range:</strong> {device.frequency_range}</li>
                
                {device.programs && <li><strong>Programs:</strong> {device.programs}</li>}
              </ul>
            </div>

            <a href={whatsappLink}
            target='_blank'
            rel="noopener noreferrer"
            >
              <button
                className="bg-gradient-to-l from-cyan-400 to-blue-600 text-white px-4 py-2 mt-4 rounded-2xl text-lg font-semibold transition-transform duration-200 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
              >
                Product Inquiry
              </button>
            </a>
          </div>
        </div>
      ))}


      {activeIndex === 0 || activeIndex === 4 ?
        <>
          {SmartKissan.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row w-full md:gap-10 max-w-5xl mx-auto my-4"
            >
              <div className="relative w-full sm:w-1/2 h-64 sm:h-auto">
                <Image
                  src={item.image}
                  alt={`Ekotex ${item.name} - ${item.category} hard water treatment device`}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-4 sm:w-1/2 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-[#5ca934]">
                    {item.name}{" "}
                    <span className="text-sm text-gray-500">(Agriculture)</span>
                  </h2>

                  <p className="text-sm text-gray-600 mb-4">
                    {item.description}
                  </p>

                  <ul className="text-sm text-gray-700 space-y-1.5">
                    <li><strong>Device ID:</strong> {item.id}</li>
                    <li><strong>Price:</strong> {item.price}</li>
                    <li><strong>Phase:</strong>{item.phase}</li>
                    <li><strong>Delay Settings:</strong> {item.delay}</li>
                  </ul>
                </div>

                <a href={whatsappLink}
                target='_blank'
            rel="noopener noreferrer">
              <button
                className="bg-gradient-to-l from-cyan-400 to-blue-600 text-white px-4 py-2 mt-4 rounded-2xl text-lg font-semibold transition-transform duration-200 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
              >
                Product Inquiry
              </button>
            </a>
              </div>
            </div>

          ))}
        </> : ""}

    </div>
  )
}

export default Products
