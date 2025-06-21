// app/agriculture/page.jsx

import React from 'react';
import Image from 'next/image';
import { metadata } from './metadata';

export { metadata };

const AgricultureBlogPage = () => {
  return (
    <>

    <section className="relative h-[60vh] w-full overflow-hidden">
            <Image
              src={'/Agri.png'}
              alt="EKOTEX commercial installation in India"
              layout="fill"
              objectFit="cover"
              priority
              className="brightness-75"
            />
            <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center text-white text-center px-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">EKOTEX for Commercial Buildings in India</h1>
                <p className="text-lg md:text-xl">Revolutionizing scale-free water for sustainable Indian infrastructure</p>
              </div>
            </div>
          </section>
    <div className="px-4 md:px-20 py-12 max-w-screen-xl mx-auto text-gray-800">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
        EKOTEX Water Descaling in Agriculture: A Natural Boost for Farming
      </h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Agricultural Water Challenges and Pesticide Use</h2>
        <p className="text-lg leading-relaxed">
          Agriculture is the backbone of many economies, but it faces serious water-related challenges. Farmers often rely heavily on pesticides and fertilizers to protect crops and improve yields. Unfortunately, these chemicals can alter the water’s pH and quality, leading to buildup in irrigation systems and harm to soil health.
        </p>
        <p className="text-lg mt-4 leading-relaxed">
          Hard water in agricultural fields causes mineral scaling inside pipes, drip lines, and sprinklers, reducing water flow and increasing maintenance. Meanwhile, the excessive use of pesticides contaminates water supplies, harming ecosystems and risking human health.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Why pH and Water Quality Matter in Farming</h2>
        <p className="text-lg leading-relaxed">
          The pH level of irrigation water affects nutrient availability and pesticide effectiveness. Water that is too alkaline or acidic can reduce crop absorption of nutrients and increase chemical residues. Mineral scaling further complicates this by clogging irrigation systems, leading to uneven watering and wasted resources.
        </p>
        <p className="text-lg mt-4 leading-relaxed">
          Maintaining balanced water chemistry is essential for sustainable farming, but many farmers struggle due to lack of affordable and eco-friendly solutions.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">How EKOTEX Supports Sustainable Agriculture</h2>
        <p className="text-lg leading-relaxed">
          EKOTEX offers a revolutionary chemical-free water descaling system that protects irrigation infrastructure and supports healthy soil and crops by:
        </p>
        <ul className="list-disc ml-6 mt-4 text-lg space-y-2">
          <li>Preventing mineral scale buildup in pipes and drip lines</li>
          <li>Improving water flow efficiency and reducing irrigation downtime</li>
          <li>Minimizing the negative effects of pesticide residues by reducing scaling and pH imbalances</li>
          <li>Eliminating the need for harsh chemical descalers and water softeners</li>
          <li>Supporting soil health by preventing chemical accumulation in water runoff</li>
        </ul>
        <p className="text-lg mt-4 leading-relaxed">
          With EKOTEX, farmers gain a low-maintenance, eco-friendly tool that improves crop irrigation and promotes sustainable water management practices.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Benefits for Farmers and the Environment</h2>
        <div className="grid md:grid-cols-2 gap-6 text-lg">
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Reduced Chemical Dependency</h3>
            <p>
              By controlling scale and balancing water pH naturally, EKOTEX reduces the need for excessive pesticide and chemical use.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Improved Irrigation Efficiency</h3>
            <p>
              Clean, scale-free irrigation systems mean better water distribution, healthier plants, and improved yields.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Eco-Friendly Farming</h3>
            <p>
              EKOTEX reduces harmful chemical runoff into nearby water bodies, protecting local ecosystems and biodiversity.
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold text-xl mb-2">Low Maintenance, High Impact</h3>
            <p>
              Easy to install and maintenance-free, EKOTEX delivers immediate benefits without disrupting farm operations.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Conclusion</h2>
        <p className="text-lg leading-relaxed">
          EKOTEX’s chemical-free water descaling technology provides a natural, sustainable solution to agricultural water challenges. By improving irrigation efficiency, reducing chemical dependency, and promoting healthier soil and crops, EKOTEX empowers farmers to cultivate sustainably and protect their land for future generations.
        </p>
      </section>

      <div className="text-center">
        <a
          href="/#contact"
          className="inline-block px-8 py-4 text-white bg-green-600 hover:bg-green-700 rounded-full text-lg font-semibold transition"
        >
          Contact EKOTEX for Agriculture Solutions
        </a>
      </div>
    </div>
    </>
  );
};

export default AgricultureBlogPage;
