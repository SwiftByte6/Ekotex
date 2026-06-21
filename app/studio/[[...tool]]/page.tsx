/**
 * Sanity Studio embedded route
 * Accessible at /studio with Sanity's built-in authentication
 */
'use client'

import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
