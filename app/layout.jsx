import { Inter } from 'next/font/google';
import "./globals.css";
import ConditionalLayout from "@/components/ConditionalLayout";
import Script from 'next/script';
import WhatsAppButton from '@/components/WhatsAppButton';
import LeadFormPopup from '@/components/LeadFormPopup';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const metaTitle = "Ekotex Electrificient | India's #1 Hard Water Scaling Solution";
const metaDescription =
  "Ekotex offers eco-friendly, salt-free water treatment systems for housing societies, commercial buildings, and industries. Protect your pipelines and appliances with zero maintenance.";
const metaKeywords = [
  "hardwater solution",
  "hard water solution india",
  "hard water solution mumbai",
  "hard water solution nashik",
  "borewell water scaling solution",
  "pipeline descaling system",
  "salt-free water softener",
  "hard water problem in housing societies",
  "apartment pipeline descaling system",
  "industrial anti-scaling systems",
  "limescale prevention system",
  "eco-friendly water softener alternative",
  "salt-free water treatment",
  "no-maintenance water descaler",
  "hard water solution for home",
  "chemical-free water treatment",
  "electronic scale remover",
  "anti-scale water system",
  "best descaler for hard water",
  "how to prevent limescale without salt",
  "how to prevent scaling",
  "water softener alternative without chemicals",
  "electronic descaler vs water softener",
  "sustainable water treatment solutions",
  "commercial water descaling system",
  "HVAC limescale prevention",
  "industrial water pipeline scale remover",
  "best water in india",
  "made in india",
  "housing society maintenance savings",
  "geyser scaling solution",
  "borewell water treatment india"
].join(", ");


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta name="author" content="Ekotex Electrificient" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="google-site-verification" content="PHd8iYaDeNHrZW3gWFrPW1bfY9ADBcWwhaB8Bg0wbUI" />
        <meta name="p:domain_verify" content="9345b41001850169c7b07cebf1eb0d82" />
        <link rel="canonical" href="https://www.ekotexelectrificient.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />

        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N54VB542');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* JSON-LD Structured Data for Organization */}
        <Script id="schema-organization" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Ekotex Electrificient",
            "url": "https://www.ekotexelectrificient.com",
            "logo": "https://www.ekotexelectrificient.com/logo.png",
            "description": "India's No.1 electronic water descaler manufacturer offering eco-friendly, salt-free water treatment solutions for residential, commercial, industrial, and agricultural applications.",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-8128589335",
              "contactType": "Customer Service",
              "areaServed": "IN",
              "availableLanguage": ["English", "Hindi"]
            },
            "sameAs": [
              "https://www.facebook.com/ekotexelectrificient",
              "https://www.instagram.com/ekotexelectrificient",
              "https://www.linkedin.com/company/ekotex-electrificient/"
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Plot no. B19/18, Coca cola Compound, MIDC Ambad",
              "addressLocality": "Nashik",
              "addressRegion": "Maharashtra",
              "postalCode": "422010",
              "addressCountry": "IN"
            }
          })}
        </Script>

        {/* JSON-LD for Local Business */}
        <Script id="schema-local-business" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Ekotex Electrificient",
            "image": "https://www.ekotexelectrificient.com/Hero.png",
            "@id": "https://www.ekotexelectrificient.com",
            "url": "https://www.ekotexelectrificient.com",
            "telephone": "+91-8128589335",
            "priceRange": "₹₹",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Plot no. B19/18, Coca cola Compound, MIDC Ambad",
              "addressLocality": "Nashik",
              "addressRegion": "Maharashtra",
              "postalCode": "422010",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 19.956983,
              "longitude": 73.753767
            },
            "areaServed": {
              "@type": "Country",
              "name": "India"
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "18:00"
            }
          })}
        </Script>
      </head>
      <body className={`${inter.variable} antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N54VB542"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        {/* JSON-LD for Breadcrumbs */}
        <Script id="schema-breadcrumbs" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.ekotexelectrificient.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Products",
                "item": "https://www.ekotexelectrificient.com/our-product"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Solutions",
                "item": "https://www.ekotexelectrificient.com/application"
              }
            ]
          })}
        </Script>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1EH91N27B1"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-1EH91N27B1');
          `}
        </Script>
        <WhatsAppButton />
        <ConditionalLayout>{children}</ConditionalLayout>
        <LeadFormPopup />
      </body>
    </html>
  );
}
