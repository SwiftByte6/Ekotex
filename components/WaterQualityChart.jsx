'use client'
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Hardness', Before: 700, After: 100 },
  { name: 'Calcium', Before: 600, After: 80 },
  { name: 'Magnesium', Before: 500, After: 70 },
  { name: 'Iron', Before: 400, After: 30 },
  { name: 'TDS', Before: 300, After: 90 },
];

const WaterQualityChart = () => {
  return (
    <div className="w-full h-96">
      <h2 className="text-2xl font-bold mb-4 text-center">Water Quality Comparison</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis label={{ value: 'PPM', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="Before" fill="#ff4d4d" /> {/* Red color for Before */}
          <Bar dataKey="After" fill="#00cc44" /> {/* Green color for After */}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WaterQualityChart;
