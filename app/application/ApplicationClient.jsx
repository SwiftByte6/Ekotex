'use client'
import React from 'react';
import { motion } from 'framer-motion';
import {
    FaTshirt,
    FaUser,
    FaWrench,
    FaUtensils,
} from 'react-icons/fa';
import { applicationAreas } from '@/data/Application';

const ApplicationClient = () => {
    const benefits = [
        {
            id: 1,
            icon: <FaTshirt className="text-3xl text-[#187B9D]" />,
            title: "Softer, Brighter Laundry",
            description: "Experience softer clothes and brighter colors with every wash. Say goodbye to stiff, dull laundry.",
            image: '/NewImage/fabric.jpg'
        },
        {
            id: 2,
            icon: <FaUser className="text-3xl text-[#2C9E4B]" />,
            title: "Healthier Skin & Hair",
            description: "Soft water retains natural moisture in your skin and hair. Feel the difference after just one shower.",
            image: '/NewImage/beuty.jpg'
        },
        {
            id: 3,
            icon: <FaWrench className="text-3xl text-[#187B9D]" />,
            title: "Extended Appliance Life",
            description: "Prevent scale build-up and boost the efficiency and lifespan of your home appliances.",
            image: '/NewImage/pipe.jpg'
        },
        {
            id: 4,
            icon: <FaUtensils className="text-3xl text-[#2C9E4B]" />,
            title: "Cleaner, Spotless Dishes",
            description: "Say goodbye to streaks and spots. Enjoy sparkling clean dishes and glassware.",
            image: '/NewImage/dish.png'
        },
    ];

    return (
        <div className="bg-white">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20 bg-gradient-to-r from-[#E0F7FA] to-[#E8F5E9]"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-[#187B9D] mb-4">
                    Everyday Benefits of Soft Water
                </h1>
                <p className="text-gray-600 max-w-xl mx-auto text-lg">
                    Discover how EKOTEX electronic water descalers enhance your lifestyle with clean, soft water.
                </p>
            </motion.div>

            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-10 '>
                <ul className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {Object.entries(applicationAreas).map(([category, areas]) => (
                        <section key={category}>
                            <h3 className="text-xl font-semibold text-[#5ca934] capitalize mb-3">
                                {category}
                            </h3>
                            <ul className="list-disc list-inside space-y-1 text-gray-700">
                                {areas.map((area, idx) => (
                                    <li key={idx}>{area}</li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </ul>
            </div>

            {/* Benefits Grid */}
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-2">
                {benefits.map((benefit, index) => (
                    <motion.div
                        key={benefit.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="rounded-3xl overflow-hidden shadow-xl bg-white hover:shadow-2xl transition-shadow duration-300"
                    >
                        <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden">
                            <img
                                src={benefit.image}
                                alt={`${benefit.title} - Benefit of Ekotex Hard Water Solution`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        </div>
                        <div className="p-6 bg-white relative z-10">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-3 rounded-full bg-[#E0F2F1]">
                                    {benefit.icon}
                                </div>
                                <h2 className="text-xl font-semibold text-gray-800">{benefit.title}</h2>
                            </div>
                            <p className="text-gray-600 text-base leading-relaxed">
                                {benefit.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#187B9D] to-[#2C9E4B] py-20 px-6 text-white text-center rounded-t-3xl"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Transform Your Water Quality?
                </h2>
                <p className="max-w-2xl mx-auto mb-8 text-white/90">
                    Discover a better way to live. Clean, soft, healthy water is just a step away.
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-[#187B9D] px-6 py-3 rounded-xl text-lg font-semibold shadow-md hover:shadow-xl transition-all"
                    onClick={() => window.location.href = '/#contact'}
                >
                    Get Free Assessment
                </motion.button>
            </motion.div>
        </div>
    );
};

export default ApplicationClient;
