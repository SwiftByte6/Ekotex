'use client'
import React from 'react'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'

const cases = [
  {
    title: "Skyline Residency (120+ Flats)",
    problem: "Severe scaling in main inlet pipeline leading to frequent geyser repairs and poor water pressure in upper floors.",
    solution: "Installed Ekotex Industrial-Grade Electronic Descaler on the main 4-inch inlet pipe.",
    result: "90% reduction in geyser repair complaints within 4 months. Restored full water pressure and eliminated white scaling on bathroom fixtures.",
    img: "/thumbnail/thumbnail1.png" // Using existing assets to match design
  },
  {
    title: "Green Meadows Housing Society",
    problem: "Borewell water with 2200 TDS causing complete choke-up of drip irrigation and common area pipelines.",
    solution: "Implementation of Ekotex Borewell Scaling Solution at the pump house.",
    result: "Unified pipeline network cleared of existing scale. Saving ₹45,000 monthly on maintenance and chemical cleaning.",
    img: "/thumbnail/thumbnail4.png"
  }
]

const CaseStudies = () => {
  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 text-center">Case Studies</h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">Real results from real installations across housing societies in India.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {cases.map((cs, i) => (
            <div key={i} className="bg-gray-50 rounded-[40px] overflow-hidden border border-gray-100 flex flex-col hover:shadow-2xl transition-all h-full">
               <div className="relative h-64 w-full">
                  <Image src={cs.img} alt={cs.title} fill className="object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                  <h3 className="absolute bottom-6 left-8 text-2xl font-bold text-white uppercase tracking-wider">{cs.title}</h3>
               </div>
               <div className="p-8 md:p-10 flex-grow">
                  <div className="space-y-6">
                    <div>
                        <h4 className="text-sm font-black text-red-500 uppercase tracking-widest mb-2">The Problem</h4>
                        <p className="text-gray-700 text-lg leading-relaxed">{cs.problem}</p>
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-blue-500 uppercase tracking-widest mb-2">The Solution</h4>
                        <p className="text-gray-700 text-lg leading-relaxed">{cs.solution}</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                        <h4 className="text-sm font-black text-green-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                           <CheckCircle2 size={16} /> The Result
                        </h4>
                        <p className="text-green-900 text-lg font-bold leading-relaxed">{cs.result}</p>
                    </div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CaseStudies
