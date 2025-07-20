'use client'
import { FaCommentDots } from 'react-icons/fa';
import { SiGoogleforms } from "react-icons/si";


const FeedbackForm = () => {
   return (
    
     <a
      href="https://docs.google.com/forms/d/e/1FAIpQLScKvyTzyzULxX8-NHMGe4OZgWxRxzFxxox2hr89PnHROAWQFw/viewform"
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="w-full max-w-md mx-auto mt-4 h-auto rounded-2xl shadow-2xl flex flex-col p-6 bg-white items-center gap-4 hover:shadow-blue-300 transition-all duration-300 cursor-pointer">
        <SiGoogleforms size={100} className="text-blue-600" />
        
        <div className="flex flex-col items-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800">
            Quiz
          </h1>
          <p className="text-sm text-gray-600 text-center mt-2">
            We'd love to hear your thoughts!
          </p>
        </div>
      </div>
    </a>
  );
};

export default FeedbackForm;
