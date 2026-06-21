import imageUrlBuilder from '@sanity/image-url'
import config from '../config/client-config'

const builder = imageUrlBuilder({
  projectId: config.projectId,
  dataset: config.dataset,
})

export function urlFor(source: any) {
  return builder.image(source)
}
