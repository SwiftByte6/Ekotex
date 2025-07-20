import Contanct from '@/components/Contanct';
import React from 'react';

export const metadata = {
  title: 'Contact Us | Ekotex Electrificient | Electronic Water Descaler',
  description: 'Contact Ekotex Electrificient for questions about electronic water descaler, hard water treatment, installation, and support. Get in touch with our experts.',
  keywords: [
    'contact us',
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
    'non-chemical water conditioner',
  ],
  openGraph: {
    title: 'Contact Us | Ekotex Electrificient | Electronic Water Descaler',
    description: 'Contact Ekotex Electrificient for questions about electronic water descaler, hard water treatment, installation, and support. Get in touch with our experts.',
    url: 'https://www.ekotexelectrificient.com/contact-us',
    type: 'website',
    images: [
      {
        url: '/Logo.png',
        width: 1200,
        height: 630,
        alt: 'Contact Ekotex Electrificient support team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Ekotex Electrificient | Electronic Water Descaler',
    description: 'Contact Ekotex Electrificient for questions about electronic water descaler, hard water treatment, installation, and support. Get in touch with our experts.',
    images: ['/Logo.png'],
    creator: '@ekotex',
  },
};

export default function ContactUsPage() {
  return (
    <main>
      <h1 className="sr-only">Contact Ekotex Electrificient - Electronic Water Descaler Experts</h1>
      <Contanct />
    </main>
  );
} 