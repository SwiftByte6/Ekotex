'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export default function CategoryFilter({ categories }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeCategory = searchParams.get('category') || ''

  const handleCategoryClick = (categorySlug) => {
    const params = new URLSearchParams(searchParams.toString())
    if (categorySlug) {
      params.set('category', categorySlug)
    } else {
      params.delete('category')
    }
    // Remove search when filtering by category
    params.delete('q')
    router.push(`/blog?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" id="category-filter">
      <button
        onClick={() => handleCategoryClick('')}
        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
          !activeCategory
            ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white border-transparent shadow-md shadow-emerald-200'
            : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300 hover:text-emerald-700'
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat._id}
          onClick={() => handleCategoryClick(cat.slug.current)}
          className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
            activeCategory === cat.slug.current
              ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white border-transparent shadow-md shadow-emerald-200'
              : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300 hover:text-emerald-700'
          }`}
        >
          {cat.title}
        </button>
      ))}
    </div>
  )
}
