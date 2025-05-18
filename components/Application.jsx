import Image from 'next/image';
import React from 'react';
import Hotel from '@/public/Application/Hotel.jpg'
import Happy from '@/public/NewImage/Resisdentail.jpg'
import factory from '@/public/NewImage/Factory.jpg'
import { easeIn, motion } from 'framer-motion';
import Agri from '@/public/NewImage/agriculture.png'

const Application = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Header Section */}
            <div className="text-center py-16 px-4">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                    Application
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Discover innovative solutions that transform your experience
                </p>
                <div className='md:w-[20%] w-[80%] h-2 mx-auto mt-2 rounded-4xl bg-gradient-to-r from-cyan-400 to-blue-600'>
                </div>
            </div>

            {/* Section 1  */}
            <section className="py-16 px-4 md:px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        viewport={{ once: true }}
                        className="md:w-1/2 space-y-6">
                        <h2 className="text-3xl font-semibold text-gray-800">Residential</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Water is essential, but hard water causes scale buildup in pipes and appliances. To protect your home from scale and rust, an eco-friendly water treatment system is a smart choice—preserving your home’s value for generations.

                            Ekotex offers a maintenance-free solution that keeps beneficial minerals like calcium and magnesium in the water. The Ekotex Residential Line is ideal for homes, small pools, and household equipment, ensuring long-lasting protection.                        </p>

                    </motion.div>
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        viewport={{ once: true }}

                        className="md:w-1/2 w-full">
                        <div className="relative rounded-lg h-[352px] w-full overflow-hidden">
                            <Image src={Happy} alt="family" fill className="object-cover rounded-lg" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Section 2 */}
            <section className="py-16 px-4 md:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12">
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        viewport={{ once: true }}
                        className="md:w-1/2 space-y-6">
                        <h2 className="text-3xl font-semibold text-gray-800">Commercial</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Commercial facilities depend heavily on water for daily operations—whether it’s for food preparation in restaurants, drinking water, swimming pools, or heating and cooling systems. Managing water quality is essential to prevent damage caused by scale buildup, which can lead to costly repairs and inefficient equipment.

                            Ekotex Commercial Line units are designed to protect pipes up to 6″ in diameter, making them suitable for both small businesses and large commercial facilities. These programmable systems can be precisely adjusted to match the specific pipe materials and sizes used, providing tailored protection against scale deposits.

                            With Ekotex, businesses benefit from a maintenance-free, eco-friendly water treatment solution that preserves infrastructure, reduces operational disruptions, and extends the lifespan of their equipment—helping to lower costs and support sustainable water use practices.
                        </p>

                    </motion.div>
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        viewport={{ once: true }}
                        className="md:w-1/2 w-full">
                        <div className="relative bg-blue-100 rounded-lg h-72 w-full overflow-hidden">
                            <Image src={Hotel} alt="Hotel" fill className="object-cover rounded-lg" />
                        </div>

                    </motion.div>
                </div>
            </section>

            {/* Section 3 */}
            <section className="py-16 px-4 md:px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        viewport={{ once: true }}
                        className="md:w-1/2 space-y-6">
                        <h2 className="text-3xl font-semibold text-gray-800">Industry</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Industrial facilities process large volumes of water daily, making effective scale control essential. Ekotex uses advanced electronic impulse technology to alter the adhesive properties of scale, causing it to break down and wash away harmlessly as a fine powder. This salt-free and chemical-free solution effectively tackles scale problems across various industrial sectors.

                            Ekotex Industrial Line units accommodate pipe diameters up to 40″ and are designed to meet the diverse needs of industries of all sizes. With 10 integrated, customizable programs, these systems adjust precisely to the specific pipe diameter and material, ensuring optimal protection and long-lasting performance.
                        </p>

                    </motion.div>
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.2, ease: "easeIn" }}
                        viewport={{ once: true }}
                        className="md:w-1/2 w-full">
                        <div className="relative bg-blue-100 rounded-lg h-72 w-full overflow-hidden">
                            <Image src={factory} alt="Hotel" fill className="object-cover rounded-lg" />
                        </div>

                    </motion.div>
                </div>
            </section>

            <section className="py-16 px-4 md:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12">
                    <motion.div 
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeIn" }}
                    viewport={{ once: true }}
                    className="md:w-1/2 space-y-6">
                        <h2 className="text-3xl font-semibold text-gray-800">Agriculture</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Water plays a crucial role in agriculture, from irrigation to livestock care and crop processing. However, hard water with high mineral content can cause scale buildup in irrigation systems, pipelines, pumps, and other agricultural equipment. This scaling reduces water flow efficiency, damages equipment, and can increase maintenance costs.

                            Ekotex Agricultural Line water descalers are specially designed to protect irrigation systems and agricultural infrastructure by preventing scale deposits. These units can be adjusted to suit various pipe sizes and materials commonly found in farming setups, ensuring optimal performance and protection.
                            Using Ekotex water descalers helps farmers maintain consistent water delivery, improve crop irrigation efficiency, and avoid costly downtime caused by clogged or damaged equipment. The eco-friendly and maintenance-free technology supports sustainable agricultural practices by preserving water quality and infrastructure, ultimately contributing to healthier crops and more efficient resource use.
                        </p>

                    </motion.div>
                    <motion.div 
                     initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeIn" }}
                    viewport={{ once: true }}
                    className="md:w-1/2 w-full">
                        <div className="relative bg-blue-100 rounded-lg h-72 w-full overflow-hidden">
                            <Image src={Agri} alt="Hotel" fill className="object-cover rounded-lg" />
                        </div>

                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default Application;
