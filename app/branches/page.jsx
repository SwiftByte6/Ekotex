import React from 'react';
import Script from 'next/script';
import BranchesClient from './BranchesClient';
import { branchesData, headOfficeData, branchFaqs } from '@/data/branchData';

export const metadata = {
  metadataBase: new URL('https://www.ekotexelectrificient.com'),
  title: 'Ekotex Branches & Dealers in India | Nashik, Bengaluru, Mumbai, Delhi, Gujarat',
  description:
    'Find Ekotex branches & dealers across India: Nashik HQ, Bengaluru, Gandhinagar (Asha Trading), Vapi, Umbergaon, Boisar Mumbai & Delhi. Call +91 81285 89335.',
  keywords: [
    'Ekotex branches India',
    'Ekotex Electrificient dealers',
    'electronic water descaler dealer India',
    'hard water solution near me',
    'salt-free water softener dealer India',
    'hard water solution Nashik',
    'electronic water descaler Nashik',
    'hard water solution Bengaluru',
    'electronic water descaler Bangalore',
    'hard water solution Gandhinagar',
    'hard water solution North Gujarat',
    'ASHA TRADING Gandhinagar Ekotex',
    'hard water solution Ahmedabad Gandhinagar',
    'hard water solution Gujarat',
    'water descaler Vapi',
    'water descaler Umbergaon GIDC',
    'hard water solution Mumbai',
    'water descaler Boisar Palghar',
    'hard water solution Delhi',
    'electronic water descaler New Delhi',
  ],
  openGraph: {
    title: 'Ekotex Electrificient Branches & Authorized Dealers Across India',
    description:
      'Locate Ekotex water descaler branches in Nashik, Bengaluru, Gandhinagar (ASHA TRADING), Vapi, Umbergaon, Boisar (Mumbai), and New Delhi.',
    url: 'https://www.ekotexelectrificient.com/branches',
    type: 'website',
    siteName: 'Ekotex Electrificient',
    locale: 'en_IN',
    images: [
      {
        url: '/BengaluruOffice.jpg',
        width: 1200,
        height: 630,
        alt: 'Ekotex Electrificient branches and authorized water descaler dealers across India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ekotex Branches & Dealers Across India | Salt-Free Hard Water Solutions',
    description:
      'Visit Ekotex branches in Nashik, Bengaluru, Gandhinagar, Vapi, Umbergaon, Boisar (Mumbai), and Delhi for salt-free water descaling.',
    images: ['/BengaluruOffice.jpg'],
    creator: '@ekotex',
  },
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/branches',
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

export default function BranchesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.ekotexelectrificient.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Branches',
        item: 'https://www.ekotexelectrificient.com/branches',
      },
    ],
  };

  const headOfficeSchema = {
    '@type': 'LocalBusiness',
    '@id': 'https://www.ekotexelectrificient.com/branches#head-office-nashik',
    name: headOfficeData.name,
    url: 'https://www.ekotexelectrificient.com/branches',
    image: 'https://www.ekotexelectrificient.com/Hero.png',
    telephone: headOfficeData.telephoneHref,
    email: headOfficeData.email,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: headOfficeData.streetAddress,
      addressLocality: headOfficeData.city,
      addressRegion: headOfficeData.state,
      postalCode: headOfficeData.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: headOfficeData.geo.latitude,
      longitude: headOfficeData.geo.longitude,
    },
    areaServed: headOfficeData.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  };

  const activeBranchSchemas = branchesData
    .filter((branch) => !branch.comingSoon && branch.address)
    .map((branch) => {
      const schema = {
        '@type': 'LocalBusiness',
        '@id': `https://www.ekotexelectrificient.com/branches#branch-${branch.id}`,
        name: `Ekotex Electrificient - ${branch.city}${branch.company ? ` (${branch.company})` : ''}`,
        url: 'https://www.ekotexelectrificient.com/branches',
        parentOrganization: {
          '@type': 'Organization',
          name: 'Ekotex Electrificient',
          url: 'https://www.ekotexelectrificient.com',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: branch.address,
          addressLocality: branch.city,
          addressRegion: branch.state || undefined,
          postalCode: branch.postalCode || undefined,
          addressCountry: 'IN',
        },
        areaServed: (branch.serviceAreas || [branch.city]).map((area) => ({
          '@type': 'Place',
          name: area,
        })),
      };

      if (branch.image) {
        schema.image = `https://www.ekotexelectrificient.com${branch.image}`;
      }
      if (branch.phone) {
        schema.telephone = branch.phone;
      }
      if (branch.email) {
        schema.email = branch.email;
      }
      if (branch.mapLink) {
        schema.hasMap = branch.mapLink;
      }
      if (branch.managerName) {
        schema.employee = {
          '@type': 'Person',
          name: branch.managerName,
          jobTitle: branch.managerTitle || 'Branch Head',
        };
      }
      return schema;
    });

  const branchesGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [headOfficeSchema, ...activeBranchSchemas],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: branchFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Script id="branches-breadcrumb-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(breadcrumbSchema)}
      </Script>
      <Script id="branches-localbusiness-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(branchesGraphSchema)}
      </Script>
      <Script id="branches-faq-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(faqSchema)}
      </Script>

      <BranchesClient />
    </>
  );
}
