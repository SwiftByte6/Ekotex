'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import logo from '@/public/Logo.png'
import { useRouter } from 'next/navigation'
import { IoReorderThreeOutline } from 'react-icons/io5'
import { IoMdClose } from 'react-icons/io'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { IoCallOutline } from "react-icons/io5";

const Headear = () => {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()
  const [isActive, setIsActive] = useState(0)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > window.innerHeight * 0.05)
  })

  const headings = [ "Home","About us", "Branches", "Our Product", "Application", "CSR", "Review",  "Contact us"]

  const navigateTo = (item) => {
    if (item.toLowerCase() === 'contact us') {
      router.push('/#contact')
    } else {
      const path = item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`
      router.push(path)
    }
  }

  return (
    <>
      {/* Utility Bar */}
      <div className="w-full bg-gray-100 text-gray-700 text-sm flex justify-between items-center px-4 sm:px-8 py-2">
        <div className="flex items-center gap-2">
          <span className='flex items-center justify-center gap-2'>
            <div>Customer Care</div>
            <a href="tel:+919011189549" className=" hover:underline"> +91 9011189549 </a>
          </span>
     
         
        </div>
        <div className="flex items-center gap-4 text-gray-600">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF className="hover:text-blue-600 transition" /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram className="hover:text-pink-500 transition" /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter className="hover:text-blue-400 transition" /></a>
        </div>
      </div>


        <motion.nav
          className={`fixed ${isScrolled?"top-0":"top-[32px] sm:top-[36px]"} left-0 w-full z-50 transition-all duration-300`}
          style={{
            backgroundColor: isScrolled ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0)',
            backdropFilter: isScrolled ? 'none' : 'blur(12px)',
            WebkitBackdropFilter: isScrolled ? 'none' : 'blur(12px)',
            boxShadow: isScrolled ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
          }}
        >
          <div className="h-16 sm:h-20 flex justify-between items-center px-3 sm:px-7">
            <div className="flex items-center h-full cursor-pointer" onClick={() => router.push('/')}>
          <Image
            src={logo}
            alt="Ekotex company logo - electronic water descaler brand"
            className="h-full w-auto object-contain"
            priority
          />
            </div>

            <div className="hidden md:flex lg:gap-8 gap-4 text-black font-semibold text-[clamp(0.95rem,0.5vw+0.85rem,1.15rem)]">
          {headings.map((item, index) => (
            <span
              key={index}
              className={`
              px-3 py-1 rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap
            ${index === isActive
              ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-md"
              : "hover:text-[#3D9A50]"}
              `}
              onClick={() => {
                  navigateTo(item)
                  setIsActive(index)
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <div className="md:hidden text-black">
            <IoReorderThreeOutline size={28} onClick={() => setMenuOpen(true)} />
          </div>
        </div>
      </motion.nav>

      {/* Mobile Side Menu */}
      <div className={`fixed top-0 right-0 h-full w-[280px] sm:w-[320px] bg-white shadow-2xl transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50 overflow-y-auto`}>
        <div className="flex justify-between items-center px-3 py-3 sm:px-4 sm:py-4 border-b">
          <Image src={logo} height={40} width={40} priority alt="Ekotex company logo - electronic water descaler brand" className="object-contain" />
          <IoMdClose size={24} onClick={() => setMenuOpen(false)} className="cursor-pointer text-gray-700" />
        </div>

        <div className="flex flex-col px-3 py-3 sm:px-4 sm:py-4 gap-3 sm:gap-4 text-gray-800 font-semibold text-[clamp(1rem,1vw+0.8rem,1.1rem)]">
          {headings.map((item, index) => (
            <span
              key={index}
              className="hover:text-[#3D9A50] transition-all duration-150 cursor-pointer py-1.5 sm:py-2"
              onClick={() => {
                navigateTo(item)
                setMenuOpen(false)
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black opacity-40 z-30"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  )
}

export default Headear
