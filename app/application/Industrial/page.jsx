// 'use client';
import React from 'react';
import Image from 'next/image';


const Industrial = () => {
  return (
    <>
      {/* HEADER */}
      <div className="text-center mt-24 px-4">
        <h1 className="text-2xl md:text-4xl font-bold text-[#212121]">
          Industrial Water Treatment: Tackling Scaling and Chemical Discharge Challenges
        </h1>
        <div className="h-2 w-24 md:w-1/5 mx-auto mt-6 bg-gradient-to-r from-indigo-800 to-purple-400 rounded-full" />
      </div>

      <section className="mt-12 space-y-16 px-4 md:px-12">
        {/* SECTION 1 */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start justify-between">
          {/* TEXT LEFT */}
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Controlling Harmful Chemical Discharge
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Many industries release chemicals and pollutants that can severely harm natural ecosystems and contaminate water sources. Our advanced water treatment system helps industrial facilities reduce the use of harsh chemicals by providing an eco-friendly alternative that controls scaling and protects the environment.
            </p>
          </div>

          {/* IMAGE RIGHT */}
          <div className="flex-1">
            <Image
              src="/Industrial/chemical-discharge.jpg" // Replace with your actual image path
              alt="Chemical discharge control"
              width={500}
              height={300}
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start justify-between bg-gray-100 p-6 rounded-lg">
          {/* IMAGE LEFT */}
          <div className="flex-1">
            <Image
              src="/Industrial/scaling-pipe.jpg" // Replace with your actual image path
              alt="Pipe descaling in industry"
              width={500}
              height={300}
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* TEXT RIGHT */}
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Preventing Pipe Scaling & Equipment Damage
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Hard water minerals cause limescale build-up inside pipes, boilers, and cooling towers, reducing efficiency and causing expensive downtime. The Integro™ system prevents and eliminates scaling without the need for harsh chemicals or system shutdowns, extending equipment life and improving operational reliability.
            </p>
          </div>
        </div>

        {/* SECTION 3 */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center">
            How Integro™ Benefits Your Industrial Operations
          </h2>
          <ul className="list-disc list-inside max-w-4xl mx-auto text-gray-600 text-lg space-y-3">
            <li><strong>Eco-Friendly Solution:</strong> Eliminates the need for chemical anti-scaling agents, reducing harmful discharge into the environment.</li>
            <li><strong>Scale Prevention & Removal:</strong> Keeps pipes and equipment clean by preventing and breaking down existing limescale deposits.</li>
            <li><strong>Improved Efficiency:</strong> Maintains optimal water flow and heat exchange, reducing energy consumption and operational costs.</li>
            <li><strong>Extended Equipment Life:</strong> Minimizes corrosion and damage, lowering repair and replacement expenses.</li>
            <li><strong>Compliance & Sustainability:</strong> Helps meet environmental regulations and supports sustainable industrial practices.</li>
          </ul>
        </div>

        
        
      </section>
    </>
  );
};

export default Industrial;
