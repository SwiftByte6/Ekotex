'use client'
import React from 'react'
import { FaWater, FaRecycle, FaTools, FaLeaf, FaShieldAlt, FaBolt } from 'react-icons/fa'
import Image from 'next/image'
import How from '@/public/How.png'
import { useRouter } from 'next/navigation'
import ComparisonTable from './ComparisonTable'

const Why = () => {
    const router = useRouter();

    const benefits = [
        {
            icon: <FaWater size={28} className="text-sky-600" />,
            title: 'Scale Prevention',
        },
        {
            icon: <FaRecycle size={28} className="text-green-600" />,
            title: 'Eco-Friendly',
        },
        {
            icon: <FaTools size={28} className="text-yellow-600" />,
            title: 'Zero Maintenance',
        },
        {
            icon: <FaLeaf size={28} className="text-emerald-600" />,
            title: 'Preserves Minerals',
        },
        {
            icon: <FaShieldAlt size={28} className="text-purple-600" />,
            title: 'Protects Infrastructure',
        },
        {
            icon: <FaBolt size={28} className="text-orange-500" />,
            title: 'Energy Efficient',
        },
    ]
    const FlipCard = ({ image, text }) => {
        const [flipped, setFlipped] = React.useState(false);

        return (
            <div
                onClick={() => setFlipped(!flipped)}
                className="w-full h-64 perspective cursor-pointer"
            >
                <div className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${flipped ? 'rotate-y-180' : ''}`}>
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden">
                        <Image
                            src={image}
                            alt="How Ekotex electronic water descaler works - step illustration"
                            fill
                            className="object-cover rounded-xl"
                        />
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 bg-sky-50 backface-hidden rotate-y-180 flex items-center justify-center p-6 rounded-xl shadow-md">
                        <p className="text-gray-800 text-center text-lg font-medium">{text}</p>
                    </div>
                </div>
            </div>
        );
    };


    return (
        <div className="min-h-screen px-5 md:px-8 py-20 bg-gray-50">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 text-center mb-8">
                Why Choose   <span className=' rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-transparent bg-clip-text p-1'>Ekotex</span> 
            </h1>
            <div className='md:w-[20%] w-[80%] h-2 mx-auto mb-4 rounded-4xl bg-gradient-to-r from-cyan-400 to-blue-600'>
            </div>

            <section className="flex flex-col md:flex-row justify-center items-center gap-12 md:max-w-[80vw] mx-auto md:px-6 py-3">
                {/* Card 1 */}
                <div className="w-full md:w-[45%] h-auto md:p-8 flex flex-col ">
                    <h2 className="text-2xl font-semibold text-gray-700 mb-6">Eco-Friendly Technology</h2>
                    <p className="text-gray-700 leading-relaxed text-lg max-w-lg">
                        Ekotex delivers advanced water treatment solutions that are completely chemical-free and salt-free, making it an eco-friendly choice that protects both the environment and your plumbing system. By harnessing innovative technology, Ekotex effectively prevents limescale buildup without altering the natural mineral content of the water, ensuring it remains safe and healthy for consumption. This sustainable approach supports the longevity and efficiency of your home, commercial, or industrial water systems while minimizing environmental impact and reducing maintenance costs.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="w-full md:w-[55%] h-[440px] flex justify-center items-center">
                    <video
                        autoPlay
                        muted
                        loop
                        className="w-full h-full object-fit"
                        title="Ekotex eco-friendly water treatment video demonstration"
                        aria-label="Ekotex eco-friendly water treatment video demonstration"
                    >
                        <source src="/videos/vedios.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </section>

            <section className="flex flex-col md:flex-row justify-center items-stretch gap-12 mt-12 md:mt-8 max-w-[90vw] mx-auto px-6 mb-20">
                {/* Benefits List */}
                <div className="bg-white w-full md:w-[45%] p-8 flex flex-col justify-center items-start min-h-[440px]">
                    <ul className="flex flex-col gap-8 w-full max-w-xl mx-auto">
                        {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-center gap-6">
                                <div className="flex items-center justify-center text-4xl min-w-[50px]">
                                    {benefit.icon}
                                </div>
                                <span className="text-2xl font-semibold text-gray-900">
                                    {benefit.title}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Maintenance-Free + CTA */}
      <div className="bg-white w-full md:w-[45%] p-8 flex flex-col justify-between items-center text-center min-h-[440px] rounded-2xl shadow-md">
  <div>
    <h2 className="text-3xl font-bold text-sky-800 mb-4 leading-tight">
      Complete Home Water Protection
    </h2>
    <p className="text-gray-700 text-lg mb-6 max-w-md mx-auto leading-relaxed">
      More than just drinkable water — safeguard your entire home from hard water damage, every single day.
    </p>

    <div className="text-xl font-semibold text-green-600 mb-1">
      Just ₹7 / day
    </div>
    <div className="text-sm text-gray-600 mb-8 italic ">
      Includes a 10-Year Warranty & Zero Maintenance Promise
    </div>
  </div>

  <button
    className="bg-sky-600 text-white text-lg font-semibold rounded-full px-10 py-3 hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300 transition transform active:scale-95"
    onClick={() => router.push('/about-us')}
    aria-label="Learn more about Complete Home Protection"
  >
    Learn More →
  </button>
</div>

            </section>
            <ComparisonTable/>
           
            
        </div>
    )
}

export default Why
