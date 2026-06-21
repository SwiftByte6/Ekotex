import Products from '@/components/Products'
import React from 'react'
import Script from 'next/script'

export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'Electronic Water Descaler Products | Salt-Free Hard Water Solutions | Ekotex',
  description: 'Shop Ekotex electronic water descaler products. Chemical-free, maintenance-free hard water treatment for residential, commercial, industrial & agricultural use. 10-year warranty.',
  keywords: [
    'pipeline descaling system price',
    'anti scaling device for pipelines',
    'salt free water softener India',
    'pipeline scale removal system',
    'hard water treatment device',
    'buy electronic water descaler',
    'water descaler price India',
    'industrial pipeline scaling solution',
    'apartment water treatment solution',
    'Ekotex product',
    '10 year warranty water descaler',
  ],
  openGraph: {
    title: 'Electronic Water Descaler Products | Ekotex Electrificient',
    description: 'Shop Ekotex electronic water descaler products. Chemical-free, maintenance-free hard water treatment with 10-year warranty.',
    url: 'https://www.ekotexelectrificient.com/our-product',
    type: 'website',
    siteName: 'Ekotex Electrificient',
    images: [
      {
        url: '/Product1.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex and electronic water descaler products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electronic Water Descaler Products | Ekotex',
    description: 'Shop Ekotex electronic water descaler products. Chemical-free hard water treatment with 10-year warranty.',
    images: ['/Product1.png'],
    creator: '@ekotex',
  },
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/our-product',
  },
};

const page = () => {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "ProductCollection",
    "name": "Ekotex Electronic Water Descaler Products",
    "description": "Complete range of electronic water descalers for residential, commercial, industrial, and agricultural applications",
    "brand": {
      "@type": "Brand",
      "name": "Ekotex Electrificient"
    },
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Ekotex Electrificient"
      }
    }
  };

  return (
    <div>
      <Script id="product-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(productSchema)}
      </Script>
      <div></div>
      <div className='mb-25'><Products /></div>
    </div>
  )
}

export default page
