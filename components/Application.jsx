'use client'
import React, { useState } from 'react'
import Residential from './Residential'
import Commercial from './Commercial'
import Industrail from './Industrail'

const Application = () => {
    const [isactive, setIsactive] = useState(0)

    const headings = [
        { name: "Residential", component: Residential },
        { name: "Commercial", component: Commercial },
        { name: "Industrial", component: Industrail },
    ]

    // Get the currently active component
    const ActiveComponent = headings[isactive].component

    return (
        <div className='min-h-screen bg-gradient-to-b from-sky-50 to-white py-16 px-4 sm:px-6 lg:px-8'>
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-5xl font-bold text-gray-800">Application</h1>
                    <p className='mt-4 text-lg text-gray-600 max-w-2xl mx-auto'>
                        Discover how our water softening solution can benefit different environments and applications.
                    </p>
                    <div className="w-24 mx-auto mt-4 border-b-4 border-[#5EC4E6] rounded-full"></div>
                </div>

                <div className='bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden'>
                    {/* Tab Navigation */}
                    <div className='flex flex-wrap gap-4 p-4 sm:p-6 border-b border-gray-200 bg-gray-50'>
                        {headings.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => setIsactive(index)}
                                className={`px-4 py-2 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105
                                    ${isactive === index 
                                        ? 'bg-[#5EC4E6] text-white shadow-md' 
                                        : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>

                    {/* Component display area */}
                    <div className='p-4 sm:p-6 md:p-8'>
                        <ActiveComponent />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Application
