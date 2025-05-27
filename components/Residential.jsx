'use client';
import React from 'react';
import Image from 'next/image';
import WaterQualityChart from './WaterQualityChart';

const Residential = () => {
  return (
    <>
      {/* HEADER */}
      <div className="text-center mt-25 px-4">
        <h1 className="text-2xl md:text-4xl font-bold text-[#212121]">
          How Our Product Benefits Residential Users
        </h1>
        <div className="h-2 w-24 md:w-1/5 mx-auto mt-6 bg-gradient-to-r from-cyan-900 to-blue-300 rounded-full" />
      </div>

      <section className="mt-12 space-y-16 ">
        {/* SECTION 1 */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start justify-between px-4 md:px-12">
          {/* LEFT */}
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Restore Efficiency with Professional Descaling Solutions
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Over time, limescale buildup can clog pipes, damage appliances, and reduce system performance. Our descaling application offers a fast and effective way to remove mineral deposits and keep your equipment running like new. Ideal for both home and industrial use, our solution improves efficiency, reduces energy costs, and extends the lifespan of your systems.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1">
            <Image
              src="/NewImage/pipe.jpg"
              alt="Residential Water Softening"
              width={500}
              height={300}
              className=" w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* SECTION 2 - Before/After */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start justify-between px-4 md:px-12 bg-gray-100 p-6">
          {/* IMAGES */}
          <div className="flex-1 ">
            <div className="flex  flex-col md:flex-row gap-6 justify-center md:justify-start items-center">
              <div className="text-center">
                <Image
                  src="/Application/OldTap.jpg"
                  width={300}
                  height={200}
                  alt="Old tap water before softening treatment"
                  className="rounded-lg shadow-lg"
                />
                <h3 className="mt-3 text-red-500 font-semibold text-lg">Before Treatment</h3>
              </div>
              <div className="text-center">
                <Image
                  src="/Application/Newtap.jpg"
                  width={300}
                  height={200}
                  alt="New tap water after softening treatment"
                  className="rounded-lg shadow-lg"
                />
                <h3 className="mt-3 text-green-600 font-semibold text-lg">After Treatment</h3>
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              Extend the Life of Your Home Appliances
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Appliances like coffee machines, water heaters, and dishwashers are vulnerable to scale accumulation, especially in hard water areas. Our descaling product is safe, effective, and easy to use—restoring efficiency and helping your appliances last longer.
              <br />
              <br />
              Say goodbye to costly repairs and replacements. With our solution, you can enjoy cleaner, more efficient appliances that save you time and money in the long run.
            </p>
          </div>
        </div>

        {/* CHART SECTION */}
        <div className="px-4 md:px-12">
          <div className="w-full bg-white rounded-xl shadow-lg p-6">
            <WaterQualityChart />
          </div>
        </div>
      </section>
    </>
  );
};

export default Residential;
