import { groq } from 'next-sanity'

// All published posts for the listing page
export const allPostsQuery = groq`
  *[_type == "post" && defined(publishedAt)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    publishedAt,
    "author": author->{name, slug, image},
    "category": category->{title, slug}
  }
`

// Single post by slug with full content
export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    content,
    publishedAt,
    seoTitle,
    seoDescription,
    seoKeywords,
    "author": author->{name, slug, image, bio},
    "category": category->{title, slug}
  }
`

// Related posts (same category, excluding current post)
export const relatedPostsQuery = groq`
  *[_type == "post" && defined(publishedAt) && category._ref == $categoryId && _id != $postId] | order(publishedAt desc) [0...3] {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    publishedAt,
    "author": author->{name, slug, image},
    "category": category->{title, slug}
  }
`

// Posts filtered by category slug
export const postsByCategoryQuery = groq`
  *[_type == "post" && defined(publishedAt) && category->slug.current == $categorySlug] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    publishedAt,
    "author": author->{name, slug, image},
    "category": category->{title, slug}
  }
`

// All categories
export const allCategoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description
  }
`

// Search posts by text
export const searchPostsQuery = groq`
  *[_type == "post" && defined(publishedAt) && (
    title match $searchQuery + "*" ||
    excerpt match $searchQuery + "*" ||
    pt::text(content) match $searchQuery + "*"
  )] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    featuredImage,
    publishedAt,
    "author": author->{name, slug, image},
    "category": category->{title, slug}
  }
`

// All post slugs for generateStaticParams
export const allPostSlugsQuery = groq`
  *[_type == "post" && defined(publishedAt)].slug.current
`

// Posts for sitemap
export const postSitemapQuery = groq`
  *[_type == "post" && defined(publishedAt)] | order(publishedAt desc) {
    "slug": slug.current,
    publishedAt,
    _updatedAt
  }
`
