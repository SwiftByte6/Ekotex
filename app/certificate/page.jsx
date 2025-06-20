import Image from 'next/image';
import React from 'react'
import { FiAward } from "react-icons/fi";

const Page = () => {
  const certificates = [
    { img: '/certificate/c1.jpg', description: 'ISO 9001:2015 - Ensures quality management system standards are upheld.' },
    { img: '/certificate/c2.jpg', description: 'Environmental Responsibility - Recognition for eco-conscious manufacturing practices.' },
    { img: '/certificate/c3.jpg', description: 'Innovation Excellence - Awarded for product innovation and R&D.' },
    { img: '/certificate/c4.jpg', description: 'Global Export Standards - Certified for international trade and compliance.' },
    { img: '/certificate/c5.jpg', description: 'Sustainable Business Award - Honored for long-term eco-sustainability goals.' },
    { img: '/certificate/c6.jpg', description: 'Community Development Partner - Recognized for social impact initiatives.' },
  ]
  return (
    <div className='container mx-auto px-4 py-10 flex flex-col items-center w-full'>
      {/* Header Section */}
      <div className='flex flex-col items-center justify-center w-full mb-10'>
        <div className='h-20 w-20 bg-gradient-to-r from-cyan-400 to-blue-600 text-white border rounded-full flex items-center justify-center text-2xl font-bold'>
          <FiAward size={40} />
        </div>
        <h1 className='text-2xl md:text-5xl font-bold mt-4 text-center'>Our Certifications & Awards</h1>
        <p className='text-center md:text-2xl text-gray-600 max-w-5xl mt-4'>
          Showcasing our commitment to excellence, quality, and industry leadership through recognized certifications and prestigious awards.
        </p>
      </div>

      {/* Stats Grid */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl'>
        {[
          { count: "6", description: "Active Certifications" },
          { count: "0", description: "Awards Received" },
          { count: "2025", description: "Latest Achievement" }
        ].map((item, index) => (
          <div
            key={index}
            className='bg-white shadow-xl border border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center'
          >
            <div className='text-4xl font-bold '>{item.count}</div>
            <p className='text-gray-700 mt-2'>{item.description}</p>
          </div>
        ))}
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mx-auto py-10 px-4'>
        {certificates.map((cert, index) => (
          <div key={index} className='w-full bg-black/10 rounded-b-3xl shadow-md'>
            {/* Image Section */}
            <div className='relative w-full h-[300px]'>
              <Image
                src={cert.img}
                alt={`certificate-${index + 1}`}
                fill
                className='object-cover rounded-t-xl'
              />
            </div>
            {/* Description Section */}
            <div className='p-4 bg-white rounded-b-3xl'>
              <p className='text-sm text-gray-700'>{cert.description}</p>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  )
}

export default Page
