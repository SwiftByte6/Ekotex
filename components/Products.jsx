'use client'
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaWater, FaIndustry, FaHome, FaLeaf, FaTools, FaShieldAlt } from 'react-icons/fa';
import { MdWaterDrop, MdSpeed, MdSecurity } from 'react-icons/md';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const categories = [
    { id: 'all', name: 'All Products', icon: <FaWater className="text-2xl" /> },
    { id: 'residential', name: 'Residential', icon: <FaHome className="text-2xl" /> },
    { id: 'commercial', name: 'Commercial', icon: <FaIndustry className="text-2xl" /> },
    { id: 'industrial', name: 'Industrial', icon: <FaTools className="text-2xl" /> },
  ];

  const products = [
    {
      id: 1,
      name: "EKOTEX Home Plus",
      category: "residential",
      description: "Advanced water treatment system for homes, ensuring pure and healthy water for your family.",
      features: ["60W Power Consumption", "Stainless Steel 304", "Eco-Friendly"],
      image: "/products/home-plus.jpg",
      icon: <MdWaterDrop className="text-3xl" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "EKOTEX Business Pro",
      category: "commercial",
      description: "High-capacity water treatment solution for businesses, hotels, and commercial spaces.",
      features: ["30 m³/h Capacity", "Energy Efficient", "Low Maintenance"],
      image: "/products/business-pro.jpg",
      icon: <FaIndustry className="text-3xl" />,
      color: "from-purple-500 to-indigo-500"
    },
    {
      id: 3,
      name: "EKOTEX Industrial Max",
      category: "industrial",
      description: "Heavy-duty water treatment system for industrial applications and large-scale operations.",
      features: ["High Flow Rate", "Durable Construction", "Smart Control"],
      image: "/products/industrial-max.jpg",
      icon: <FaTools className="text-3xl" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      name: "EKOTEX Eco Shield",
      category: "residential",
      description: "Environmentally conscious water treatment system with advanced filtration technology.",
      features: ["Zero Chemicals", "Smart Monitoring", "Easy Installation"],
      image: "/products/eco-shield.jpg",
      icon: <FaLeaf className="text-3xl" />,
      color: "from-teal-500 to-cyan-500"
    },
    {
      id: 5,
      name: "EKOTEX Security Plus",
      category: "commercial",
      description: "Secure and reliable water treatment system with advanced monitoring capabilities.",
      features: ["Real-time Monitoring", "Auto Shutdown", "Remote Control"],
      image: "/products/security-plus.jpg",
      icon: <FaShieldAlt className="text-3xl" />,
      color: "from-orange-500 to-red-500"
    },
    {
      id: 6,
      name: "EKOTEX Power Max",
      category: "industrial",
      description: "High-performance water treatment system for power plants and heavy industries.",
      features: ["High Capacity", "Energy Efficient", "Smart Control"],
      image: "/products/power-max.jpg",
      icon: <MdSpeed className="text-3xl" />,
      color: "from-yellow-500 to-orange-500"
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our range of innovative water treatment solutions designed for every need
          </p>
          <div className="w-32 h-1 mx-auto mt-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"></div>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105
                ${activeCategory === category.id 
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
                }`}
            >
              {category.icon}
              <span className="font-semibold">{category.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
              </div>

              {/* Content Container */}
              <div className="p-6 relative">
                {/* Icon */}
                <div className={`absolute -top-8 right-6 w-16 h-16 rounded-full bg-gradient-to-r ${product.color}
                  flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                  {product.icon}
                </div>

                {/* Title and Description */}
                <div className="mt-4">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="mt-6 inline-flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                  Learn More
                  <svg 
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Hover Effect Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${product.color} opacity-0 group-hover:opacity-5 
                transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
