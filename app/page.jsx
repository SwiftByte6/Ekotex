import { Toaster } from 'react-hot-toast';
import Application from "@/components/Application";
import Contanct from "@/components/Contanct";
import Hero from "@/components/Hero";
import Review from "@/components/Review";
import Why from '@/components/Why';
import Faq from '@/components/Faq';
import AffiliationSection from '@/components/AffiliationSection';
import How from '@/components/How';


export const metadata = {
  title: 'Electronic Water Descaler for Hard Water | Ekotex Electrificient',
  description: 'Ekotex Electrificient offers the best electronic water descaler for hard water treatment. Eco-friendly, no-plumbing, non-chemical water conditioner for homes and businesses.',
  keywords: [
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
    'non-chemical water conditioner',
    'water softener alternative',
    'limescale prevention',
    'water scale remover',
    'Ekotex Electrificient',
  ],
  openGraph: {
    title: 'Electronic Water Descaler for Hard Water | Ekotex Electrificient',
    description: 'Ekotex Electrificient offers the best electronic water descaler for hard water treatment. Eco-friendly, no-plumbing, non-chemical water conditioner for homes and businesses.',
    url: 'https://www.ekotexelectrificient.com/',
    type: 'website',
    images: [
      {
        url: '/Hero.png',
        width: 1200,
        height: 630,
        alt: 'Electronic water descaler installed on kitchen pipe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electronic Water Descaler for Hard Water | Ekotex Electrificient',
    description: 'Ekotex Electrificient offers the best electronic water descaler for hard water treatment. Eco-friendly, no-plumbing, non-chemical water conditioner for homes and businesses.',
    images: ['/Hero.png'],
    creator: '@ekotex',
  },
};


export default function Home() {
  return (
    <>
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
        <Faq/>
        <AffiliationSection/>
      <Review />
      <Contanct />
    </div>
    </>
  );
}
