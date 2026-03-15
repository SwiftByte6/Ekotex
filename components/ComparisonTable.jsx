'use client'
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { IoMdRemoveCircleOutline } from "react-icons/io";
import Image from "next/image";

const solutions = [
  {
    feature: "Prevents Hard Water Scaling",
    ekotex: "✓",
    others: ["✓", "✓", "✓", "✕"],
  },
  {
    feature: "Zero Monthly Salt/Chemical Cost",
    ekotex: "✓",
    others: ["✓", "✕", "✓", "✕"],
  },
  {
    feature: "100% Maintenance Free",
    ekotex: "✓",
    others: ["🟠", "✕", "✕", "✕"],
  },
  {
    feature: "Reduces Energy Bills (up to 15%)",
    ekotex: "✓",
    others: ["✓", "🟠", "🟠", "🟠"],
  },
  {
    feature: "Removes Existing Pipe Scale",
    ekotex: "✓",
    others: ["🟠", "✕", "✕", "✓"],
  },
  {
    feature: "Zero Water Wastage (Eco-Friendly)",
    ekotex: "✓",
    others: ["✓", "✕", "✕", "✕"],
  },
];

const icons = {
  "✓": <FaCheckCircle className="text-green-600 mx-auto" />,
  "✕": <FaTimesCircle className="text-red-500 mx-auto" />,
  "🟠": <IoMdRemoveCircleOutline className="text-yellow-500 mx-auto" />,
};

export default function ComparisonTable() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8">Solutions Comparison</h2>
      <div className="overflow-auto">
        <table className="w-full text-left border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 font-semibold">Features</th>
              <th className="md:p-4 font-semibold text-blue-600 bg-gray-200 text-center">
              <div className="flex items-center justify-center">
                <Image
                  src="/Logo.png"
                  alt="Ekotex company logo - electronic water descaler brand"
                  width={50}
                  height={40}
                  className="w-16 sm:w-20 md:w-24 lg:w-28 h-auto object-contain"
                />
              </div>
            </th>
              <th className="p-4 font-semibold ">Other Water Conditioning</th>
              <th className="p-4 font-semibold">Water Softening</th>
              <th className="p-4 font-semibold">Reverse Osmosis</th>
              <th className="p-4 font-semibold">Chemical Descaling</th>
            </tr>
          </thead>
          <tbody>
            {solutions.map((row, index) => (
              <tr key={index} className="border-t border-gray-300">
                <td className="p-4 font-medium">{row.feature}</td>
                <td className="p-4  bg-gray-200">{icons[row.ekotex]}</td>
                {row.others.map((value, i) => (
                  <td key={i} className={` p-4`}>{icons[value]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <FaCheckCircle className="text-green-600" />
            <span>Effective</span>
          </div>
          <div className="flex items-center space-x-1">
            <IoMdRemoveCircleOutline className="text-yellow-500" />
            <span>Partly Effective</span>
          </div>
          <div className="flex items-center space-x-1">
            <FaTimesCircle className="text-red-500" />
            <span>Ineffective</span>
          </div>
        </div>
      </div>
    </div>
  );
}
