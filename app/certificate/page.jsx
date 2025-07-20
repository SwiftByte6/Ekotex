import Image from 'next/image';
import React from 'react'
import { FiAward } from "react-icons/fi";

export const metadata = {
  title: 'Certifications & Awards | Ekotex Electrificient',
  description: 'View certifications and awards for Ekotex Electrificient, the leading electronic water descaler and eco-friendly hard water treatment device provider.',
  keywords: [
    'certifications',
    'awards',
    'electronic water descaler',
    'eco-friendly limescale remover',
    'hard water treatment device',
    'company recognition',
  ],
  openGraph: {
    title: 'Certifications & Awards | Ekotex Electrificient',
    description: 'View certifications and awards for Ekotex Electrificient, the leading electronic water descaler and eco-friendly hard water treatment device provider.',
    url: 'https://www.ekotexelectrificient.com/certificate',
    type: 'website',
    images: [
      {
        url: '/certificate/Logo.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex certifications and awards',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Certifications & Awards | Ekotex Electrificient',
    description: 'View certifications and awards for Ekotex Electrificient, the leading electronic water descaler and eco-friendly hard water treatment device provider.',
    images: ['/certificate/Logo.png'],
    creator: '@ekotex',
  },
};

const Page = () => {
  const certificates = [
  {
    img: '/certificate/c1.jpg',
    description: 'CE Compliance – Certified under EU regulations for product safety and conformity (EU 2009/48/EC).',
  },
  {
    img: '/certificate/c2.jpg',
    description: 'GMP Certified – Ensures adherence to Good Manufacturing Practices for consistent product quality.',
  },
  {
    img: '/certificate/c3.jpg',
    description: 'ISO 14001:2015 – Certified for Environmental Management Systems, promoting sustainable operations.',
  },
  {
    img: '/certificate/c4.jpg',
    description: 'ISO 9001:2015 – International Quality Management Certification for reliable, high-standard production.',
  },
  {
    img: '/certificate/c5.jpg',
    description: 'IEC Certificate – Authorized Importer-Exporter by the Government of India for global trade operations.',
  },
  {
    img: '/certificate/c6.jpg',
    description: 'Startup India – Recognized as an official DPIIT-certified Agri-Tech startup by the Govt. of India.',
  },
];

  return (
    <div className='container mx-auto px-4 py-10 flex flex-col items-center w-full'>
      {/* Header Section */}
      <div className='flex flex-col items-center justify-center w-full mb-10'>
        <div className='h-20 w-20 bg-gradient-to-r from-cyan-400 to-blue-600 text-white border rounded-full flex items-center justify-center text-2xl font-bold'>
          <FiAward size={40} />
        </div>
        <h1 className='text-2xl md:text-5xl font-bold mt-4 text-center'>Our Affliciations </h1>
        <p className='text-center md:text-2xl text-gray-600 max-w-5xl mt-4'>
          Showcasing our commitment to excellence, quality, and industry leadership through recognized certifications and prestigious awards.
        </p>
      </div>

      {/* Stats Grid */}
      <div className=' gap-6 w-full max-w-[350px]'>
        {[
          { count: "6", description: "Active Certifications" },
          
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
