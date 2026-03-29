'use client'
import { useRouter } from "next/navigation"
import React from "react"

const locations = [
  { state: "Maharashtra", city: "Mumbai" },
  { state: "Delhi", city: "New Delhi" },
  { state: "Karnataka", city: "Bangalore" },
  { state: "Goa", city: "Panaji" },
  { state: "Tamil Nadu", city: "Chennai" },
  { state: "Gujarat", city: "Ahmedabad" },
  { state: "Rajasthan", city: "Jaipur" },
  { state: "West Bengal", city: "Kolkata" },
  { state: "Uttar Pradesh", city: "Noida" },
  { state: "Telangana", city: "Hyderabad" },
  { state: "Punjab", city: "Chandigarh" },
  { state: "Kerala", city: "Kochi " },
]

export default function AffiliationsCard() {
  const router=useRouter();
  return (
    <div className="border-0 shadow-lg bg-white rounded-xl p-8">
      {/* Location Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {locations.map((location, index) => (
          <div
          onClick={()=>router.push('/#contact')}
            key={index}
            className="flex flex-col items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group"
          >
            {/* Inline Map Pin SVG */}
            <svg className="w-5 h-5 text-slate-600 mb-2 group-hover:text-slate-800" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10c0 7.5-7.5 11.25-7.5 11.25S4.5 17.5 4.5 10a7.5 7.5 0 1115 0z" />
            </svg>
            <div className="text-sm font-semibold text-slate-900 text-center">{location.state}</div>
            <div className="text-xs text-slate-600 text-center">{location.city}</div>
          </div>
        ))}
      </div>

      {/* Separator */}
      <div className="border-t border-gray-300 mb-10"></div>

      {/* Verify Credentials CTA */}
      <div className="text-center">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Verify Our Credentials</h3>
          <p className="text-slate-600">
            Access detailed certification documents and verify our credentials across all locations.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Button with External Link SVG */}
          <button 
          onClick={()=>router.push('/certificate')}
          className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 3h7m0 0v7m0-7L10 14" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10v11h11" />
            </svg>
            View Credentials
          </button>

          {/* Inline CheckCircle SVG */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>All credentials verified and up-to-date</span>
          </div>
        </div>
      </div>
    </div>
  )
}
