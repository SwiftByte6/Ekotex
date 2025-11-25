'use client';
import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { MdMail } from "react-icons/md";
import { FaClock } from "react-icons/fa";
import { FaMapPin } from "react-icons/fa";
import Image from 'next/image';
import { branchesData } from '@/data/branchData';

const Page = () => {
    return (
        <div className="mt-20 min-h-screen bg-white text-black p-2">
            <section className="max-w-6xl mx-auto px-4">
                {/* Heading */}
                <div className="text-center space-y-2 mb-10">
                    <h1 className="text-[clamp(1.5rem,2vw+1rem,3rem)] font-bold">Head Office</h1>
                    <div className="h-1 mx-auto w-16 bg-black rounded-full"></div>
                </div>

                {/* Content */}
                <div className="flex flex-col md:flex-row gap-11 bg-gray-200/30 p-3 ">

                    {/* Left Side */}
                    <div className="flex flex-col md:w-1/2  rounded-lg p-6 space-y-6 ">
                        <h2 className="text-center font-bold text-[clamp(1.5rem,2.5vw,2.5rem)]">
                            Head Office – Nashik
                        </h2>

                        {/* Address */}
                        <div className="flex items-start gap-3">
                            <FaLocationDot className="text-xl" />
                            <div>
                                <h3 className="font-semibold">Address</h3>
                                <p>Plot no. B19/18 ,
                                    Coca cola Compound,
                                    Behind Kimpals Piping Systems ,<br />
                                    MIDC Ambad Nashik,
                                    Maharshtra-422010</p>
                            </div>
                        </div>

                        {/* Contact Number */}
                        <div className="flex items-start gap-3">
                            <IoCall className="text-xl" />
                            <div>
                                <h3 className="font-semibold">Contact Number</h3>
                                <a href="tel:+919011189549" className=" hover:underline">
                                    +91 9011189549
                                </a>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-start gap-3">
                            <MdMail className="text-xl" />
                            <div>
                                <h3 className="font-semibold">Email</h3>
                                <a href="mailto:ekotexelectrficient@gmail.com" className="text-gray-800 hover:underline">
                                    ekotexelectrficient@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Office Hours */}
                        <div className="flex items-start gap-3">
                            <FaClock className="text-xl" />
                            <div>
                                <h3 className="font-semibold">Office Hours</h3>
                                <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
                            </div>
                        </div>

                        {/* Branch Manager */}
                        <div className="border-t border-black pt-4">
                            <h3 className="font-semibold">Branch Manager</h3>
                            <p className="font-medium">Amol</p>
                            <p>12 Years experience</p>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3 pt-4">
                            <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition">
                                <IoCall /> Call Now
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 border border-black rounded hover:bg-gray-100 transition">
                                Get Direction
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 border border-black rounded hover:bg-gray-100 transition">
                                Whatsapp
                            </button>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="md:w-1/2 space-y-4">
                        <div className="w-full h-[400px] rounded-lg overflow-hidden   shadow-sm">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3750.2262991156135!2d73.7537672!3d19.956983100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddebc597fe986b%3A0x4f2203e54094e185!2sEkotex%20Electrificient!5e0!3m2!1sen!2sin!4v1747030410401!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ekotex Electrificient Location"
                                style={{ border: 0 }}
                            ></iframe>
                        </div>

                        {/* Images */}
                       
                    </div>
                </div>
            </section>

            {/* Our Branches Section */}
            <section className="bg-gray-100 py-10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center space-y-2 mb-10">
                        <h1 className="text-[clamp(1.5rem,2vw+1rem,3rem)] font-bold">Our Branches</h1>
                        <div className="h-1 mx-auto w-16 bg-black rounded-full"></div>
                    </div>

                    {/* 4-Column Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {branchesData.map((branch) => (
                            <div
                                key={branch.id}
                                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 relative"
                            >
                                {/* Coming Soon Badge */}
                                {branch.comingSoon && (
                                    <div className="absolute top-4 right-4  bg-stone-900/70 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md z-10">
                                        Coming Soon ...
                                    </div>
                                )}

                                {/* Image */}
                                <div className="relative h-48 bg-gray-200">
                                    {branch.image ? (
                                        <Image
                                            src={branch.image}
                                            alt={`${branch.city} Branch`}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
                                            <FaMapPin className="text-6xl text-gray-500" />
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-5 space-y-3">
                                    {/* City Name */}
                                    <div className="flex items-center gap-2">
                                        <FaMapPin className="text-xl text-blue-600" />
                                        <h3 className="font-bold text-xl">{branch.city}</h3>
                                    </div>
                                    <p className="text-sm text-gray-600">{branch.openedDate}</p>

                                    {/* Address */}
                                    <div className="flex items-start gap-2">
                                        <FaLocationDot className="text-lg text-gray-700 mt-1 flex-shrink-0" />
                                        <p className="text-sm text-gray-700 line-clamp-3">{branch.address}</p>
                                    </div>

                                    {/* Contact */}
                                    <div className="flex items-center gap-2">
                                        <IoCall className="text-lg text-green-600" />
                                        <a
                                            href={`tel:${branch.phone}`}
                                            className="text-sm text-gray-700 hover:text-blue-600 hover:underline"
                                        >
                                            {branch.phone}
                                        </a>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-center gap-2">
                                        <MdMail className="text-lg text-red-600" />
                                        <a
                                            href={`mailto:${branch.email}`}
                                            className="text-sm text-gray-700 hover:text-blue-600 hover:underline truncate"
                                        >
                                            {branch.email}
                                        </a>
                                    </div>

                                    {/* Office Hours */}
                                    <div className="flex items-start gap-2">
                                        <FaClock className="text-lg bt mt-1" />
                                        <p className="text-sm text-gray-700">{branch.officeHours}</p>
                                    </div>

                                    {/* Branch Manager */}
                                    <div className="border-t border-gray-200 pt-3">
                                        <p className="text-xs font-semibold text-gray-600">{branch.managerTitle}</p>
                                        <p className="text-sm font-bold text-gray-800">{branch.managerName}</p>
                                        <p className="text-xs text-gray-500">{branch.managerExperience}</p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap gap-2 pt-3">
                                        {!branch.comingSoon ? (
                                            <>
                                                <a
                                                    href={`tel:${branch.phone}`}
                                                    className="flex items-center gap-1 px-3 py-2 bg-black text-white text-xs rounded hover:bg-gray-800 transition"
                                                >
                                                    <IoCall /> Call
                                                </a>
                                                <a
                                                    href={branch.mapLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1 px-3 py-2 border border-black text-xs rounded hover:bg-gray-100 transition"
                                                >
                                                    Direction
                                                </a>
                                                <a
                                                    href={`https://wa.me/${branch.phone.replace(/\D/g, '')}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1 px-3 py-2 border border-black text-xs rounded hover:bg-gray-100 transition"
                                                >
                                                    WhatsApp
                                                </a>
                                            </>
                                        ) : (
                                            <button
                                                disabled
                                                className="w-full px-3 py-2 bg-gray-300 text-gray-600 text-xs rounded cursor-not-allowed"
                                            >
                                                Opening Soon
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Page
