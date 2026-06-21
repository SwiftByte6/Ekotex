import { NextResponse } from 'next/server'
import { client } from '@/sanity/lib/client'
import { searchPostsQuery } from '@/sanity/lib/queries'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query || query.trim().length === 0) {
    return NextResponse.json({ posts: [] })
  }

  try {
    const posts = await client.fetch(searchPostsQuery, {
      searchQuery: query.trim(),
    })

    return NextResponse.json({ posts: posts || [] })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { posts: [], error: 'Search failed' },
      { status: 500 }
    )
  }
}
