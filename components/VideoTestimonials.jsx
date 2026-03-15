"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState, useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Dr. Sachin Tikekar",
    role: "Secretary, Skyline Residency",
    quote: "As a society secretary, water maintenance was our biggest headache. After installing Ekotex, scaling in our main inlet pipelines and individual geysers reduced by over 90%.",
    thumbnail: "/thumbnail/thumbnail1.png",
    video: "/videos/feedback1.mp4",
    orientation: "horizontal"
  },
  {
    id: 2,
    name: "Miss Chhavi & Mr. Praveen",
    role: "Facility Manager, Commercial Building",
    quote: "Our commercial facility depends on continuous water flow. Ekotex has been a zero-maintenance miracle, protecting our cooling towers and appliances.",
    thumbnail: "/thumbnail/thumbnail4.png",
    video: "/videos/feedback3.mp4",
    orientation: "horizontal"
  },
  {
    id: 3,
    name: "Mr. Rakesh",
    role: "Industrial Plant Head, Gandhinagar",
    quote: "Scaling in industrial pipelines used to cost us lakhs in downtime. This electromagnetic system has completely solved our borewell water scaling problem.",
    thumbnail: "/thumbnail/thumbnail2.jpeg",
    video: "/videos/feedback2.mp4",
    orientation: "vertical"
  },
  {
    id: 4,
    name: "Ms. Bina",
    role: "Homeowner & Board Member",
    quote: "White stains on taps and geyser failures were a weekly ordeal. Ekotex is truly the best salt-free water softener alternative for modern Indian households.",
    thumbnail: "/thumbnail/thumbnail3.jpeg",
    video: "/videos/feedback.mp4",
    orientation: "vertical"
  },
];

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState(testimonials[0]);
  const [showPlayer, setShowPlayer] = useState(false);
  const [playingMobileId, setPlayingMobileId] = useState(null);

  const getAspectClass = (item) =>
    item.orientation === "vertical" ? "aspect-[9/16]" : "aspect-[16/9]";

  return (
    <section className="bg-[#0b0031] text-white py-16">
      <div className="max-w-[85vw] mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-8">
          Customer Testimonials
          <span className="block w-12 h-1 bg-purple-500 mt-2 rounded-full" />
        </h2>

        {/* DESKTOP */}
        <div className="hidden md:grid grid-cols-[63%_37%] gap-6">
          <div className={`relative bg-[#07002c] rounded-2xl overflow-hidden ${getAspectClass(activeVideo)} ${activeVideo.orientation === "vertical" ? "max-w-[380px] mx-auto" : "w-full"}`}>
            {!showPlayer ? (
              <>
                <Image
                  src={activeVideo.thumbnail}
                  alt={activeVideo.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/50" />
                <button
                  onClick={() => setShowPlayer(true)}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                    <Play className="text-black ml-1" />
                  </div>
                </button>
              </>
            ) : (
              <video
                key={activeVideo.video}
                src={activeVideo.video}
                controls
                autoPlay
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute bottom-4 left-4 right-4 bg-black/20 backdrop-blur-sm p-4 rounded-lg pointer-events-none">
              <h3 className="font-semibold">{activeVideo.name} | {activeVideo.role}</h3>
              <p className="text-sm text-gray-300 mt-1">{activeVideo.quote}</p>
            </div>
          </div>

          <div className="h-[560px] overflow-y-auto pr-2 custom-scrollbar">
            <div className="flex flex-col gap-4">
              {testimonials.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveVideo(item);
                    setShowPlayer(false);
                  }}
                  className={`relative w-full rounded-xl overflow-hidden transition-all aspect-video ${activeVideo.id === item.id ? "ring-2 ring-purple-500 scale-[1.02]" : "opacity-70 hover:opacity-100"}`}
                >
                  <Image
                    src={item.thumbnail}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="20vw"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <Play className="text-black ml-1" size={16} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE */}
        <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4">
          {testimonials.map((item) => (
            <div key={item.id} className="min-w-[85%] snap-start bg-[#070031] rounded-xl overflow-hidden border border-white/10">
              <div className={`relative ${getAspectClass(item)} w-full`}>
                {playingMobileId === item.id ? (
                  <video
                    src={item.video}
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <Image
                      src={item.thumbnail}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="85vw"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center" onClick={() => setPlayingMobileId(item.id)}>
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
                        <Play className="text-black ml-1" />
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="p-4">
                <h4 className="font-medium text-purple-300">{item.name}</h4>
                <p className="text-xs text-gray-400">{item.role}</p>
                <p className="text-sm text-gray-300 mt-2 line-clamp-2">{item.quote}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

