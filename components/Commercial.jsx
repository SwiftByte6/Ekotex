// 'use client';
import React from 'react';
import Image from 'next/image';


const Commercial = () => {
  return (
    <>
      {/* HEADER */}
      <div className="text-center mt-24 px-4">
        <h1 className="text-2xl md:text-4xl font-bold text-[#212121]">
          Why Businesses Trust Our Descaling Technology
        </h1>
        <div className="h-2 w-24 md:w-1/5 mx-auto mt-6 bg-gradient-to-r from-indigo-800 to-purple-400 rounded-full" />
      </div>

      <section className="mt-12 space-y-16">
        {/* SECTION 1 */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start justify-between px-4 md:px-12">
          {/* TEXT LEFT */}
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Boost Productivity with Clean Systems
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Industrial-scale water systems suffer from limescale that reduces flow efficiency and damages expensive equipment. Our descaling solution minimizes downtime, enhances system output, and extends machinery life. Ideal for factories, commercial buildings, and institutional facilities.
            </p>
          </div>

          {/* IMAGE RIGHT */}
          <div className="flex-1">
            <Image
              src="/NewImage/factorypipes.jpg" // Change this to your actual image path
              alt="Commercial Pipe Cleaning"
              width={500}
              height={300}
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* SECTION 2 - BEFORE/AFTER */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start justify-between px-4 md:px-12 bg-gray-100 p-6">
        <div className="flex-1 flex justify-center items-center">
            <Image
                src="/Application/NewBoiler.jpg"
                width={400}
                height={250}
                alt="Clean Boiler"
                className="rounded-lg shadow-lg"
            />
        </div>
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Lower Maintenance, Higher Efficiency
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Descaling plays a crucial role in maintaining HVAC systems, boilers, and water processing units. By preventing scale buildup, businesses can reduce service calls, energy bills, and unexpected downtimes.
              <br />
              <br />
              Trusted by manufacturing units and commercial property managers, our product ensures consistent water quality and seamless operation.
            </p>
          </div>
        </div>

       
      </section>
    </>
  );
};

export default Commercial;
