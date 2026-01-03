'use client'
import React, { useState, useRef, useEffect } from 'react';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { faqData } from '@/data/FaqData';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative bg-gradient-to-br from-[#f0f4ff] to-[#e1f0ff] py-16 px-4">
      <div className="max-w-6xl mx-auto rounded-3xl backdrop-blur-lg bg-white/70 px-8 py-12 border-b-2 border-gray-200">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-3 tracking-tight">
          Frequently Asked Questions
        </h1>
        <h2 className="text-center text-gray-600 mb-6 text-lg">
          Find answers to the most common questions
        </h2>
        <div className="mx-auto mb-10 w-24 h-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />

        {/* FAQ Items - Two Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqData.map((data, index) => {
          const isOpen = openIndex === index;
          const contentRef = useRef(null);
          const [height, setHeight] = useState('0px');

          useEffect(() => {
            if (isOpen && contentRef.current) {
              setHeight(`${contentRef.current.scrollHeight}px`);
            } else {
              setHeight('0px');
            }
          }, [isOpen]);

          return (
            <div
              key={index}
              className={`overflow-hidden transition-all duration-300 mb-5 border-b-2 border-gray-200
                ${isOpen ? 'bg-white/80' : 'bg-white/60 hover:bg-white/70'}`}
            >
              {/* Question */}
              <button
                className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none transition-all duration-200"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
              >
                <span className="text-lg md:text-xl font-semibold text-gray-800">
                  {data.question}
                </span>
                <span
                  className={`text-2xl transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-blue-600' : 'rotate-0 text-gray-500'
                  }`}
                >
                  {isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </span>
              </button>

              {/* Answer */}
              <div
                ref={contentRef}
                style={{
                  maxHeight: height,
                  transition: 'max-height 0.4s ease',
                }}
                className="overflow-hidden"
              >
                <div
                  className={`px-6 pb-6 text-gray-700 text-base leading-relaxed transition-all duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {data.answer}
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
};

export default Faq;
