'use client'

import React from 'react'

const How = () => {
  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Text Content */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
            How <span className="bg-gradient-to-r from-cyan-400 to-blue-600 text-transparent bg-clip-text">Ekotex</span> Works
          </h2>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Watch how our <span className="text-gray-900 font-semibold">chemical-free descaling technology</span> prevents
            <span className="text-gray-900 font-semibold"> limescale buildup</span> in your pipes and appliances —
            without using salts or altering water chemistry.
          </p>

          <ul className="space-y-4 text-gray-800 text-lg font-medium">
            <li className="flex items-start gap-3">
               <span className="text-blue-600 font-bold">1.</span>
               Hard water minerals cause rock-hard scale buildup.
            </li>
            <li className="flex items-start gap-3">
               <span className="text-blue-600 font-bold">2.</span>
               Ekotex emits precise electromagnetic impulses.
            </li>
            <li className="flex items-start gap-3">
               <span className="text-blue-600 font-bold">3.</span>
               Mineral crystals change structure (Aragonite).
            </li>
            <li className="flex items-start gap-3">
               <span className="text-blue-600 font-bold">4.</span>
               Scale buildup is prevented & existing scale dissolves.
            </li>
          </ul>
        </div>

        {/* Right: Demo Video */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg group">
          <video
            className="w-full h-full object-cover group-hover:opacity-90 transition duration-300"
            controls
            poster="/vedio/work-poster.jpg"
            title="How Ekotex Works - Chemical-Free Descaling Technology"
            aria-label="Watch how Ekotex prevents limescale buildup with chemical-free descaling technology"
          >
            <source src="/videos/Work.mp4" type="video/mp4" />
            Sorry, your browser does not support embedded videos. Watch our explainer video on how Ekotex works.
          </video>
          {/* Overlay for effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  )
}

export default How
