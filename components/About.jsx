import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-white to-[#EAF7FF] text-gray-800">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold ">About EKOTEX System</h1>
        <div className="w-24 mx-auto mt-4 border-b-4 border-[#5EC4E6] rounded-full"></div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left - Image Placeholder */}
        <div className="w-full h-72 md:h-[28rem] rounded-3xl  shadow-lg flex items-center justify-center">
          {/* Replace with image/graphic */}
          <span className=" text-xl font-semibold text-center px-6">
            [High-Quality EKOTEX Product Image or Illustration]
          </span>
        </div>

        {/* Right - Text Content */}
        <div>
          <div className="w-[90%] md:w-[80%] m-auto space-y-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-[#1E88E5]">
              Advanced Water Treatment Technology
            </h2>
            <p className="text-gray-700 leading-relaxed">
              EKOTEX is a revolutionary water treatment system that operates on 12–24V, consuming only
              60W of power. Built with premium Stainless Steel 304 and copper coils, it handles up to
              30 m³/h capacity while staying 100% eco-friendly — no salt or chemicals.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our innovation promotes greener turf, enhances natural crop taste, and minimizes the
              need for chemicals. Whether it's for light or heavy industries, EKOTEX boosts energy
              efficiency, extends equipment life, and ensures rapid ROI through minimal maintenance.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 text-center">
              {[
                { label: "Years of Expertise", value: "25+" },
                { label: "Countries Served", value: "18+" },
                { label: "Systems Installed", value: "5,000+" },
                { label: "Energy Saved", value: "30% Avg" }
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-[#D8F3FF] text-[#1E88E5] py-6 px-4 rounded-2xl shadow-md font-semibold"
                >
                  <div className="text-2xl md:text-3xl">{stat.value}</div>
                  <div className="text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="bg-[#1E88E5] hover:bg-[#42A5F5] text-white px-6 py-3 rounded-xl shadow transition">
                Learn Our Story
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
