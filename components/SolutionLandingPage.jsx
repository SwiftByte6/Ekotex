'use client';
import React from 'react';
import Hero from '@/components/Hero';
import Application from '@/components/Application';
import Contact from '@/components/Contanct';
import Image from 'next/image';

const SolutionLandingPage = ({ title, description, features, benefitTitle, benefitText, imageUrl }) => {
    return (
        <div className="min-h-screen bg-white">
            {/* Mini Hero */}
            <div className="bg-gradient-to-r from-blue-900 to-cyan-700 text-white py-20 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">{title}</h1>
                    <p className="text-xl md:text-2xl text-cyan-100 max-w-3xl mx-auto">
                        {description}
                    </p>
                    <div className="mt-10">
                        <a href="#contact" className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-xl transition-all">
                            Request Free Site Assessment
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto py-20 px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-8">{benefitTitle}</h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            {benefitText}
                        </p>
                        <ul className="space-y-4">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-gray-700 font-medium">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src={imageUrl || "/Hero.png"}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Trust Section */}
            <div className="bg-gray-50 py-20 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-12">Why Choose Ekotex?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-md">
                            <div className="text-4xl mb-4">🛡️</div>
                            <h3 className="text-xl font-bold mb-2">10-Year Warranty</h3>
                            <p className="text-gray-600">Peace of mind with a decade of protection for your pipelines.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md">
                            <div className="text-4xl mb-4">🧂</div>
                            <h3 className="text-xl font-bold mb-2">Salt-Free Technology</h3>
                            <p className="text-gray-600">No chemicals, no salt, and zero maintenance required.</p>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md">
                            <div className="text-4xl mb-4">🇮🇳</div>
                            <h3 className="text-xl font-bold mb-2">Made in India</h3>
                            <p className="text-gray-600">Locally manufactured solutions tailored for Indian water conditions.</p>
                        </div>
                    </div>
                </div>
            </div>

            <Contact />
        </div>
    );
};

export default SolutionLandingPage;
