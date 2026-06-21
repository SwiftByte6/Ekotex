export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
}

export interface Author {
  _id: string
  name: string
  slug: { current: string }
  image?: SanityImage
  bio?: string
}

export interface Category {
  _id: string
  title: string
  slug: { current: string }
  description?: string
}

export interface Post {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  featuredImage?: SanityImage
  author?: Author
  category?: Category
  content?: any[]
  seoTitle?: string
  seoDescription?: string
  seoKeywords?: string[]
  publishedAt?: string
  _createdAt: string
  _updatedAt: string
}
