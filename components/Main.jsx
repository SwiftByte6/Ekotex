import React from 'react';

const Main = () => {
  return (
    <main className="px-6 py-16 bg-gradient-to-br from-white to-[#EAF7FF] text-gray-800">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#1E88E5]">
            Revolutionizing Water Softening <br /> with Eco-Friendly Innovation
          </h1>

          <p className="text-lg text-gray-700">
            Experience chemical-free, salt-free water treatment that’s safe for homes,
            farms, and industries — engineered to protect your health and the planet.
          </p>

          <ul className="space-y-4 text-base text-gray-800">
            {[
              "Reduces scale buildup in pipes and equipment",
              "Preserves natural taste and nutrients in crops",
              "Easy installation with minimal maintenance",
              "Saves energy and cuts operational costs"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-[#1E88E5] text-xl mr-3 mt-1">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4 pt-6">
            <button className="bg-[#1E88E5] hover:bg-[#42A5F5] text-white px-7 py-3 rounded-full shadow-md transition">
              Learn How It Works
            </button>
            <button className="border border-[#1E88E5] text-[#1E88E5] hover:bg-[#D8F3FF] hover:text-[#1E88E5] px-7 py-3 rounded-full transition">
              Contact Us
            </button>
          </div>

          <p className="pt-4 text-sm text-gray-600 italic">
            Proudly ISO 9001:2015 Certified for Quality Excellence
          </p>
        </div>

        {/* Right Visual */}
        <div className="w-full h-[22rem] rounded-3xl bg-gradient-to-br from-[#D8F3FF] to-[#BDE7F7] flex items-center justify-center shadow-lg">
          {/* Placeholder Text - Replace with image or animation */}
          <div className="text-center text-[#5EC4E6] text-2xl font-medium px-4">
            [Eco Water Softener Graphic or Animation]
          </div>
        </div>
      </div>
    </main>
  );
};

export default Main;
