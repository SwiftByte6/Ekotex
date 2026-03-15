'use client'
import React from 'react'
import { FaWater, FaRecycle, FaTools, FaLeaf, FaShieldAlt, FaBolt } from 'react-icons/fa'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import ComparisonTable from './ComparisonTable'

const VideoPlayer = ({ src }) => {
    const videoRef = React.useRef(null);
    const [inView, setInView] = React.useState(false);

    React.useEffect(() => {
        const observer = new IntersectionObserver(entry => {
            if (entry[0].isIntersecting) {
                setInView(true);
                observer.unobserve(videoRef.current);
            }
        }, { threshold: 0.1 });

        if (videoRef.current) {
            observer.observe(videoRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={videoRef} className="w-full h-full">
            {inView ? (
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src={src} type="video/mp4" />
                </video>
            ) : (
                <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center">
                    <span className="text-gray-400">Loading Video...</span>
                </div>
            )}
        </div>
    );
};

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

    return (
        <div className="min-h-screen px-5 md:px-8 py-20 bg-gray-50">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 text-center mb-8">
                The Hidden Cost of <span className=' rounded-2xl bg-gradient-to-r from-red-500 to-orange-600 text-transparent bg-clip-text p-1'>Hard Water</span> 
            </h1>
            <div className='md:w-[20%] w-[80%] h-2 mx-auto mb-4 rounded-4xl bg-gradient-to-r from-red-500 to-orange-600'>
            </div>

            <section className="flex flex-col md:flex-row justify-center items-center gap-12 md:max-w-[80vw] mx-auto md:px-6 py-3">
                {/* Card 1 */}
                <div className="w-full md:w-[45%] h-auto md:p-8 flex flex-col ">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Stop Pipeline Scaling & Geyser Damage</h2>
                    <p className="text-gray-700 leading-relaxed text-lg max-w-lg">
                        For housing societies and commercial facilities, hard water is an expensive liability. It causes silent **pipeline scaling**, chokes geysers, and ruins taps. 1mm of scale can increase energy bills by 15% and cut appliance life in half. Ekotex provides a **salt-free, chemical-free pipeline protection system** that dissolves existing scale and prevents new buildup — saving you lakhs in plumbing maintenance and energy costs.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="w-full md:w-[55%] h-[440px] flex justify-center items-center overflow-hidden rounded-2xl shadow-xl">
                    <VideoPlayer src="/videos/vedios.mp4" />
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
