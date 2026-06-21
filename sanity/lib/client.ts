import { createClient } from 'next-sanity'
import config from '../config/client-config'

export const client = createClient({
  ...config,
  useCdn: true,
})

// Client without CDN cache for fresh data (used in revalidation)
export const clientNoCache = createClient({
  ...config,
  useCdn: false,
})
