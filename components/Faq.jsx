'use client'
import React, { useState, useRef, useEffect } from 'react'
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { faqData } from '@/data/FaqData';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 text-center mb-3">
        Frequently Asked Questions
      </h1>
      <h2 className="text-center text-gray-600 mb-6">
        Find answers to the most common questions
      </h2>
      <div className="mx-auto mb-8 w-24 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600" />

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
            className="border border-gray-300 rounded-2xl overflow-hidden shadow-lg m-4"
          >
            <button
              className="w-full flex justify-between items-center bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold px-6 py-4 focus:outline-none"
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
            >
              <span className="text-lg md:text-xl">{data.question}</span>
              <span className="text-2xl">
                {isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
              </span>
            </button>

       {isOpen&&
            <div
              ref={contentRef}
              style={{
                maxHeight: height,
                transition: 'max-height 0.3s ease',
              }}
              className={`px-6 py-4 bg-white text-gray-700 text-base overflow-hidden`}
            >
              <p>{data.answer}</p>
            </div>
       }
          </div>
        );
      })}
    </div>
  );
};

export default Faq;
