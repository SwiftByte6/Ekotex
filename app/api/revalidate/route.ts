import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

// Sanity webhook secret for verification
const SANITY_WEBHOOK_SECRET = process.env.SANITY_WEBHOOK_SECRET

export async function POST(request) {
  try {
    // Verify webhook secret
    const secret = request.headers.get('sanity-webhook-secret') || 
                   request.nextUrl.searchParams.get('secret')
    
    if (SANITY_WEBHOOK_SECRET && secret !== SANITY_WEBHOOK_SECRET) {
      return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
    }

    const body = await request.json()

    // Revalidate blog pages
    revalidatePath('/blog')
    
    // Revalidate specific blog post if slug is available
    if (body?.slug?.current) {
      revalidatePath(`/blog/${body.slug.current}`)
    }

    // Revalidate sitemap
    revalidatePath('/sitemap.xml')

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      body,
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json(
      { message: 'Error revalidating', error: error.message },
      { status: 500 }
    )
  }
}

// GET endpoint for manual revalidation testing
export async function GET(request) {
  const secret = request.nextUrl.searchParams.get('secret')
  
  if (SANITY_WEBHOOK_SECRET && secret !== SANITY_WEBHOOK_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
  }

  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')

  return NextResponse.json({ revalidated: true, now: Date.now() })
}
