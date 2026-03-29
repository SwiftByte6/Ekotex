'use client'
import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLeaf
} from 'react-icons/fa';

const Footer = () => {
  const router = useRouter();

  return (
    <footer className="bg-[#0A1F2D] text-gray-200 py-12 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/children.jpg"
          alt="Footer Background"
          fill
          className="object-cover opacity-20"
          priority={false}
        />
      </div>

      {/* Large Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none tracking-widest">
        <h1 className="text-[10rem] md:text-[20rem] font-bold text-white/5 whitespace-nowrap">
          EKOTEX
        </h1>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 sm:grid-cols-1 gap-10 relative z-10">
        {/* Column 1: About */}
        <div>
          <h1 className="text-2xl font-bold text-green-400 mb-2">Ekotex</h1>
          <p className="text-sm leading-relaxed">
            Energizing Future, eMpowering Excellence.
          </p>
          <p className="text-xs mt-2 text-gray-400">
            ISO 9001:2015 certified company offering salt-free, eco-friendly water descaling systems for homes, industries & agriculture.
          </p>
        </div>

        {/* Column 2: Company */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Company</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="/about-us" className="hover:text-green-400">About Us</a></li>
            <li><a href="/review#applications" className="hover:text-green-400">Application</a></li>
            <li><a href="#" className="hover:text-green-400">Careers</a></li>
            <li><a href="#" className="hover:text-green-400">Our Team</a></li>
            <li><a href="/blog" className="hover:text-green-400">Blog</a></li>
          </ul>
        </div>

        {/* Column 3: Service Areas */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Service Areas</h2>
          <p className="text-sm text-gray-300 mb-3">
            Proudly serving customers across India. Our solutions reach homes, industries, and agriculture nationwide.
          </p>
          <a href="#" className="text-green-400 hover:underline text-sm">Explore Our Reach</a>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-sm flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <div className="text-gray-400 text-center md:text-left">
          © 2025 Ekotex Electrificient. All rights reserved.
        </div>

        <div className="flex space-x-4 text-sm gap-3">
          <button
            onClick={() => router.push('/PrivacyPolicy')}
            className="hover:text-green-400 bg-transparent border-none cursor-pointer p-0 m-0 text-inherit"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => router.push('/Terms-of-service')}
            className="hover:text-green-400 bg-transparent border-none cursor-pointer p-0 m-0 text-inherit"
          >
            Terms of Service
          </button>
          <button
            onClick={() => router.push('/sitemap.xml')}
            className="hover:text-green-400 bg-transparent border-none cursor-pointer p-0 m-0 text-inherit"
          >
            Sitemap
          </button>
        </div>

        {/* Payment or Social Icons */}
        <div className="flex space-x-3 text-xl text-gray-400">
          {/* Replace with FaCcVisa etc. if payment is required */}
          <a href=""><FaFacebook className="hover:text-green-400" /></a>
          <a href="#"><FaInstagram className="hover:text-green-400" /></a>
          <a href="https://www.linkedin.com/in/ekotex-electrificient-337a1236b/"><FaLinkedin className="hover:text-green-400" /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
