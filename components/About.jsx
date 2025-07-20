'use client'
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaLeaf, FaIndustry, FaHome, FaGlobe } from 'react-icons/fa';
import { MdWaterDrop, MdSpeed, MdSecurity } from 'react-icons/md';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stats = [
    { icon: <FaLeaf className="text-3xl text-green-500" />, label: "Years of Expertise", value: "25+" },
    { icon: <FaGlobe className="text-3xl text-blue-500" />, label: "Countries Served", value: "18+" },
    { icon: <FaIndustry className="text-3xl text-purple-500" />, label: "Systems Installed", value: "5,000+" },
    { icon: <MdSpeed className="text-3xl text-yellow-500" />, label: "Energy Saved", value: "30% Avg" }
  ];

  const features = [
    { icon: <MdWaterDrop className="text-2xl" />, title: "Eco-Friendly", desc: "No chemicals or salts needed" },
    { icon: <MdSecurity className="text-2xl" />, title: "Reliable", desc: "Premium stainless steel construction" },
    { icon: <FaHome className="text-2xl" />, title: "Versatile", desc: "Perfect for any application" }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-white via-sky-50 to-[#EAF7FF] text-gray-800">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 px-6 py-16">
        {/* Heading */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
            About EKOTEX System
          </h1>
          <div className="w-32 h-1 mx-auto mt-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left - Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 z-10"></div>
              <Image
                src="/about-hero.jpg"
                alt="Ekotex electronic water descaler system for hard water treatment - eco-friendly solution"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative Circle */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full opacity-20 blur-2xl"></div>
          </motion.div>

          {/* Right - Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                Advanced Water Treatment Technology
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                EKOTEX is a revolutionary water treatment system that operates on 12–24V, consuming only
                60W of power. Built with premium Stainless Steel 304 and copper coils, it handles up to
                30 m³/h capacity while staying 100% eco-friendly — no salt or chemicals.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                Our innovation promotes greener turf, enhances natural crop taste, and minimizes the
                need for chemicals. Whether it's for light or heavy industries, EKOTEX boosts energy
                efficiency, extends equipment life, and ensures rapid ROI through minimal maintenance.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white mb-3">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-6"
            >
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold">
                Learn Our Story
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave SVG */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg
          className="relative block w-full h-24"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,149.3C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default About;
