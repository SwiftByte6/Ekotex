import Faq from '@/components/Faq';
import React from 'react';
import Script from 'next/script';
import { faqData } from '@/data/FaqData';

export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'FAQ - Electronic Water Descaler Questions Answered | Ekotex Electrificient',
  description: 'Get answers to frequently asked questions about Ekotex electronic water descaler, installation, maintenance, hard water treatment, and benefits. Expert solutions explained.',
  keywords: [
    'water descaler FAQ',
    'electronic descaler questions',
    'hard water treatment FAQ',
    'limescale prevention questions',
    'water softener alternative FAQ',
    'Ekotex installation guide',
    'descaler maintenance',
    'hard water solutions',
  ],
  openGraph: {
    title: 'FAQ - Electronic Water Descaler Questions | Ekotex',
    description: 'Get answers to frequently asked questions about Ekotex electronic water descaler and hard water treatment solutions.',
    url: 'https://www.ekotexelectrificient.com/faq',
    type: 'website',
    siteName: 'Ekotex Electrificient',
    images: [
      {
        url: '/Hero.png',
        width: 1200,
        height: 630,
        alt: 'FAQ about Ekotex electronic water descaler',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ - Electronic Water Descaler Questions | Ekotex',
    description: 'Get answers to frequently asked questions about Ekotex electronic water descaler.',
    images: ['/Hero.png'],
    creator: '@ekotex',
  },
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/faq',
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <main>
      <Script id="faq-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(faqSchema)}
      </Script>
      <h1 className="sr-only">Frequently Asked Questions - Ekotex Electronic Water Descaler</h1>
      <Faq />
    </main>
  );
} 