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
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl px-8 py-12 border border-gray-100">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-3 tracking-tight">
          Frequently Asked Questions
        </h1>
        <h2 className="text-center text-gray-500 mb-6 text-lg">
          Find answers to the most common questions
        </h2>
        <div className="mx-auto mb-10 w-24 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600" />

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
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl mb-5"
            >
              <button
                className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
              >
                <span className="text-lg md:text-xl font-semibold text-gray-800">
                  {data.question}
                </span>
                <span className="text-2xl text-blue-600">
                  {isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </span>
              </button>

              {isOpen && (
                <div
                  ref={contentRef}
                  style={{
                    maxHeight: height,
                    transition: 'max-height 0.3s ease',
                  }}
                  className="px-6 py-6  bg-gray-200 text-gray-700 overflow-hidden"
                >
                  <p className="text-base leading-relaxed">
                    {data.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Faq;
