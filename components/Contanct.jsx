'use client'
import { supabase } from '@/lib/supabase'
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion';
import FeedbackForm from './FeedbackForm';

const Contact = () => {
  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com', color: 'text-black' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com', color: 'text-blue-600' },
    { icon: <FaTwitter />, url: 'https://twitter.com', color: 'text-blue-400' },
    { icon: <FaInstagram />, url: 'https://instagram.com', color: 'text-pink-500' },
  ];

  const [newQuery, setNewQuery] = useState({ name: "", email: "", number: "", type: "", societyName: "", numberOfFlats: "", message: "" })

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.from("query").insert([newQuery]);

    if (error) {
      console.error("Insert failed:", error.message);
      toast.error("Submission failed. Please try again.")
    } else {
      toast.success("Submitted successfully!")
      // Reset form
      setNewQuery({ name: "", email: "", number: "", type: "", societyName: "", numberOfFlats: "", message: "" });
    }
  };

  return (
    <div id='contact' className='min-h-screen bg-gradient-to-b from-sky-50 to-white w-full py-12 px-4 sm:px-6 lg:px-8'>
      <div className="text-center mb-12 mt-10 px-4">
        <h1 className="text-3xl md:text-6xl font-black text-gray-900 leading-tight">Free Hard Water Inspection for Housing Societies</h1>
        <p className='mt-6 text-xl text-gray-600 max-w-3xl mx-auto font-medium'>
          Stop limescale damage in your building. Request a professional on-site pipeline assessment and water audit today. No obligation expert consultation.
        </p>
        <div className="w-24 mx-auto mt-6 border-b-8 border-[#5EC4E6] rounded-full"></div>
      </div>

      <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12'>
        {/* Contact Form */}
        <div className='bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300'>
          <form className='space-y-6' onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder='Full Name'
                value={newQuery.name}
                required
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  name: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              />
              <input
                type="email"
                placeholder='Email Address'
                value={newQuery.email}
                required
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  email: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="tel"
                placeholder='Phone Number'
                value={newQuery.number}
                required
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  number: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              />
              <select
                value={newQuery.type}
                required
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  type: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              >
                <option value="">I'm interested in...</option>
                <option value="housing-society">Housing Society Solution</option>
                <option value="individual-home">Individual Home Solution</option>
                <option value="commercial">Commercial/Industrial</option>
                <option value="agricultural">Agricultural</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder='Society/Building Name'
                value={newQuery.societyName}
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  societyName: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              />
              <input
                type="number"
                placeholder='Number of Flats'
                value={newQuery.numberOfFlats}
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  numberOfFlats: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              />
            </div>
            <div>
              <textarea
                placeholder='Your Message / Specific Scaling Issues'
                rows="4"
                value={newQuery.message}
                onChange={(e) => setNewQuery((prev) => ({
                  ...prev,
                  message: e.target.value
                }))}
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#5EC4E6] focus:border-transparent outline-none transition-all duration-300'
              ></textarea>
            </div>
            <button
              type="submit"
              className='w-full bg-[#5EC4E6] text-white py-3 px-6 rounded-lg hover:bg-[#4db3d3] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] font-bold text-lg'
            >
              Request Free Assessment
            </button>
          </form>
          <div className=' w-full  py-6 flex  flex-col justify-center items-cente '>
            <FeedbackForm />
            <motion.h1
              className="text-xl text-center font-semibold text-blue-600 mt-10 "
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            >
              Click Above☝
            </motion.h1>
          </div>
        </div>

        {/* Contact Information */}
        <div className='space-y-8'>
          {/* Map Section */}
          <div className='bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300'>
            <h2 className='text-2xl font-bold text-gray-800 mb-4'>Our Location</h2>
            <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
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
          </div>

          {/* Contact Details */}
          <div className='bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300'>
            <h2 className='text-2xl font-bold text-gray-800 mb-6'>Contact Information</h2>
            <div className='space-y-6'>
              <div className='flex items-start space-x-4 group'>
                <div className='w-12 h-12 bg-[#5EC4E6] rounded-full flex items-center justify-center group-hover:bg-[#4db3d3] transition-colors duration-300'>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-800'>Address</h3>
                  <p className='text-gray-600 '>
                    Plot no. B19/18 ,
                    Coca cola Compound,
                    Behind Kimpals Piping Systems ,<br />
                    MIDC Ambad Nashik,
                    Maharshtra-422010
                  </p>
                </div>
              </div>

              <div className='flex items-start space-x-4 group'>
                <div className='w-12 h-12 bg-[#5EC4E6] rounded-full flex items-center justify-center group-hover:bg-[#4db3d3] transition-colors duration-300'>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-800'>Email</h3>

                  <a href="mailto:ekotexelectrficient@gmail.com" className="text-gray-800 hover:underline">
                    ekotexelectrificient@gmail.com
                  </a>

                </div>
              </div>

              <div className='flex items-start space-x-4 group'>
                <div className='w-12 h-12 bg-[#5EC4E6] rounded-full flex items-center justify-center group-hover:bg-[#4db3d3] transition-colors duration-300'>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-800'>Phone</h3>
                      <a href="tel:+918128589335" className=" hover:underline">
                        +91 81285 89335
                      </a>

                </div>
              </div>

              {/* Business Hours */}
              <div className='flex items-start space-x-4 group'>
                <div className='w-12 h-12 bg-[#5EC4E6] rounded-full flex items-center justify-center group-hover:bg-[#4db3d3] transition-colors duration-300'>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-800'>Business Hours</h3>
                  <div className='text-gray-600 space-y-1'>
                    <p>Monday to Friday: Open all day</p>
                    <p>Saturday: Closed</p>


                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
