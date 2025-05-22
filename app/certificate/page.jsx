import React from "react";

// Dummy data for certificates
const certificates = [
  {
    id: 1,
    image: "/Logo.png",
    description: "ISO 9001:2015 Certified for Quality Management."
  },
  {
    id: 2,
    image: "/How.png",
    description: "Best Innovation Award 2024."
  },
  {
    id: 3,
    image: "/Product1.png",
    description: "Eco-Friendly Product Certification."
  }
];

export default function CertificatePage() {
  return (
    <div className="py-10 px-4 bg-gray-50 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800">Our Certificates</h1>
      <div className="flex flex-wrap gap-8 justify-center">
        {certificates.map(cert => (
          <div
            key={cert.id}
            className="bg-white rounded-xl shadow-md p-6 w-72 flex flex-col items-center hover:shadow-lg transition-shadow duration-200"
          >
            <img
              src={cert.image}
              alt="certificate"
              className="w-28 h-28 object-contain mb-4 rounded"
            />
            <p className="text-center text-gray-700 text-base">{cert.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
