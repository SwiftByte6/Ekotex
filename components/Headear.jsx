'use client'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import logo from '@/public/Logo.png'
import { useRouter } from 'next/navigation'
import { IoReorderThreeOutline } from 'react-icons/io5'
import { IoMdClose } from 'react-icons/io'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

const Headear = () => {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > window.innerHeight * 0.1) {
      setIsScrolled(true)
    } else {
      setIsScrolled(false)
    }
  })

  const headings = ["Home", "About us", "Specialized in", "Our Product", "Application", "Gallary", "Enquiry", "Review", "Contact us"]

  return (
    <div>
      <motion.nav 
        className={`fixed w-full flex justify-between items-center px-7 py-2 shadow-md z-50 transition-colors duration-300`}
        style={{
          backgroundColor: isScrolled ? 'white' : 'rgba(250, 250, 250, 0.68)',
          backdropFilter: isScrolled ? 'none' : 'blur(8px)'
        }}
      >
        <div className=''>
          <h1 className="text-5xl font-extrabold cursor-pointer tracking-wide mt-2 mb-2 ml-2" onClick={() => router.push('/')} >
            <span className="text-[#187B9D]">EKO</span>
            <span className="text-[#2C9E4B]">TEX</span>
          </h1>
          {/* <Image src={logo} height={100} width={100} alt='logo' className='cursor-pointer' onClick={() => router.push('/')} /> */}
        </div>

        {/* Desktop Navigation */}
        <div className='hidden xl:flex gap-8 text-black font-medium text-lg'>
          {headings.map((item, index) => (
            <h1
              key={index}
              className='hover:text-[#3D9A50] transition-all duration-200 cursor-pointer'
              onClick={() => router.push(`${item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`}`)}
            >
              {item}
            </h1>
          ))}
        </div>

        {/* Hamburger Icon */}
        <div className='xl:hidden text-black'>
          <IoReorderThreeOutline size={40} onClick={() => setMenuOpen(true)} />
        </div>
      </motion.nav>

      {/* Mobile Side Menu */}
      <div className={`fixed top-0 right-0 h-full w-3/4 bg-white shadow-2xl transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-120`}>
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
                router.push(`${item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`}`)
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
