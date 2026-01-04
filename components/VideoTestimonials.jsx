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
      "In my apartment, water quality is critical. After installing the descaling system, scaling on taps and equipment reduced significantly. Maintenance issues have almost disappeared.",
    thumbnail: "/thumbnail/thumbnail1.png",
    video: "/videos/feedback1.mp4",
  },
  {
    id: 2,
    name: "Mr. Rakesh",
    role: "Automation Engineer, Gandhinagar (Gujarat)",
    quote:
      "Hard water was affecting our machinery and pipelines. This solution worked without chemicals or salt and improved efficiency while reducing downtime.",
    thumbnail: "/thumbnail/thumbnail2.jpeg",
    video: "/videos/feedback2.mp4",
  },
  {
    id: 3,
    name: "Ms. Bina",
    role: "Homeowner",
    quote:
      "Earlier, white stains on bathroom tiles and taps were a daily problem. After installation, cleaning is easier and surfaces stay clean much longer.",
    thumbnail: "/thumbnail/thumbnail3.jpeg",
    video: "/videos/feedback.mp4",
  },
];



export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState(testimonials[0]);
  const [showPlayer, setShowPlayer] = useState(false);
  const mobileScrollRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setIsDown(true);
    setStartX(e.pageX - mobileScrollRef.current.offsetLeft);
    setScrollLeft(mobileScrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - mobileScrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    mobileScrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchStart = (e) => {
    setIsDown(true);
    setStartX(e.touches[0].pageX - mobileScrollRef.current.offsetLeft);
    setScrollLeft(mobileScrollRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX - mobileScrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    mobileScrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDown(false);
  };

   return (
    <section className="bg-[#0b0031] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-2xl font-semibold mb-8">
          Customer Testimonials
          <span className="block w-12 h-1 bg-purple-500 mt-2 rounded-full" />
        </h2>

        {/* DESKTOP */}
        <div className="hidden md:block">
          <div className="grid grid-cols-[65%_35%] gap-6">

            {/* MAIN PLAYER */}
            <div className="relative bg-[#07002c] rounded-2xl overflow-hidden h-[420px]">
              {!showPlayer ? (
                <>
                  <Image
                    src={activeVideo.thumbnail}
                    alt={activeVideo.name}
                    fill
                    sizes="(min-width:1024px) 65vw, 100vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  <button
                    onClick={() => setShowPlayer(true)}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label="Play video"
                  >
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center hover:scale-110 transition">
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
                  poster={activeVideo.thumbnail}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Text */}
              <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                <h3 className="text-lg font-semibold">
                  {activeVideo.name} | {activeVideo.role}
                </h3>
                <p className="text-sm text-gray-300 mt-1 max-w-xl">
                  {activeVideo.quote}
                </p>
              </div>
            </div>

            {/* SIDEBAR - All videos with scroll */}
<div className="h-[420px] overflow-y-auto overflow-x-hidden pr-2">
  <div className="flex flex-col gap-4">
    {testimonials.map((item) => (
      <button
        key={item.id}
        onClick={() => {
          setActiveVideo(item);
          setShowPlayer(false);
        }}
        className={`relative w-full h-[190px] rounded-xl overflow-hidden transition flex-shrink-0 ${
          activeVideo.id === item.id
            ? "ring-2 ring-purple-500 scale-[1.02]"
            : "hover:ring-1 hover:ring-white/30"
        }`}
      >
        <Image
          src={item.thumbnail}
          alt={item.name}
          fill
          sizes="(min-width:1024px) 35vw, 50vw"
          className="object-cover"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center justify-center">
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
        </div>

        {/* MOBILE */}
        <div 
          ref={mobileScrollRef}
          className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing select-none no-scrollbar"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="min-w-[85%] snap-start bg-[#070031] rounded-xl overflow-hidden"
            >
              <video
                src={item.video}
                controls
                poster={item.thumbnail}
                className="w-full h-76 object-cover"
              />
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
