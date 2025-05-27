'use client';
import React from 'react';
import Image from 'next/image';

const Agriculture = () => {
  return (
    <>
      {/* HEADER */}
      <div className="text-center mt-24 px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-[#212121]">
          Hard Water in Agriculture: The Challenges and the Solution
        </h1>
        <div className="h-2 w-24 md:w-1/5 mx-auto mt-6 bg-gradient-to-r from-green-700 to-lime-400 rounded-full" />
      </div>

      {/* INTRO */}
      <section className="mt-12 px-4 md:px-12 max-w-6xl mx-auto space-y-6 text-gray-700 text-lg">
        <p>
          Hard water in agriculture is a major concern, directly impacting crop growth, soil health, and overall yield. It contains minerals like calcium and magnesium that clog irrigation lines, damage equipment, and alter soil pH, ultimately reducing productivity.
        </p>
        <p>
          Understanding these effects is crucial for farmers aiming to improve soil health and achieve higher yields. Let’s explore the challenges—and how the Integro™ system solves them.
        </p>
      </section>

      {/* CHALLENGES */}
      <section className="mt-16 px-4 md:px-12 max-w-6xl mx-auto space-y-12">
        <div>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-800">Challenges of Hard Water in Agriculture</h2>
          <ul className="mt-6 space-y-4 text-gray-700 text-lg list-disc pl-6">
            <li>
              <strong>Limescale Build-Up:</strong> Minerals accumulate in pipes, reducing water flow and causing stunted crop growth.
            </li>
            <li>
              <strong>Equipment Damage:</strong> Pumps, valves, and sprinkler heads corrode from mineral build-up—raising costs and downtime.
            </li>
            <li>
              <strong>Soil Salinity:</strong> Hard water increases salinity, affecting soil fertility and nutrient absorption.
            </li>
            <li>
              <strong>Drip Line Clogging:</strong> Deposits in drip systems block water flow and cause uneven crop irrigation.
            </li>
            <li>
              <strong>pH & Alkalinity Issues:</strong> Hard water shifts pH levels, reducing nutrient uptake and plant health.
            </li>
          </ul>
        </div>
      </section>

      {/* IMAGE EXAMPLE */}
      <section className="mt-16 px-4 md:px-12 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <Image
              src="/NewImage/agrieffect.webp" // 
              alt="Hard water effects"
              width={500}
              height={300}
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="flex-1 text-gray-700 text-lg">
            <p>
              High alkalinity—more than high pH—causes serious nutrient imbalance. It’s essential for irrigation water to be tested for both to ensure optimal crop outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="mt-20 px-4 md:px-12 max-w-6xl mx-auto space-y-8">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800">Integro™: The Ultimate Solution</h2>
        <p className="text-gray-700 text-lg">
          Developed after years of research, the Integro™ system by Sidon Water is a cutting-edge water treatment solution tailored for agriculture. Unlike traditional systems, it tackles hard water completely—without chemicals or heavy maintenance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <ul className="space-y-4 text-gray-700 text-lg list-disc pl-6">
            <li>
              <strong>Prevents & Removes Limescale:</strong> Keeps minerals dissolved, avoiding scale under any pressure or temperature.
            </li>
            <li>
              <strong>No Chemicals Required:</strong> Uses an electrochemical reaction to treat water naturally.
            </li>
            <li>
              <strong>Works Within 1–3 Months:</strong> Eliminates existing deposits and ensures smooth irrigation.
            </li>
          </ul>
          <ul className="space-y-4 text-gray-700 text-lg list-disc pl-6">
            <li>
              <strong>Improves Soil Health:</strong> Reduces salinity and boosts nutrient absorption.
            </li>
            <li>
              <strong>Reduces Costs:</strong> Lower maintenance, extended equipment life, and optimized water usage.
            </li>
            <li>
              <strong>Supports Sustainability:</strong> No chemicals, no waste—just efficient farming.
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
     
    </>
  );
};

export default Agriculture;
