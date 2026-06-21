import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { PortableText } from '@portabletext/react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { postBySlugQuery, relatedPostsQuery, allPostSlugsQuery } from '@/sanity/lib/queries'
import PortableTextComponents, { extractHeadings } from '@/components/blog/PortableTextComponents'
import TableOfContents from '@/components/blog/TableOfContents'
import RelatedArticles from '@/components/blog/RelatedArticles'

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = await client.fetch(allPostSlugsQuery)
  return (slugs || []).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await client.fetch(postBySlugQuery, { slug })

  if (!post) {
    return { title: 'Post Not Found | Ekotex Blog' }
  }

  const ogImage = post.featuredImage
    ? urlFor(post.featuredImage).width(1200).height(630).url()
    : 'https://www.ekotexelectrificient.com/opengraph-image.png'

  return {
    metadataBase: new URL('https://www.ekotexelectrificient.com'),
    title: post.seoTitle || `${post.title} | Ekotex Blog`,
    description: post.seoDescription || post.excerpt || '',
    keywords: post.seoKeywords || [],
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt || '',
      url: `https://www.ekotexelectrificient.com/blog/${post.slug.current}`,
      type: 'article',
      siteName: 'Ekotex Electrificient',
      publishedTime: post.publishedAt,
      authors: post.author?.name ? [post.author.name] : [],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt || '',
      images: [ogImage],
    },
    alternates: {
      canonical: `https://www.ekotexelectrificient.com/blog/${post.slug.current}`,
    },
  }
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params
  const post = await client.fetch(postBySlugQuery, { slug })

  if (!post) {
    notFound()
  }

  // Fetch related posts
  const relatedPosts = post.category?._id
    ? await client.fetch(relatedPostsQuery, {
        categoryId: post.category._id,
        postId: post._id,
      })
    : []

  const headings = extractHeadings(post.content)

  const featuredImageUrl = post.featuredImage
    ? urlFor(post.featuredImage).width(1400).height(600).url()
    : null

  const authorImageUrl = post.author?.image
    ? urlFor(post.author.image).width(80).height(80).url()
    : null

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  // Structured data
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt || '',
    image: featuredImageUrl || '',
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Ekotex Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Ekotex Electrificient',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.ekotexelectrificient.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.ekotexelectrificient.com/blog/${post.slug.current}`,
    },
  }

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
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.ekotexelectrificient.com/blog/${post.slug.current}`,
      },
    ],
  }

  return (
    <>
      <Script id="article-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(articleSchema)}
      </Script>
      <Script id="article-breadcrumb-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(breadcrumbSchema)}
      </Script>

      <article>
        {/* Hero Image */}
        {featuredImageUrl && (
          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[480px] bg-gray-900">
            <Image
              src={featuredImageUrl}
              alt={post.featuredImage?.alt || post.title}
              fill
              priority
              className="object-cover opacity-90"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Breadcrumb over image */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-14">
              <nav className="flex items-center gap-2 text-sm text-gray-300 mb-3">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
                <span>/</span>
                <span className="text-white truncate max-w-[200px]">{post.title}</span>
              </nav>
              {post.category && (
                <span className="inline-block bg-emerald-500/90 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {post.category.title}
                </span>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight max-w-4xl">
                {post.title}
              </h1>
            </div>
          </div>
        )}

        {/* Header if no featured image */}
        {!featuredImageUrl && (
          <div className="bg-gradient-to-br from-gray-900 to-emerald-900 py-14 sm:py-20 px-4">
            <div className="max-w-4xl mx-auto">
              <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
                <span>/</span>
                <span className="text-gray-300 truncate max-w-[200px]">{post.title}</span>
              </nav>
              {post.category && (
                <span className="inline-block bg-emerald-500/90 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {post.category.title}
                </span>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                {post.title}
              </h1>
            </div>
          </div>
        )}

        {/* Author & Date bar */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            {authorImageUrl && (
              <Image
                src={authorImageUrl}
                alt={post.author?.name || 'Author'}
                width={44}
                height={44}
                className="rounded-full object-cover ring-2 ring-emerald-100"
              />
            )}
            <div>
              {post.author?.name && (
                <p className="text-sm font-semibold text-gray-800">{post.author.name}</p>
              )}
              {formattedDate && (
                <time className="text-xs text-gray-500">{formattedDate}</time>
              )}
            </div>
          </div>
        </div>

        {/* Content layout with ToC */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
            {/* Main content */}
            <div className="flex-1 min-w-0 max-w-3xl">
              {/* Mobile ToC */}
              <TableOfContents headings={headings} />

              {/* Portable Text content */}
              <div className="prose-custom">
                <PortableText value={post.content || []} components={PortableTextComponents} />
              </div>
            </div>

            {/* Desktop sidebar ToC */}
            {headings.length > 0 && (
              <aside className="hidden lg:block w-72 shrink-0">
                <TableOfContents headings={headings} />
              </aside>
            )}
          </div>
        </div>

        {/* Related articles */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <RelatedArticles posts={relatedPosts} />
        </div>
      </article>
    </>
  )
}
