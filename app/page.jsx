import { Toaster } from 'react-hot-toast';
import Hero from "@/components/Hero";
import dynamic from 'next/dynamic';
import Script from 'next/script';
import VideoTestimonials from '@/components/VideoTestimonials';

// Lazy load components that are below the fold
const Application = dynamic(() => import("@/components/Application"), {
  loading: () => <div className="min-h-screen animate-pulse bg-gray-100" />
});
const Contanct = dynamic(() => import("@/components/Contanct"));
const Review = dynamic(() => import("@/components/Review"));
const Why = dynamic(() => import('@/components/Why'));
const Faq = dynamic(() => import('@/components/Faq'));
const AffiliationSection = dynamic(() => import('@/components/AffiliationSection'));
const How = dynamic(() => import('@/components/How'));


export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'India\'s #1 Electronic Water Descaler | Salt-Free Hard Water Treatment | Ekotex',
  description: 'Ekotex Electrificient - India\'s leading electronic water descaler. Eco-friendly, chemical-free, maintenance-free hard water solution for homes, businesses & industries. 10-year warranty. Made in India.',
  keywords: [
    'electronic water descaler India',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'salt-free water softener',
    'non-chemical water conditioner',
    'water softener alternative',
    'limescale prevention',
    'water scale remover',
    'Ekotex Electrificient',
    'made in India water descaler',
    'best water descaler India',
    '10 year warranty descaler',
  ],
  openGraph: {
    title: 'India\'s #1 Electronic Water Descaler | Ekotex Electrificient',
    description: 'Eco-friendly, chemical-free, maintenance-free hard water solution. 10-year warranty. Transform your water quality today.',
    url: 'https://www.ekotexelectrificient.com/',
    type: 'website',
    siteName: 'Ekotex Electrificient',
    locale: 'en_IN',
    images: [
      {
        url: '/Hero.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex electronic water descaler - India\'s best hard water solution',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'India\'s #1 Electronic Water Descaler | Ekotex',
    description: 'Eco-friendly, chemical-free hard water solution. 10-year warranty.',
    images: ['/Hero.png'],
    creator: '@ekotex',
  },
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};


export default function Home() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Ekotex Electrificient",
    "url": "https://www.ekotexelectrificient.com",
    "description": "India's leading electronic water descaler manufacturer",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.ekotexelectrificient.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Ekotex Electronic Water Descaler",
    "description": "Eco-friendly, salt-free, maintenance-free electronic water descaler for hard water treatment",
    "brand": {
      "@type": "Brand",
      "name": "Ekotex Electrificient"
    },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "priceCurrency": "INR",
      "seller": {
        "@type": "Organization",
        "name": "Ekotex Electrificient"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "150"
    }
  };

  return (
    <>
      <Script id="website-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(websiteSchema)}
      </Script>
      <Script id="product-schema-home" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(productSchema)}
      </Script>
      
      <Toaster
        position="top-right"
        toastOptions={{
          success: {
            style: {
              background: '#10B981',
              color: '#FFFFFF',
              fontWeight: '600',
              borderRadius: '8px',
            },
          },
        }}
      />

 
    <div className="overflow-hidden">
      <Hero/>
      <Application />
      <Why/>
      <How/>
        <VideoTestimonials/>
        <Faq/>
        <AffiliationSection/>
      {/* <Review /> */}
    
      <Contanct />
    </div>
    </>
  );
}
