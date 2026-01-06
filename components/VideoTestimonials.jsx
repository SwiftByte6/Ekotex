"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState, useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Dr. Sachin Tikekar",
    role: "MDS Orthodontist (Apartment Installation)",
    quote:
      "In my personal bungalow, water quality is extremely important. After installing the descaling system, scaling on taps, bathrooms, and household equipment reduced significantly.",
    thumbnail: "/thumbnail/thumbnail1.png",
    video: "/videos/feedback1.mp4",
  },
  {
    id: 2,
    name: "Miss Chhavi & Mr. Praveen",
    role: "Director, Funstone School",
    quote:
      "Scale buildup reduced noticeably across our residential building. Maintenance concerns nearly disappeared.",
    thumbnail: "/thumbnail/thumbnail4.png",
    video: "/videos/feedback3.mp4",
  },
  {
    id: 3,
    name: "Mr. Rakesh",
    role: "Automation Engineer, Gandhinagar",
    quote:
      "Hard water was affecting machinery and pipelines. This worked without chemicals or salt.",
    thumbnail: "/thumbnail/thumbnail2.jpeg",
    video: "/videos/feedback2.mp4",
  },
  {
    id: 4,
    name: "Ms. Bina",
    role: "Homeowner",
    quote:
      "Earlier white stains were a daily problem. Now cleaning is much easier.",
    thumbnail: "/thumbnail/thumbnail3.jpeg",
    video: "/videos/feedback.mp4",
  },
];

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState(testimonials[0]);
  const [showPlayer, setShowPlayer] = useState(false);

  // 🔥 orientation map (id -> vertical | horizontal)
  const [orientationMap, setOrientationMap] = useState({});

  const handleLoadedMetadata = (
    e,
    id
  ) => {
    const video = e.currentTarget;
    const orientation =
      video.videoHeight > video.videoWidth ? "vertical" : "horizontal";

    setOrientationMap((prev) => ({
      ...prev,
      [id]: orientation,
    }));
  };

  const getAspectClass = (id) =>
    orientationMap[id] === "vertical" ? "aspect-[9/16]" : "aspect-[16/9]";

  return (
    <section className="bg-[#0b0031] text-white py-16">
      <div className="max-w-[85vw] mx-auto px-6">

        {/* Heading */}
        <h2 className="text-2xl font-semibold mb-8">
          Customer Testimonials
          <span className="block w-12 h-1 bg-purple-500 mt-2 rounded-full" />
        </h2>

        {/* DESKTOP */}
        <div className="hidden md:grid grid-cols-[63%_37%] gap-6">

          {/* MAIN PLAYER */}
          <div
            className={`relative bg-[#07002c] rounded-2xl overflow-hidden ${
              getAspectClass(activeVideo.id)
            } ${
              orientationMap[activeVideo.id] === "vertical"
                ? "max-w-[380px] mx-auto"
                : "w-full"
            }`}
          >
            {!showPlayer ? (
              <>
                <Image
                  src={activeVideo.thumbnail}
                  alt={activeVideo.name}
                  fill
                  className="object-cover"
                  priority
                />

                <div className="absolute inset-0 bg-black/50" />

                <button
                  onClick={() => setShowPlayer(true)}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition">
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
                playsInline
                onLoadedMetadata={(e) =>
                  handleLoadedMetadata(e, activeVideo.id)
                }
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            {/* TEXT */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="font-semibold">
                {activeVideo.name} | {activeVideo.role}
              </h3>
              <p className="text-sm text-gray-300 mt-1">
                {activeVideo.quote}
              </p>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="h-[560px] overflow-y-auto pr-2">
            <div className="flex flex-col gap-4">
              {testimonials.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveVideo(item);
                    setShowPlayer(false);
                  }}
                  className={`relative w-full rounded-xl overflow-hidden transition 
                    aspect-16/9
                   ${
                    activeVideo.id === item.id
                      ? "ring-2 ring-purple-500 scale-[1.02]"
                      : "hover:ring-1 hover:ring-white/30"
                  }`}
                >
                  <Image
                    src={item.thumbnail}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />

                  {/* preload hidden video just to detect orientation */}
                  <video
                    src={item.video}
                    className="hidden"
                    preload="metadata"
                    onLoadedMetadata={(e) =>
                      handleLoadedMetadata(e, item.id)
                    }
                  />

                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <Play className="text-black ml-1" size={16} />
                    </div>
                  </div>

                  <div className="absolute bottom-2 left-3">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-300">{item.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE */}
        <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className={`min-w-[85%] snap-start bg-[#070031] rounded-xl overflow-hidden`}
            >
              <div className='aspect-16-9'>
                <video
                  src={item.video}
                  controls
                  poster={item.thumbnail}
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) =>
                    handleLoadedMetadata(e, item.id)
                  }
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4">
                <h4 className="font-medium">
                  {item.name} | {item.role}
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  {item.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
