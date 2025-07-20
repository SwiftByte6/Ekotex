import How from '@/components/How';
import React from 'react';

export const metadata = {
  title: 'How Electronic Water Descaler Works | Ekotex Electrificient',
  description: 'Learn how Ekotex electronic water descaler works to treat hard water. See the eco-friendly, no-plumbing, non-chemical water conditioner in action.',
  keywords: [
    'how it works',
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
    'non-chemical water conditioner',
  ],
  openGraph: {
    title: 'How Electronic Water Descaler Works | Ekotex Electrificient',
    description: 'Learn how Ekotex electronic water descaler works to treat hard water. See the eco-friendly, no-plumbing, non-chemical water conditioner in action.',
    url: 'https://www.ekotexelectrificient.com/how-it-works',
    type: 'article',
    images: [
      {
        url: '/Hero.png',
        width: 1200,
        height: 630,
        alt: 'How electronic water descaler works on kitchen pipe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Electronic Water Descaler Works | Ekotex Electrificient',
    description: 'Learn how Ekotex electronic water descaler works to treat hard water. See the eco-friendly, no-plumbing, non-chemical water conditioner in action.',
    images: ['/Hero.png'],
    creator: '@ekotex',
  },
};

export default function HowItWorksPage() {
  return (
    <main>
      <h1 className="sr-only">How Ekotex Electronic Water Descaler Works</h1>
      <How />
    </main>
  );
} 