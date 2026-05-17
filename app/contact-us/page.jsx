import Contanct from '@/components/Contanct';
import React from 'react';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'Contact Us - Get Expert Water Descaler Support | Ekotex Electrificient',
  description: 'Contact Ekotex Electrificient for water descaler inquiries, installation support, and hard water treatment solutions. Call +91 81285 89335 or visit our Bangalore office.',
  keywords: [
    'contact Ekotex',
    'water descaler support',
    'electronic descaler installation',
    'hard water treatment help',
    'Ekotex customer service',
    'water descaler inquiry',
    'Bangalore office',
  ],
  openGraph: {
    title: 'Contact Us - Ekotex Electrificient Support',
    description: 'Contact Ekotex for water descaler inquiries and support. Expert assistance for hard water solutions.',
    url: 'https://www.ekotexelectrificient.com/contact-us',
    type: 'website',
    siteName: 'Ekotex Electrificient',
    images: [
      {
        url: '/Hero.png',
        width: 1200,
        height: 630,
        alt: 'Contact Ekotex Electrificient support team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us - Ekotex Electrificient Support',
    description: 'Contact Ekotex for water descaler inquiries and support.',
    images: ['/Hero.png'],
    creator: '@ekotex',
  },
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/contact-us',
  },
};

export default function ContactUsPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Ekotex Electrificient",
      "url": "https://www.ekotexelectrificient.com",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-8128589335",
        "contactType": "Customer Service",
        "email": "ekotexelectrificient@gmail.com",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi"]
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "No. 144, Purvi Plaza, S-30, CottonPet Main Road",
        "addressLocality": "Bangalore",
        "postalCode": "560053",
        "addressCountry": "IN"
      }
    }
  };

  return (
    <main>
      <Script id="contact-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(contactSchema)}
      </Script>
      <h1 className="sr-only">Contact Ekotex Electrificient - Electronic Water Descaler Experts</h1>
      <Contanct />
    </main>
  );
} 