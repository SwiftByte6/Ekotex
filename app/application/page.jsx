'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaTshirt, 
  FaUser, 
  FaWrench, 
  FaUtensils, 
  FaWater, 
  FaSoap 
} from 'react-icons/fa';

const Application = () => {
  const benefits = [
    {
      id: 1,
      icon: <FaTshirt className="text-4xl text-[#187B9D]" />,
      title: "Softer, Brighter Laundry",
      description: "Experience noticeably softer clothes and brighter colors with every wash. Our water softener removes hard minerals that can make fabrics stiff and dull, leaving your laundry feeling fresh and looking vibrant.",
      image: '/gallery/office1.jpeg'
    },
    {
      id: 2,
      icon: <FaUser className="text-4xl text-[#2C9E4B]" />,
      title: "Healthier Skin & Hair",
      description: "Say goodbye to dry, itchy skin and dull hair. Soft water helps your skin retain its natural moisture and makes your hair more manageable. You'll notice the difference after just one shower.",
      image: '/gallery/office2.jpeg'
    },
    {
      id: 3,
      icon: <FaWrench className="text-4xl text-[#187B9D]" />,
      title: "Extended Appliance Life",
      description: "Protect your investment in home appliances. Soft water prevents scale buildup in washing machines, dishwashers, and water heaters, helping them run more efficiently and last longer.",
      image: '/gallery/office3.jpeg'
    },
    {
      id: 4,
      icon: <FaUtensils className="text-4xl text-[#2C9E4B]" />,
      title: "Cleaner, Spotless Dishes",
      description: "Enjoy sparkling clean dishes without water spots. Soft water eliminates mineral deposits that can leave unsightly spots and streaks on your glassware and dishes.",
      image: '/gallery/office4.jpeg'
    },
    {
      id: 5,
      icon: <FaWater className="text-4xl text-[#187B9D]" />,
      title: "Reduced Plumbing Issues",
      description: "Prevent costly plumbing repairs by eliminating scale buildup in pipes and fixtures. Soft water helps maintain clear water flow and extends the life of your plumbing system.",
      image: '/gallery/office5.jpeg'
    },
    {
      id: 6,
      icon: <FaSoap className="text-4xl text-[#2C9E4B]" />,
      title: "Better Soap Efficiency",
      description: "Get more value from your cleaning products. Soft water allows soaps and detergents to work more effectively, meaning you can use less while achieving better results.",
      image: '/gallery/office6.png'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-b-3xl bg-gradient-to-r from-[#187B9D]/20 to-[#2C9E4B]/20 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#187B9D] to-[#2C9E4B] mb-4">
            Everyday Benefits
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Discover how our water softener transforms your daily life with cleaner, softer water throughout your home.
          </p>
        </div>
      </motion.div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 mb-16 last:mb-0`}
          >
            {/* Image Section */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full lg:w-1/2">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-full bg-gradient-to-r from-[#187B9D]/10 to-[#2C9E4B]/10">
                    {benefit.icon}
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-800">{benefit.title}</h2>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#187B9D] to-[#2C9E4B] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Water?
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Experience the difference soft water can make in your home. Contact us today for a free consultation.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-[#187B9D] px-8 py-3 rounded-xl text-lg font-semibold 
              transform hover:shadow-xl transition-all duration-300 shadow-lg"
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Application;
