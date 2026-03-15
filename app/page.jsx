import { Toaster } from 'react-hot-toast';
import Hero from "@/components/Hero";
import dynamic from 'next/dynamic';
import Script from 'next/script';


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
const CaseStudies = dynamic(() => import('@/components/CaseStudies'));
const VideoTestimonials = dynamic(() => import('@/components/VideoTestimonials'));


export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'India\'s #1 Electronic Water Descaler | Salt-Free Hard Water Solution | Ekotex',
  description: 'Ekotex Electrificient - Leading salt-free hard water solution for housing societies, apartments, and industries in India. Advanced pipeline descaling system and borewell water scaling solution. 10-year warranty.',
  keywords: [
    'hard water solution for housing societies',
    'borewell water scaling solution India',
    'pipeline descaling system for apartments',
    'salt free water softener for buildings',
    'hard water treatment for apartments India',
    'anti scaling system for pipelines',
    'pipeline protection system for buildings',
    'apartment plumbing scaling solution',
    'commercial hard water solution',
    'industrial anti scaling system',
    'electronic water descaler India',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'limescale prevention India',
    'Ekotex Electrificient',
    'made in India water descaler',
  ],
  openGraph: {
    title: 'India\'s #1 Electronic Water Descaler | Salt-Free Hard Water Solution | Ekotex',
    description: 'Leading salt-free hard water solution for housing societies and industries. Advanced pipeline descaling and borewell water scaling solutions with 10-year warranty.',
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
    description: 'Eco-friendly, chemical-free hard water solution. Salt-free pipeline descaling for societies.',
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
  "image": "https://www.ekotexelectrificient.com/Hero.png",
  "description": "Eco-friendly, salt-free, maintenance-free electronic water descaler for hard water treatment in homes, housing societies, and industries.",
  "brand": {
    "@type": "Brand",
    "name": "Ekotex"
  },
  "model": "Ekotex 2.0",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "INR",
    "lowPrice": "15000",
    "highPrice": "150000",
    "offerCount": "10",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Ekotex Electrificient"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "184",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": "Rajesh Mehta",
      "datePublished": "2024-01-15",
      "reviewBody": "Excellent product! Our housing society had severe scaling issues in the main inlet pipe. Ekotex solved it completely without any salt maintenance.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    },
    {
      "@type": "Review",
      "author": "Arun Kumar",
      "datePublished": "2024-02-10",
      "reviewBody": "Been using it for my farmhouse borewell water. The scaling in the drip irrigation system has reduced significantly.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      }
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is hard water and why is it a problem?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Hard water contains high levels of calcium and magnesium. Over time, it causes limescale buildup in pipes, appliances, and fixtures — reducing efficiency and leading to costly repairs."
      }
    },
    {
      "@type": "Question",
      "name": "How does EKOTEX solve the hard water problem?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EKOTEX uses eco-friendly, salt-free electromagnetic technology to prevent scale formation without altering water chemistry, protecting your plumbing and appliances."
      }
    },
    {
      "@type": "Question",
      "name": "Is EKOTEX different from a traditional water softener?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, EKOTEX is salt-free, maintenance-free, and energy-efficient. Unlike traditional softeners, it doesn't waste water or require salt refills."
      }
    }
  ]
};

export default function Home() {

  return (
    <>
      <Script id="website-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(websiteSchema)}
      </Script>
      <Script id="product-schema-home" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(productSchema)}
      </Script>
      <Script id="faq-schema-home" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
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
        <Hero />

        {/* Super SEO Internal Linking Section */}
        <section className="bg-sky-50 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Specialized Hard Water Solutions</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Tailored anti-scaling technology for various sectors. Protect your investment and reduce maintenance costs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { title: "Housing Societies", link: "/solutions/hard-water-solution-housing-societies", icon: "🏢" },
                { title: "Borewell Water", link: "/solutions/borewell-water-scaling-solution", icon: "🚰" },
                { title: "Apartment Pipelines", link: "/solutions/pipeline-descaling-system-apartments", icon: "🚿" },
                { title: "Salt-Free Systems", link: "/solutions/salt-free-water-softener-buildings", icon: "🌱" },
                { title: "Electronic Descalers", link: "/solutions/electronic-water-descaler", icon: "⚡" },
                { title: "Industrial Anti-Scale", link: "/solutions/industrial-anti-scaling-systems", icon: "🏭" },
              ].map((sol, i) => (
                <a key={i} href={sol.link} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all text-center group border border-transparent hover:border-blue-200">
                  <div className="text-3xl mb-3">{sol.icon}</div>
                  <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors uppercase text-xs tracking-wider">{sol.title}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>

        <Application />
        <Why />
        <How />
        <CaseStudies />
        <VideoTestimonials />
        <Faq />
        <AffiliationSection />
        {/* <Review /> */}

        <Contanct />
      </div>
    </>
  );
}
