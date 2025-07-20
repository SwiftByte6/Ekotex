import Faq from '@/components/Faq';
import React from 'react';

export const metadata = {
  title: 'FAQ | Electronic Water Descaler | Hard Water Treatment | Ekotex',
  description: 'Frequently asked questions about Ekotex electronic water descaler, hard water treatment, eco-friendly limescale remover, and installation.',
  keywords: [
    'FAQ',
    'frequently asked questions',
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
    'non-chemical water conditioner',
  ],
  openGraph: {
    title: 'FAQ | Electronic Water Descaler | Hard Water Treatment | Ekotex',
    description: 'Frequently asked questions about Ekotex electronic water descaler, hard water treatment, eco-friendly limescale remover, and installation.',
    url: 'https://www.ekotexelectrificient.com/faq',
    type: 'article',
    images: [
      {
        url: '/Product1.png',
        width: 1200,
        height: 630,
        alt: 'FAQ about electronic water descaler and hard water treatment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ | Electronic Water Descaler | Hard Water Treatment | Ekotex',
    description: 'Frequently asked questions about Ekotex electronic water descaler, hard water treatment, eco-friendly limescale remover, and installation.',
    images: ['/Product1.png'],
    creator: '@ekotex',
  },
};

export default function FAQPage() {
  return (
    <main>
      <h1 className="sr-only">Frequently Asked Questions - Ekotex Electronic Water Descaler</h1>
      <Faq />
    </main>
  );
} 