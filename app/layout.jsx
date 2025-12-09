import { Inter } from 'next/font/google';
import "./globals.css";
import Headear from "@/components/Headear";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import Script from 'next/script';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const metaTitle = "Welcome To Ekotex";
const metaDescription =
  "Discover Ekotex Electro Descaling – a cutting-edge, chemical-free water treatment system that prevents limescale buildup, preserves minerals, and protects plumbing with zero maintenance and eco-friendly technology.";
const metaKeywords = [
  "electronic water descaler",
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
  "water softener alternative without chemicals",
  "electronic descaler vs water softener",
  "safe water treatment for drinking water",
  "eco-friendly solution to hard water",
  "descaler for commercial plumbing systems",
  "industrial electronic water descaling system",
  "maintenance-free limescale remover",
  "best electronic water conditioner for home",
  "protect pipes from limescale build-up",
  "sustainable water treatment solutions",
  "green water conditioning technology",
  "environmentally safe water descaler",
  "reduce water softener chemicals",
  "eco water filtration for hard water",
  "commercial water descaling system",
  "HVAC limescale prevention",
  "industrial water pipeline scale remover",
  "food-grade water treatment system",
  "electronic scale control for factories",
  "white depoist formation",
  "hairfall remedies",
  "skin damage",
  "crops yellow damage",
  "pipe repair",
  "indias no 1 water descaling system",
  "complete home solution",
  "no maintainence",
  "10 year warranty",
  "water softner",
  "hardwater to softwater",
  "bathroom issue plumbing",
  "scaling in appliance",
  "D2O water",
  "kettle white scale removal",
  "Blog",
  "delhi water issue",
  "mumbai water issue",
  "banglore water problems",
  "eco green india",
  "made in india",
  "environment friendly",
  "no carbon footprint",
  "best water in india",
  "sydon",
  "bisleri",
  "mineral water",
  "hair damage",
  "softwater",
  "industry maintaience",
  "green initative",
  "bharat",
  "saaf pani",
  "acha pani",
  "water",
  "global warming",
  "blogspot",
  "clean and green india",
  "startupindia",
  "amol khairnar",
  "pravin khairnar",
  "entreprenerurs",
  "nashik",
  "nashik ambad",
  "mumbra installation",
  "tree",
  "clean water",
  "kisan help",
  "solar tracker",
  "reverse osmosis",
  "ro",
  "purifier water",
  "eko green",
  "amazon",
  "facebook",
  "instagram",
  "mumbai thane",
  "clean skin",
  "glowing skin",
  "no hairfall",
  "home remedy to control hairfall and skin issue ",
  "gharelu tarika",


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
        <meta name="p:domain_verify" content="9345b41001850169c7b07cebf1eb0d82"/>
        <link rel="canonical" href="https://www.ekotexelectrificient.com" />
        
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="beforeInteractive"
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
              "telephone": "+91-9011189549",
              "contactType": "Customer Service",
              "areaServed": "IN",
              "availableLanguage": ["English", "Hindi"]
            },
            "sameAs": [
              "https://www.facebook.com/ekotexelectrificient",
              "https://www.instagram.com/ekotexelectrificient"
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "No. 144, Purvi Plaza, S-30, CottonPet Main Road",
              "addressLocality": "Bangalore",
              "postalCode": "560053",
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
            "telephone": "+91-9011189549",
            "priceRange": "₹₹",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "No. 144, Purvi Plaza, S-30, CottonPet Main Road",
              "addressLocality": "Bangalore",
              "postalCode": "560053",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 12.9716,
              "longitude": 77.5946
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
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
        
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1EH91N27B1"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-1EH91N27B1');
          `}
        </Script>
        <Headear />
        <main className="relative mt-16 ">{children}</main>
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  );
}
