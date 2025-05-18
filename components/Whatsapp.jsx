"use client"
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

const whatsapp = () => {
  const whatsappLink = "https://wa.me/919011189549"; // Replace with your WhatsApp number

  return (
    <div className="fixed bottom-10 right-10 flex flex-col items-center z-50">
      {/* Tooltip / label */}
      <div className="mb-2 text-sm bg-white text-black px-3 py-1 rounded shadow">
        Chat with us
      </div>

      {/* Animated button */}
      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg text-white"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <FaWhatsapp size={28} />
      </motion.a>
    </div>
  );
};

export default whatsapp;
