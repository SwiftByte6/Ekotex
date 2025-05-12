'use client'
import React, { useState } from 'react'
import { FaMicrochip, FaDraftingCompass, FaNetworkWired, FaLeaf, FaCogs, FaTree } from 'react-icons/fa';
import Image from 'next/image';
import Img1 from '@/public/images/pcb-assembly.png'
import Img2 from '@/public/images/Electronics.jpg'
import Img3 from '@/public/images/Iot.jpg'
import Img4 from '@/public/images/Solar.jpg'
import Img5 from '@/public/images/Machine.jpg'
import Img6 from '@/public/images/Farmer.jpg'

const Specialized = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const services = [
        {
            title: "PCB Assembly & Manufacturing",
            description: "State-of-the-art PCB assembly services with advanced SMT technology, automated optical inspection, and rigorous quality control processes.",
            cta: "Learn More",
            image: Img1,
            icon: FaMicrochip,
            color: "from-blue-500 to-blue-600"
        },
        {
            title: "Custom Electronics Design",
            description: "Expert electronics design services from concept to production, including schematic design, PCB layout, and prototype development.",
            cta: "Learn More",
            image: Img2,
            icon: FaDraftingCompass,
            color: "from-purple-500 to-purple-600"
        },
        {
            title: "IoT & Embedded Systems",
            description: "Innovative IoT solutions and embedded systems development, from sensor integration to complete connected device ecosystems.",
            cta: "Learn More",
            image: Img3,
            icon: FaNetworkWired,
            color: "from-green-500 to-green-600"
        },
        {
            title: "Sustainable Manufacturing",
            description: "Eco-friendly electronics manufacturing with focus on energy efficiency, waste reduction, and sustainable practices throughout production.",
            cta: "Learn More",
            image: Img4,
            icon: FaLeaf,
            color: "from-emerald-500 to-emerald-600"
        },
        {
            title: "Electromechanical Assembly",
            description: "Precision electromechanical assembly services combining electronic and mechanical components for complex industrial applications.",
            cta: "Learn More",
            image: Img5,
            icon: FaCogs,
            color: "from-orange-500 to-orange-600"
        },
        {
            title: "Tree Planting Initiative",
            subtitle: "One Order, One Tree",
            description: "For every order placed, we plant a tree. Join us in our commitment to environmental sustainability and creating a greener future.",
            cta: "Learn More",
            image: Img6,
            icon: FaTree,
            color: "from-teal-500 to-teal-600"
        }
    ];

    return (
        <div className='min-h-screen w-full bg-gradient-to-b from-sky-50 to-white py-16 px-4 sm:px-6 lg:px-8'>
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-800">Specialized Services</h1>
                    <p className='mt-4 text-lg text-gray-600 max-w-2xl mx-auto'>
                        Advanced electronics manufacturing and design solutions delivered by industry experts,
                        combining innovation with sustainable practices
                    </p>
                    <div className="w-24 mx-auto mt-4 border-b-4 border-[#5EC4E6] rounded-full"></div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div 
                                key={index} 
                                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                {/* Image Container */}
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        layout="fill"
                                        objectFit="cover"
                                        className="transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-b from-transparent to-black/60`} />
                                </div>

                                {/* Content Container */}
                                <div className="p-6 relative">
                                    {/* Icon */}
                                    <div className={`absolute -top-8 right-6 w-16 h-16 rounded-full bg-gradient-to-r ${service.color} 
                                        flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="text-2xl text-white" />
                                    </div>

                                    {/* Title and Subtitle */}
                                    <div className="mt-4">
                                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-[#5EC4E6] transition-colors duration-300">
                                            {service.title}
                                        </h3>
                                        {service.subtitle && (
                                            <h4 className="text-sm font-semibold text-[#5EC4E6] mt-1">
                                                {service.subtitle}
                                            </h4>
                                        )}
                                    </div>

                                    {/* Description */}
                                    <p className="mt-4 text-gray-600 line-clamp-3">
                                        {service.description}
                                    </p>

                                    {/* CTA Button */}
                                    <button className="mt-6 inline-flex items-center text-[#5EC4E6] font-semibold group-hover:text-[#4db3d3] transition-colors duration-300">
                                        {service.cta}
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
                                <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 
                                    transition-opacity duration-300`} />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default Specialized
