import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Headear from "@/components/Headear";
import Footer from "@/components/Footer";
import Whatsapp from "@/components/Whatsapp";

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
  "electronic scale control for factories"
].join(", ");

export const metadata = {
  title: metaTitle,
  description: metaDescription,
  keywords: metaKeywords,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        {/* Removed manual viewport meta tag here */}
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Headear />
        <Whatsapp />
        <main className="relative mt-16 ">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
