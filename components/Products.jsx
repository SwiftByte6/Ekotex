import Image from 'next/image'
import React from 'react'
import product from '@/public/product1.png'
import Product from '@/data/ProductData'

const Products = () => {


  console.log(Product);


  return (
    <div className='min-h-screen'>
      {Product.map((device, id) => (
        <div key={id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row w-full md:gap-10 max-w-5xl mx-auto my-4">
          <div className="relative w-full sm:w-1/2 h-64 sm:h-auto">
            <Image
              src={device.image}
              alt="Device Image"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 sm:w-1/2">
            <h2 className="text-xl font-semibold mb-2">Device ID: {device.id}</h2>
            <ul className="text-sm text-gray-700 space-y-1.5">
              <li><strong>Pipe Diameter:</strong> {device.maxPipeDiameter}</li>
              <li><strong>Capacity:</strong> {device.maxCapacity}</li>
              <li><strong>Voltage:</strong> {device.voltage}</li>
              <li><strong>Wattage:</strong> {device.wattage}</li>
              <li><strong>Impulse Bands:</strong> {device.impulseBands}</li>
              <li><strong>Band Width:</strong> {device.bandWidth}</li>
              <li><strong>Dimensions:</strong> {device.dimensions}</li>
              <li><strong>Frequency:</strong> {device.frequencyRange}</li>
              <li><strong>Required Space:</strong> {device.requiredSpace}</li>
              <li><strong>Programs:</strong> {device.programs}</li>
            </ul>
            <button className= 'bg-gradient-to-l from-cyan-400 to-blue-600 text-white px-4 py-2 mt-4 rounded-2xl text-xl  font-semibold transition-transform duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 hover:scale-[1.05] cursor-pointer'>
                Product Inquiry
            </button>
          </div>
        </div>
      ))}

    </div>
  )
}

export default Products
