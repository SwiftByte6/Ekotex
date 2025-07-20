'use client'

import React from 'react'


const How = () => {
return (
    <div>
        <section className="w-full bg-gray-50 py-16 px-6 md:px-12">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                
                {/* Left: Text Content */}
                <div>
                    <h2 className="text-4xl font-bold text-sky-800 mb-4 leading-tight">
                        How Ekotex Works
                    </h2>
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                        Watch how our <span className="text-green-600 font-semibold">chemical-free descaling technology</span> prevents 
                        <span className="text-rose-600 font-semibold"> limescale buildup</span> in your pipes and appliances —
                        without using salts or altering water chemistry.
                    </p>

                    <ul className="space-y-3 text-gray-800 text-base font-medium">
                        <li className="flex items-start gap-2">
                            <span className="text-sky-600 text-xl">✓</span> Installs on your existing pipe 
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-sky-600 text-xl">✓</span> Sends electronic impulses to break down calcium structure
                        </li>
                     
                        <li className="flex items-start gap-2">
                            <span className="text-sky-600 text-xl">✓</span> Maintenance-free for 10+ years
                        </li>
                    </ul>

              
                </div>

                {/* Right: Demo Video */}
                <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg flex items-center justify-center bg-black">
                    <video
                        className="w-full h-full object-cover"
                        controls
                        poster="/vedio/work-poster.jpg"
                        title="How Ekotex Works - Chemical-Free Descaling Technology"
                        aria-label="Watch how Ekotex prevents limescale buildup with chemical-free descaling technology"
                    >
                        <source src="/videos/Work.mp4" type="video/mp4" />
                        
                        Sorry, your browser does not support embedded videos. Watch our explainer video on how Ekotex works.
                    </video>
                </div>
            </div>
        </section>
    </div>
)
}

export default How
