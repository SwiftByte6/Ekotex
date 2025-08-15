import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { MdMail } from "react-icons/md";
import { FaClock } from "react-icons/fa";
import { FaMapPin } from "react-icons/fa";
import Image from 'next/image';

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
                            <p>25 Years experience</p>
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
                        <div className="flex gap-4">
                            <div className="flex-1 h-[150px] bg-gray-100 border  flex items-center justify-center text-sm">
                                Exterior View
                            </div>
                            <div className="flex-1 h-[150px] bg-gray-100 border  flex items-center justify-center text-sm">
                                Interior View
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-gray-100 md:px-52 py-10">
                <div className="text-center space-y-2 mb-10">
                    <h1 className="text-[clamp(1.5rem,2vw+1rem,3rem)] font-bold">Our Branches</h1>
                    <div className="h-1 mx-auto w-16 bg-black rounded-full"></div>
                </div>

                {/* Horizontal Card */}
                <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-lg overflow-hidden">

                    {/* Image Section */}
                    <div className="md:w-1/2 flex items-center justify-center">
                        <Image
                            src="/BengaluruOffice.jpg"
                            width={400}
                            height={400}
                            alt="Bengaluru Branch"
                            className="w-[90%] h-[90%] object-cover"
                        />
                    </div>

                    {/* Content Section */}
                    <div className="p-6 space-y-6 md:w-1/2 flex flex-col justify-between">
                        <div className="space-y-4">
                            {/* Location */}
                            <div className="flex items-start gap-3">
                                <FaMapPin className="text-xl" />
                                <div>
                                    <h3 className="font-semibold">Bengaluru</h3>
                                    <p>Opened Aug 2025</p>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="flex items-start gap-3">
                                <FaLocationDot className="text-xl" />
                                <div>
                                    <h3 className="font-semibold">Address</h3>
                                    <p>No. 144, Purvi Plaza, S-30, CottonPet Main Road, Bangalore – 560053</p>
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="flex items-start gap-3">
                                <IoCall className="text-xl" />
                                <div>
                                    <h3 className="font-semibold">Contact Number</h3>
                                    <p>+91 9902846114</p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-3">
                                <MdMail className="text-xl" />
                                <div>
                                    <h3 className="font-semibold">Email</h3>
                                    <p>ekotexelectrificient@gmail.com</p>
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
                                <h3 className="font-semibold">Branch Marketing Head</h3>
                                <p className="font-medium">Amol R. Khairnar</p>
                                <p>25 Years experience</p>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3 pt-4">
                            <a
                                href="tel:+919902846114"
                                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
                            >
                                <IoCall /> Call Now
                            </a>
                            <a
                                href="https://maps.app.goo.gl/s4XDe63XC3fHRqes6"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 border border-black rounded hover:bg-gray-100 transition"
                            >
                                Get Direction
                            </a>
                            <a
                                href="https://wa.me/919902846114"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 border border-black rounded hover:bg-gray-100 transition"
                            >
                                Whatsapp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Page
