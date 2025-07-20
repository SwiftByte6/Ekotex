import Products from '@/components/Products'
import React from 'react'

export const metadata = {
  title: 'Electronic Water Descaler Product | Hard Water Solution | Ekotex',
  description: 'Discover our electronic water descaler product for hard water treatment. Eco-friendly, no-plumbing, non-chemical water conditioner for homes and businesses.',
  keywords: [
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
    'non-chemical water conditioner',
    'water softener alternative',
    'limescale prevention',
    'Ekotex product',
  ],
  openGraph: {
    title: 'Electronic Water Descaler Product | Hard Water Solution | Ekotex',
    description: 'Discover our electronic water descaler product for hard water treatment. Eco-friendly, no-plumbing, non-chemical water conditioner for homes and businesses.',
    url: 'https://www.ekotexelectrificient.com',
    type: 'website',
    images: [
      {
        url: '/Product1.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex electronic water descaler product',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electronic Water Descaler Product | Hard Water Solution | Ekotex',
    description: 'Discover our electronic water descaler product for hard water treatment. Eco-friendly, no-plumbing, non-chemical water conditioner for homes and businesses.',
    images: ['/Product1.png'],
    creator: '@ekotex',
  },
};

const page = () => {
  return (
    <div>
        <div></div>
      <div className='mb-25'><Products/></div>
    </div>
  )
}

export default page
