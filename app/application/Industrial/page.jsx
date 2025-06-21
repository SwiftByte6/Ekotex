// components/pages/IndustryBlogPage.jsx

import React from 'react';
import Image from 'next/image';
import { metadata } from './metadata';

export { metadata };

const IndustryBlogPage = () => {
  return (
    <>
    <section className="relative h-[60vh] w-full overflow-hidden">
              <Image
                src={'/indusBackgrounf.png'}
                alt="EKOTEX commercial installation in India"
                layout="fill"
                objectFit="cover"
                priority
                className="brightness-75"
              />
              <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center text-white text-center px-4">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-2">EKOTEX for Industries in India</h1>
                  <p className="text-lg md:text-xl">Revolutionizing scale-free water for sustainable Indian infrastructure</p>
                </div>
              </div>
            </section>
    <div className="px-4 md:px-20 py-12 max-w-screen-xl mx-auto text-gray-800">
      
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
        Industrial Water Descaling with EKOTEX
      </h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">The Industrial Water Challenge</h2>
        <p className="text-lg leading-relaxed">
          Industrial operations heavily depend on water—whether for cooling systems, boilers, manufacturing processes, or sanitation. However, hard water presents a major challenge in these environments.
        </p>
        <p className="text-lg mt-4 leading-relaxed">
          Over time, minerals like calcium and magnesium in hard water accumulate inside pipelines, machinery, and cooling systems. This results in scale buildup, reduced energy efficiency, more frequent equipment maintenance, and ultimately higher operational costs. The conventional solution? Chemical descalers and water softeners that introduce harmful chemicals into water streams—posing a threat to the environment and public health.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">The Environmental Impact of Industrial Water Treatment</h2>
        <p className="text-lg leading-relaxed">
          Most industries currently use chemical-based water treatment systems. These solutions, while temporarily effective, lead to another problem—chemical discharge. Large volumes of untreated or poorly treated wastewater end up in natural water bodies, carrying with them:
        </p>
        <ul className="list-disc ml-6 mt-4 text-lg space-y-2">
          <li>Harsh descaling agents like phosphates and chlorides</li>
          <li>Residual detergents, solvents, and heavy metals</li>
          <li>Thermal pollution from inefficient cooling systems</li>
        </ul>
        <p className="text-lg mt-4 leading-relaxed">
          This not only damages aquatic ecosystems but also increases the burden on water treatment infrastructure and environmental compliance.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">How EKOTEX Transforms Industrial Water Management</h2>
        <p className="text-lg leading-relaxed">
          EKOTEX offers a cutting-edge, chemical-free water descaling solution designed specifically for large-scale industrial systems. Using a combination of electromagnetic and physical conditioning technologies, EKOTEX:
        </p>
        <ul className="list-disc ml-6 mt-4 text-lg space-y-2">
          <li>Prevents the formation of hard scale on internal surfaces</li>
          <li>Breaks down existing scale, improving flow efficiency</li>
          <li>Requires no chemical additives or salts</li>
          <li>Reduces energy consumption in cooling towers and boilers</li>
          <li>Minimizes wastewater toxicity and pollution levels</li>
        </ul>
        <p className="text-lg mt-4 leading-relaxed">
          With EKOTEX, industries can eliminate the use of chemical descalers and softeners entirely—protecting both their infrastructure and the environment.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Real Benefits for Industrial Users</h2>
        <div className="grid md:grid-cols-2 gap-6 text-lg">
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Cost Efficiency</h3>
            <p>
              Reduced maintenance costs, extended equipment life, and lower energy bills make EKOTEX a wise long-term investment for any industrial facility.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Compliance Made Easy</h3>
            <p>
              Meet environmental discharge norms effortlessly. EKOTEX reduces chemical contaminants in wastewater, making it easier to comply with local and global environmental regulations.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Sustainability Commitment</h3>
            <p>
              EKOTEX supports sustainable manufacturing practices by eliminating harmful chemicals and contributing to ESG (Environmental, Social, and Governance) goals.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Plug-and-Play Solution</h3>
            <p>
              The system is easy to install, requires zero maintenance, and starts delivering results from day one—with no downtime or production disruption.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Conclusion</h2>
        <p className="text-lg leading-relaxed">
          Industrial water systems face the dual challenge of scale buildup and chemical pollution. EKOTEX offers a smart, sustainable, and chemical-free alternative that delivers operational efficiency while protecting the planet. By investing in EKOTEX, industries not only solve their water problems—they also step into a cleaner, greener future.
        </p>
      </section>

      <div className="text-center">
        <a
          href="/#contact"
          className="inline-block px-8 py-4 text-white bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-semibold transition"
        >
          Contact Us to Learn More
        </a>
      </div>
    </div>
    </>
  );
};

export default IndustryBlogPage;
