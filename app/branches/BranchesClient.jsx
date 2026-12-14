'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaLocationDot } from 'react-icons/fa6';
import { IoCall } from 'react-icons/io5';
import { MdMail } from 'react-icons/md';
import { FaClock, FaMapPin, FaWhatsapp, FaDirections, FaChevronRight } from 'react-icons/fa';
import { branchesData, headOfficeData, branchFaqs } from '@/data/branchData';

const SOLUTION_LINKS = [
  {
    title: 'Electronic Water Descaler Products',
    href: '/our-product',
    desc: 'Compare residential, commercial, agricultural, and industrial salt-free models.',
  },
  {
    title: 'Hard Water Solution for Housing Societies',
    href: '/solutions/hard-water-solution-housing-societies',
    desc: 'Protect overhead tanks, risers, and apartment plumbing without salt.',
  },
  {
    title: 'Borewell Water Scaling Solution',
    href: '/solutions/borewell-water-scaling-solution',
    desc: 'Stop heavy calcium and magnesium deposits from high-TDS borewell water.',
  },
  {
    title: 'Industrial Anti-Scaling Systems',
    href: '/solutions/industrial-anti-scaling-systems',
    desc: 'Prevent boiler, chiller, heat exchanger, and cooling tower scale buildup.',
  },
];

