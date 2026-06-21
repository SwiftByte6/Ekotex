'use client'

import { useState, useEffect } from 'react'

export default function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!headings || headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -70% 0px' }
    )

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (!headings || headings.length === 0) return null

  const scrollToHeading = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  const levelIndent = {
    h2: 'pl-0',
    h3: 'pl-4',
    h4: 'pl-8',
  }

  return (
    <>
      {/* Mobile toggle */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-sm font-semibold text-gray-700 bg-gray-50 px-4 py-3 rounded-xl w-full border border-gray-200"
        >
          <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          Table of Contents
          <svg
            className={`w-4 h-4 ml-auto transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {isOpen && (
          <nav className="mt-2 bg-white border border-gray-200 rounded-xl p-4 shadow-lg">
            <ul className="space-y-1">
              {headings.map((heading) => (
                <li key={heading.id} className={levelIndent[heading.level] || ''}>
                  <button
                    onClick={() => scrollToHeading(heading.id)}
                    className={`text-left w-full text-sm py-1.5 px-2 rounded-lg transition-all duration-200 ${
                      activeId === heading.id
                        ? 'text-emerald-700 bg-emerald-50 font-medium'
                        : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    {heading.text}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop sticky sidebar */}
      <nav className="hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
            On this page
          </h3>
          <ul className="space-y-0.5">
            {headings.map((heading) => (
              <li key={heading.id} className={levelIndent[heading.level] || ''}>
                <button
                  onClick={() => scrollToHeading(heading.id)}
                  className={`text-left w-full text-sm py-1.5 px-3 rounded-lg transition-all duration-200 ${
                    activeId === heading.id
                      ? 'text-emerald-700 bg-emerald-100/60 font-medium border-l-2 border-emerald-500'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-white'
                  }`}
                >
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  )
}
