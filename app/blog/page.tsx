import { Suspense } from 'react'
import { client } from '@/sanity/lib/client'
import { allPostsQuery, allCategoriesQuery, postsByCategoryQuery, searchPostsQuery } from '@/sanity/lib/queries'
import BlogCard from '@/components/blog/BlogCard'
import BlogHero from '@/components/blog/BlogHero'
import BlogSearch from '@/components/blog/BlogSearch'
import CategoryFilter from '@/components/blog/CategoryFilter'
import Script from 'next/script'

export const revalidate = 3600 // ISR: revalidate every hour

export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'Blog | Hard Water Solutions & Water Treatment Insights | Ekotex',
  description:
    'Explore expert insights on hard water problems, water treatment solutions, industrial descaling, and sustainable practices. Stay informed with Ekotex.',
  keywords: [
    'hard water blog',
    'water treatment insights',
    'descaling solutions',
    'hard water problems',
    'Ekotex blog',
    'water softener guide',
    'pipeline scaling articles',
  ],
  openGraph: {
    title: 'Ekotex Blog | Hard Water Solutions & Insights',
    description:
      'Expert articles on solving hard water problems across homes, industries, and agriculture.',
    url: 'https://www.ekotexelectrificient.com/blog',
    type: 'website',
    siteName: 'Ekotex Electrificient',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ekotex Blog | Hard Water Solutions',
    description: 'Expert insights on hard water treatment and descaling solutions.',
    images: ['/opengraph-image.png'],
  },
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/blog',
  },
}

async function getPosts(searchQuery, categorySlug) {
  if (searchQuery) {
    return client.fetch(searchPostsQuery, { searchQuery })
  }
  if (categorySlug) {
    return client.fetch(postsByCategoryQuery, { categorySlug })
  }
  return client.fetch(allPostsQuery)
}

export default async function BlogPage({ searchParams }) {
  const resolvedParams = await searchParams
  const searchQuery = resolvedParams?.q || ''
  const categorySlug = resolvedParams?.category || ''

  const [posts, categories] = await Promise.all([
    getPosts(searchQuery, categorySlug),
    client.fetch(allCategoriesQuery),
  ])

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.ekotexelectrificient.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://www.ekotexelectrificient.com/blog',
      },
    ],
  }

  return (
    <>
      <Script
        id="blog-breadcrumb-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
      >
        {JSON.stringify(breadcrumbSchema)}
      </Script>

      <BlogHero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-8">
          <Suspense fallback={null}>
            <BlogSearch />
          </Suspense>
        </div>

        <div className="mb-8">
          <Suspense fallback={null}>
            <CategoryFilter categories={categories || []} />
          </Suspense>
        </div>

        {/* Active filters indicator */}
        {(searchQuery || categorySlug) && (
          <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <span>
              {posts?.length || 0} result{posts?.length !== 1 ? 's' : ''}
            </span>
            {searchQuery && (
              <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
                Search: &quot;{searchQuery}&quot;
              </span>
            )}
            {categorySlug && (
              <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
                Category: {categorySlug.replace(/-/g, ' ')}
              </span>
            )}
          </div>
        )}

        {/* Blog Grid */}
        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-1">No articles found</h3>
            <p className="text-sm text-gray-500">
              {searchQuery
                ? `No results for "${searchQuery}". Try a different search term.`
                : 'Check back soon for new articles.'}
            </p>
          </div>
        )}
      </section>
    </>
  )
}
