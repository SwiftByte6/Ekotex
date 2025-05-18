import React from 'react';
import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 sm:grid-cols-1 gap-8">
        {/* Logo & About */}
        <div>
          <h1 className="text-xl font-bold text-white mb-2">Ekotex</h1>
          <p className="text-sm mb-2">Energizing Future, eMpowering Excellence.</p>
          <p className="text-xs text-gray-400">
            ISO 9001:2015 certified company providing innovative water softening solutions for homes and businesses worldwide.
          </p>
        </div>

        {/* Company */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-white">Company</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">About Us</a></li>
            <li><a href="#" className="hover:text-blue-400">Careers</a></li>
            <li><a href="#" className="hover:text-blue-400">Our Team</a></li>
            <li><a href="#" className="hover:text-blue-400">Sustainability</a></li>
            <li><a href="#" className="hover:text-blue-400">Blog</a></li>
          </ul>
        </div>

        {/* Service Areas */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-white">Service Areas</h2>
          <p className="text-sm text-gray-300 mb-2">
            We proudly serve customers across India with our Pan-India presence, delivering quality water softening solutions wherever you are.
          </p>
          <a href="#" className="text-blue-400 hover:underline text-sm">Learn More About Our Reach</a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-sm flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 text-center md:text-left mb-3 md:mb-0">
          © 2025 Ekotex Water Softening Solutions. All rights reserved.
        </div>
        <div className="flex space-x-4 mb-3 md:mb-0">
          <a href="#" className="hover:text-blue-400">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400">Terms of Service</a>
          <a href="#" className="hover:text-blue-400">Sitemap</a>
        </div>
        <div className="flex space-x-3 text-2xl">
          <FaCcVisa />
          <FaCcMastercard />
          <FaCcAmex />
          <FaCcPaypal />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
