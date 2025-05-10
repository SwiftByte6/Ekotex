'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import logo from '@/public/Logo.png'
import { useRouter } from 'next/navigation'
import { IoReorderThreeOutline } from 'react-icons/io5'
import { IoMdClose } from 'react-icons/io'

const Headear = () => {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const headings = ["Home", "About us", "Specialized in", "Our Product", "Application", "Clients", "Gallary", "Enquiry", "Review", "Contact us"]

  return (
    <div>
      <nav className='bg-gradient-to-r from-[#024769] to-[#0073A6]  flex justify-between items-center px-7 py-2 shadow-md relative z-50'>
        <div className=''>
          <Image src={logo} height={80} width={80} alt='logo' className='cursor-pointer' onClick={() => router.push('/')} />
        </div>

        {/* Desktop Navigation */}
        <div className='hidden xl:flex gap-8 text-white font-medium text-lg'>
          {headings.map((item, index) => (
            <h1
              key={index}
              className='hover:text-[#3D9A50] transition-all duration-200 cursor-pointer'
              onClick={() => router.push(`/${item.toLowerCase().replace(/\s+/g, '-')}`)}
            >
              {item}
            </h1>
          ))}
        </div>

        {/* Hamburger Icon */}
        <div className='xl:hidden text-white'>
          <IoReorderThreeOutline size={40} onClick={() => setMenuOpen(true)} />
        </div>
      </nav>

      {/* Mobile Side Menu */}
      <div className={`fixed top-0 right-0 h-full w-3/4 bg-white shadow-2xl transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-40`}>
        <div className='flex justify-between items-center px-5 py-4 border-b'>
          <Image src={logo} height={60} width={60} alt='logo' />
          <IoMdClose size={30} onClick={() => setMenuOpen(false)} className='cursor-pointer text-gray-700' />
        </div>

        <div className='flex flex-col px-6 py-4 gap-5 text-gray-800 text-base font-semibold'>
          {headings.map((item, index) => (
            <span
              key={index}
              className='hover:text-[#3D9A50] transition-all duration-150 cursor-pointer'
              onClick={() => {
                router.push(`/${item.toLowerCase().replace(/\s+/g, '-')}`)
                setMenuOpen(false)
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {menuOpen && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black opacity-40 z-30"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </div>
  )
}

export default Headear