export default function BranchesClient() {
  const [selectedState, setSelectedState] = useState('All India');

  const states = useMemo(() => {
    const unique = Array.from(new Set(branchesData.map((b) => b.state).filter(Boolean)));
    return ['All India', ...unique];
  }, []);

  const filteredBranches = useMemo(() => {
    if (selectedState === 'All India') return branchesData;
    return branchesData.filter((branch) => branch.state === selectedState);
  }, [selectedState]);

  const headOfficeDirectionsUrl =
    'https://www.google.com/maps/search/?api=1&query=Ekotex+Electrificient+MIDC+Ambad+Nashik+Maharashtra+422010';

  return (
    <div className="mt-20 min-h-screen bg-white text-black">
      {/* Breadcrumb & Hero Intro */}
      <section className="max-w-6xl mx-auto px-4 pt-6 pb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600 hover:underline">
            Home
          </Link>
          <FaChevronRight className="text-xs text-gray-400" aria-hidden="true" />
          <span className="font-medium text-gray-900" aria-current="page">
            Branches &amp; Authorized Dealers
          </span>
        </nav>

        <div className="text-center space-y-3 max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-blue-700">
            Pan-India Sales, Installation &amp; Service Network
          </p>
          <h1 className="text-[clamp(1.75rem,2.4vw+1rem,3rem)] font-bold leading-tight text-gray-950">
            Ekotex Electrificient Branches &amp; Authorized Dealers in India
          </h1>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
            Find your nearest Ekotex branch for India&apos;s #1 salt-free electronic water descaler and hard water
            treatment systems. Visit our Nashik Head Office or authorized offices across{' '}
            <strong>Maharashtra, Gujarat (Gandhinagar, Vapi, Umbergaon), Karnataka (Bengaluru)</strong>, and{' '}
            <strong>Delhi NCR</strong>.
          </p>
          <div className="h-1 mx-auto w-20 bg-black rounded-full pt-0.5" />
        </div>
      </section>

      {/* Head Office Section */}
      <section aria-labelledby="head-office-heading" className="max-w-6xl mx-auto px-4 pb-12">
        <div className="text-center space-y-2 mb-8">
          <h2 id="head-office-heading" className="text-[clamp(1.4rem,2vw+0.8rem,2.4rem)] font-bold">
            Head Office – Nashik, Maharashtra
          </h2>
          <p className="text-sm text-gray-600">
            Manufacturing, R&amp;D, and National Customer Support Center
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 bg-gray-100 rounded-xl p-4 sm:p-6 shadow-sm">
          {/* Left Side */}
          <div className="flex flex-col md:w-1/2 rounded-lg p-2 sm:p-4 space-y-5">
            <h3 className="font-bold text-[clamp(1.25rem,2vw,1.85rem)] text-gray-900">
              {headOfficeData.name}
            </h3>

            {/* Address */}
            <div className="flex items-start gap-3">
              <FaLocationDot className="text-xl text-blue-700 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-gray-900">Address</h4>
                <address className="not-italic text-gray-700 text-sm sm:text-base leading-relaxed">
                  {headOfficeData.fullAddress}
                </address>
              </div>
            </div>

            {/* Contact Number */}
            <div className="flex items-start gap-3">
              <IoCall className="text-xl text-green-700 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-gray-900">Contact Number</h4>
                <a href={`tel:${headOfficeData.telephoneHref}`} className="text-gray-800 hover:text-blue-700 hover:underline">
                  {headOfficeData.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <MdMail className="text-xl text-red-600 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-gray-900">Email</h4>
                <a
                  href={`mailto:${headOfficeData.email}`}
                  className="text-gray-800 hover:text-blue-700 hover:underline break-all"
                >
                  {headOfficeData.email}
                </a>
              </div>
            </div>

            {/* Office Hours */}
            <div className="flex items-start gap-3">
              <FaClock className="text-xl text-gray-700 mt-1 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-semibold text-gray-900">Office Hours</h4>
                <p className="text-gray-700">{headOfficeData.officeHours}</p>
              </div>
            </div>

            {/* Branch Manager */}
            <div className="border-t border-gray-300 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
                {headOfficeData.managerTitle}
              </p>
              <p className="font-bold text-gray-900">{headOfficeData.managerName}</p>
              <p className="text-sm text-gray-600">{headOfficeData.managerExperience}</p>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${headOfficeData.telephoneHref}`}
                className="flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-medium rounded hover:bg-gray-800 transition"
              >
                <IoCall aria-hidden="true" /> Call Now
              </a>
              <a
                href={headOfficeDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-black text-sm font-medium rounded hover:bg-gray-200 transition"
              >
                <FaDirections aria-hidden="true" /> Get Directions
              </a>
              <a
                href={`https://wa.me/${headOfficeData.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-green-700 text-green-800 text-sm font-medium rounded hover:bg-green-50 transition"
              >
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side Map */}
          <div className="md:w-1/2">
            <div className="w-full h-[380px] md:h-full min-h-[340px] rounded-lg overflow-hidden shadow-sm">
              <iframe
                src={headOfficeData.mapEmbedUrl}
                width="100%"
                height="100%"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ekotex Electrificient Nashik Head Office Location Map"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Branches Section */}
      <section aria-labelledby="regional-branches-heading" className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-2 mb-8">
            <h2 id="regional-branches-heading" className="text-[clamp(1.4rem,2vw+0.8rem,2.4rem)] font-bold">
              Our Regional Branches &amp; Authorized Centers
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Select your state to locate an Ekotex hard water solution dealer for site assessment, water testing, and
              clamp-on descaler supply.
            </p>
            <div className="h-1 mx-auto w-16 bg-black rounded-full" />
          </div>

          {/* Interactive State Filter */}
          <div role="tablist" aria-label="Filter branches by state" className="flex flex-wrap justify-center gap-2 mb-8">
            {states.map((stateName) => {
              const active = selectedState === stateName;
              return (
                <button
                  key={stateName}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedState(stateName)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                    active
                      ? 'bg-black text-white shadow'
                      : 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-200'
                  }`}
                >
                  {stateName}
                </button>
              );
            })}
          </div>

          {/* Branch Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredBranches.map((branch) => {
              const mapsSearchUrl =
                branch.mapLink ||
                (branch.address
                  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${branch.company ? `${branch.company}, ` : ''}${branch.address}`
                    )}`
                  : null);

              return (
                <article
                  key={branch.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 relative flex flex-col"
                >
                  {/* Coming Soon Badge */}
                  {branch.comingSoon && (
                    <div className="absolute top-4 right-4 bg-stone-900/75 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md z-10">
                      Coming Soon ...
                    </div>
                  )}

                  {/* Image */}
                  <div className="relative h-[300px] sm:h-[340px] bg-gray-200">
                    {branch.image ? (
                      <Image
                        src={branch.image}
                        alt={branch.altText || `Ekotex Electrificient ${branch.city} Branch`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-sky-100 text-center px-6">
                        <FaMapPin className="text-5xl text-blue-700 mb-3" aria-hidden="true" />
                        <p className="font-bold text-lg text-gray-800">
                          {branch.company || `Ekotex ${branch.city}`}
                        </p>
                        <p className="text-sm text-gray-600">{branch.state}, India</p>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      {/* City Name */}
                      <div>
                        <div className="flex items-center gap-2">
                          <FaMapPin className="text-xl text-blue-600 flex-shrink-0" aria-hidden="true" />
                          <h3 className="font-bold text-xl text-gray-950">{branch.city}</h3>
                        </div>
                        {branch.company && (
                          <p className="text-sm font-semibold text-blue-700 mt-0.5">{branch.company}</p>
                        )}
                        <p className="text-xs font-medium text-gray-500 mt-0.5">
                          {branch.state ? `${branch.state} • ` : ''}
                          {branch.openedDate}
                        </p>
                      </div>

                      {/* Address */}
                      {branch.address && (
                        <div className="flex items-start gap-2">
                          <FaLocationDot className="text-lg text-gray-700 mt-1 flex-shrink-0" aria-hidden="true" />
                          <address className="not-italic text-sm text-gray-700 leading-relaxed">
                            {branch.address}
                          </address>
                        </div>
                      )}

                      {/* Contact */}
                      {branch.phone && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <IoCall className="text-lg text-green-600 flex-shrink-0" aria-hidden="true" />
                          <a
                            href={`tel:${branch.phone}`}
                            className="text-sm text-gray-800 hover:text-blue-600 hover:underline"
                          >
                            {branch.phone}
                          </a>
                          {branch.additionalPhone && (
                            <>
                              <span className="text-gray-400">/</span>
                              <a
                                href={`tel:${branch.additionalPhone.replace(/\s+/g, '')}`}
                                className="text-sm text-gray-800 hover:text-blue-600 hover:underline"
                              >
                                {branch.additionalPhone}
                              </a>
                            </>
                          )}
                        </div>
                      )}

                      {/* Email */}
                      {branch.email && (
                        <div className="flex items-center gap-2">
                          <MdMail className="text-lg text-red-600 flex-shrink-0" aria-hidden="true" />
                          <a
                            href={`mailto:${branch.email}`}
                            className="text-sm text-gray-800 hover:text-blue-600 hover:underline truncate"
                          >
                            {branch.email}
                          </a>
                        </div>
                      )}

                      {/* Office Hours */}
                      {branch.officeHours && (
                        <div className="flex items-start gap-2">
                          <FaClock className="text-lg text-gray-700 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <p className="text-sm text-gray-700">{branch.officeHours}</p>
                        </div>
                      )}

                      {/* Service Areas */}
                      {branch.serviceAreas && branch.serviceAreas.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {branch.serviceAreas.map((area) => (
                            <span
                              key={area}
                              className="text-xs bg-sky-50 text-sky-900 border border-sky-200 px-2.5 py-0.5 rounded-full"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 space-y-3">
                      {/* Branch Manager */}
                      {(branch.managerTitle || branch.managerName || branch.managerExperience) && (
                        <div className="border-t border-gray-200 pt-3">
                          {branch.managerTitle && (
                            <p className="text-xs font-semibold text-gray-600">{branch.managerTitle}</p>
                          )}
                          {branch.managerName && (
                            <p className="text-sm font-bold text-gray-900">{branch.managerName}</p>
                          )}
                          {branch.managerExperience && (
                            <p className="text-xs text-gray-500">{branch.managerExperience}</p>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {!branch.comingSoon ? (
                          <>
                            {branch.phone && (
                              <>
                                <a
                                  href={`tel:${branch.phone}`}
                                  className="flex items-center gap-1 px-3 py-2 bg-black text-white text-xs font-medium rounded hover:bg-gray-800 transition"
                                >
                                  <IoCall aria-hidden="true" /> Call
                                </a>
                                <a
                                  href={`https://wa.me/${branch.phone.replace(/\D/g, '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 px-3 py-2 border border-green-700 text-green-800 text-xs font-medium rounded hover:bg-green-50 transition"
                                >
                                  <FaWhatsapp aria-hidden="true" /> WhatsApp
                                </a>
                              </>
                            )}
                            {mapsSearchUrl && (
                              <a
                                href={mapsSearchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-3 py-2 border border-black text-xs font-medium rounded hover:bg-gray-100 transition"
                              >
                                <FaDirections aria-hidden="true" /> Map
                              </a>
                            )}
                            {!branch.phone && (
                              <a
                                href={`tel:${headOfficeData.telephoneHref}`}
                                className="flex items-center gap-1 px-3 py-2 bg-black text-white text-xs font-medium rounded hover:bg-gray-800 transition"
                              >
                                <IoCall aria-hidden="true" /> Central Enquiry
                              </a>
                            )}
                          </>
                        ) : (
                          <button
                            disabled
                            className="w-full px-3 py-2 bg-gray-300 text-gray-600 text-xs rounded cursor-not-allowed"
                          >
                            Coming Soon
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regional Solutions & Internal Linking */}
      <section aria-labelledby="solutions-coverage-heading" className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <h2 id="solutions-coverage-heading" className="text-2xl sm:text-3xl font-bold text-gray-950">
            Salt-Free Hard Water Solutions Available at All Branches
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            From high-TDS borewell water in Gujarat and Delhi to housing society pipelines in Mumbai, Nashik, and
            Bengaluru, explore the right system for your property.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SOLUTION_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-5 rounded-xl border border-gray-200 bg-sky-50/50 hover:bg-sky-50 hover:border-blue-300 transition shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
              <span className="mt-4 text-xs font-bold text-blue-700 uppercase tracking-wide">
                Explore Solution →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium">
          <Link href="/how-it-works" className="text-blue-700 hover:underline">
            How Electronic Descaling Works
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/installation-guide" className="text-blue-700 hover:underline">
            Installation Guide
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/review" className="text-blue-700 hover:underline">
            Customer Reviews
          </Link>
          <span className="text-gray-300">|</span>
          <Link href="/contact-us" className="text-blue-700 hover:underline">
            Request Dealership / Pan-India Shipping
          </Link>
        </div>
      </section>

      {/* Branch FAQs Section (Synced with FAQPage JSON-LD) */}
      <section aria-labelledby="branch-faq-heading" className="bg-gray-50 py-14 px-4 border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <h2 id="branch-faq-heading" className="text-2xl sm:text-3xl font-bold text-gray-950">
              Frequently Asked Questions – Ekotex Branches &amp; Service
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Quick answers about visiting our offices, regional delivery, and installation across India.
            </p>
          </div>

          <div className="space-y-4">
            {branchFaqs.map((faq) => (
              <details
                key={faq.question}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm group"
              >
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                  <span>{faq.question}</span>
                  <span className="text-blue-700 font-bold text-lg group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm sm:text-base text-gray-700 mt-3 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
