import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'
import type { PortableTextMarkComponentProps } from '@portabletext/react'

// Helper to generate heading ID for ToC linking
function toPlainText(blocks: any) {
  if (!blocks) return ''
  return blocks
    .map((block: any) => {
      if (block._type !== 'block' || !block.children) return ''
      return block.children.map((child: any) => child.text).join('')
    })
    .join('\n')
}

function generateId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const PortableTextComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null
      const imageUrl = urlFor(value).width(1200).quality(85).url()
      return (
        <figure className="my-8">
          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <Image
              src={imageUrl}
              alt={value.alt || 'Blog image'}
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
          {value.caption && (
            <figcaption className="text-center text-sm text-gray-500 mt-3 italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
  block: {
    h2: ({ children, value }: any) => {
      const text = value.children?.map((c: any) => c.text).join('') || ''
      const id = generateId(text)
      return (
        <h2
          id={id}
          className="text-2xl sm:text-3xl font-bold text-gray-900 mt-10 mb-4 scroll-mt-24"
        >
          {children}
        </h2>
      )
    },
    h3: ({ children, value }: any) => {
      const text = value.children?.map((c: any) => c.text).join('') || ''
      const id = generateId(text)
      return (
        <h3
          id={id}
          className="text-xl sm:text-2xl font-semibold text-gray-800 mt-8 mb-3 scroll-mt-24"
        >
          {children}
        </h3>
      )
    },
    h4: ({ children, value }: any) => {
      const text = value.children?.map((c: any) => c.text).join('') || ''
      const id = generateId(text)
      return (
        <h4
          id={id}
          className="text-lg font-semibold text-gray-800 mt-6 mb-2 scroll-mt-24"
        >
          {children}
        </h4>
      )
    },
    normal: ({ children }: any) => (
      <p className="text-gray-600 leading-relaxed mb-5 text-base sm:text-[17px]">
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-emerald-500 bg-emerald-50/50 pl-5 pr-4 py-4 my-6 rounded-r-lg italic text-gray-700">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-bold text-gray-900">{children}</strong>,
    em: ({ children }: any) => <em className="italic">{children}</em>,
    underline: ({ children }: any) => <span className="underline decoration-emerald-400 underline-offset-2">{children}</span>,
    code: ({ children }: any) => (
      <code className="bg-gray-100 text-emerald-700 px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    link: ({ value, children }: any) => {
      const href = value?.href || ''
      const isExternal = href.startsWith('http')
      return (
        <a
          href={href}
          target={value?.blank || isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-emerald-600 hover:text-emerald-800 underline decoration-emerald-300 underline-offset-2 transition-colors duration-200"
        >
          {children}
        </a>
      )
    },
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-outside pl-6 my-4 space-y-2 text-gray-600">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-outside pl-6 my-4 space-y-2 text-gray-600">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }: any) => <li className="leading-relaxed">{children}</li>,
  },
}

export default PortableTextComponents

// Extract headings from content for Table of Contents
export function extractHeadings(content: any) {
  if (!content) return []
  return content
    .filter(
      (block: any) =>
        block._type === 'block' &&
        ['h2', 'h3', 'h4'].includes(block.style)
    )
    .map((block: any) => {
      const text = block.children?.map((c: any) => c.text).join('') || ''
      return {
        text,
        level: block.style,
        id: generateId(text),
      }
    })
}
