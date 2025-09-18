import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Headear from "@/components/Headear";
import Footer from "@/components/Footer";
import Whatsapp from "@/components/Whatsapp";
import ChatbotWidget from "@/components/ChatbotWidget";
import { Inter, Sora } from 'next/font/google';
import SubscribePopup from "@/components/SubscribePop";
import Script from 'next/script';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        {/* Removed manual viewport meta tag here */}
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta name="google-site-verification" content="PHd8iYaDeNHrZW3gWFrPW1bfY9ADBcWwhaB8Bg0wbUI" />
        <meta name="p:domain_verify" content="9345b41001850169c7b07cebf1eb0d82"/>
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
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} ${inter.variable} antialiased`}>
        <Headear />
        {/* <Whatsapp /> */}
        <main className="relative mt-16 ">{children}</main>
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  );
}
