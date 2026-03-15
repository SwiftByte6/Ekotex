'use client'
import React from "react";
import { RiPlantLine } from "react-icons/ri";
import { FaDroplet } from "react-icons/fa6";
import Image from "next/image";
import Forest from '@/public/blue.png'
import { useRouter } from "next/navigation";

const AboutUsClient = ({ metadata }) => {
    const router = useRouter();
    const features = [
        {
            title: "No Chemicals or Salt Required",
            description:
                "EKOTEX systems use innovative physical water treatment technology that works without adding any chemicals or salt, making it safe for you and the environment.",
        },
        {
            title: "Zero Maintenance",
            description:
                "Designed for simplicity and durability, EKOTEX requires no maintenance, servicing, or replacement parts — install it and forget it.",
        },
        {
            title: "Eco-Friendly and Cost-Effective",
            description:
                "By preventing scale buildup naturally, EKOTEX improves appliance efficiency and lifespan, helping you save on energy and repair costs.",
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero/About Block */}
            <div className="relative shadow-2xl px-6 py-16 flex flex-col items-center text-center md:px-20 overflow-hidden min-h-[400px] flex justify-center">
                <Image
                    src="/NewImage/About.png"
                    alt="About Ekotex Background"
                    fill
                    priority
                    className="object-cover z-0"
                />
                <div className="max-w-4xl relative z-10 bg-white/10 backdrop-blur-sm p-8 rounded-lg">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">About EKOTEX</h1>
                    <p className="text-lg md:text-2xl leading-relaxed mb-8">
                        Pioneering eco-friendly water softening solutions since 2010. <br />
                        We're on a mission to transform the way water is experienced across households, residential communities, commercial spaces, and agricultural landscapes — all while protecting our planet.          </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => router.push('our-product')}
                            className="bg-green-400 font-semibold px-8 py-2 rounded hover:bg-green-500 transition">
                            Our Product
                        </button>
                        <button
                            onClick={() => router.push('/#contact')}
                            className="bg-white border-3 border-green-400 font-semibold px-8 py-2 rounded hover:bg-green-500 transition">
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>

            <div>
                <h1 className="text-center mt-10 text-4xl">About Owner & Vision</h1>
                <div className="grid md:grid-cols-2 grid-cols-1 gap-8 px-6 md:px-20 py-12">
                    <div className="bg-gray-50 rounded-2xl p-6 md:p-10 shadow-lg flex flex-col md:flex-row items-center gap-6">
                        <div className="w-50 h-50 relative rounded-full overflow-hidden shadow-md flex-shrink-0">
                            <Image
                                src="/Owner1.jpg"
                                alt="Amol Khairnar - Director of Ekotex"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="text-gray-700 text-sm md:text-base relative">
                            <p>
                                <span className=" font-bold text-lg block mb-2">Director's Vision</span>
                                At Ekotex, My vision is to create a future where sustainable water solutions are accessible, reliable, and built to last.
                                <br />
                                <span className="font-bold absolute right-3">~Amol Khairnar</span>
                            </p>
                        </div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-6 md:p-10 shadow-lg flex flex-col md:flex-row items-center gap-6">
                        <div className="w-50 h-50 relative rounded-full overflow-hidden shadow-md flex-shrink-0">
                            <Image
                                src="/Owner2.jpg"
                                alt="Pravin Khairnar - Managing Director of Ekotex"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="text-gray-700 text-sm md:text-base relative">
                            <p>
                                <span className=" font-bold text-lg block mb-2">Managing Director's Vision</span>
                                At Ekotex, my vision is simple yet powerful to engineer water treatment technologies that redefine reliability, efficiency, and sustainability.
                                <br />
                                <span className="font-bold absolute right-3">~Pravin Khairnar</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 grid-cols-1 gap-8 px-6 md:px-20 py-12">
                <div className="bg-gray-50 rounded-2xl p-6 md:p-10 shadow-md">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 flex justify-center items-center bg-green-100 rounded-full"><RiPlantLine className="text-green-600" size={30} /></div>
                        <h2 className="text-2xl font-bold text-gray-800">Who We Are</h2>
                    </div>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                        At <strong>EKOTEX</strong>, we believe in creating cleaner, healthier water for every home.
                    </p>
                </div>

                <div className=" rounded-2xl p-6 md:p-10 shadow-md border-l-4 border-green-600">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 flex justify-center items-center bg-green-100 rounded-full"><FaDroplet className="text-green-600" size={30} /></div>
                        <h2 className="text-2xl font-bold text-gray-800">Why Choose Ekotex?</h2>
                    </div>
                    <ul className="space-y-4 mt-4">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-green-600 text-xl mt-1">✔️</span>
                                <div>
                                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                                    <p className="text-gray-700">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="min-h-screen relative flex items-center justify-center bg-gray-100">
                <div className="absolute top-0 left-0 w-full h-full z-0">
                    <Image
                        src={Forest}
                        alt="Ekotex Green Promise - Reforestation Initiatives"
                        fill
                        className="object-cover"
                        loading="lazy"
                    />
                </div>
                <div className="relative z-10 text-center px-6 md:px-10 max-w-4xl">
                    <div className="text-white mb-8">
                        <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">Our Green Promise</h1>
                        <h2 className="text-xl text-[#1c201f] font-bold md:text-2xl drop-shadow-md">
                            We Treat Water, And We Give Back
                        </h2>
                    </div>
                    <div className="bg-white bg-opacity-90 rounded-xl shadow-lg p-6 md:p-10 mx-auto">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                <span className="text-[#1ef701] font-bold text-xl select-none">🌱</span>
                            </div>
                            <div>
                                <h2 className="text-xl md:text-2xl font-semibold text-gray-800">Greener with Every Step</h2>
                                <p className="text-sm md:text-base text-gray-600">
                                    Supporting reforestation as part of our sustainability mission.
                                </p>
                            </div>
                        </div>
                        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                            At <span className="font-semibold">EKOTEX</span>, sustainability is more than a promise—it’s a practice.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUsClient;
