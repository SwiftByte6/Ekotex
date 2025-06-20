'use client';

import Head from 'next/head';
import { Toaster } from 'react-hot-toast';
import Application from "@/components/Application";
import Contanct from "@/components/Contanct";
import Hero from "@/components/Hero";
import Review from "@/components/Review";
import Why from '@/components/Why';

import Faq from '@/components/Faq';
import AffiliationSection from '@/components/AffiliationSection';
import EkotexLanding from '@/components/EkotexLanding';



export default function Home() {
  return (
    <>
      <Head>
        <title>Eco Water Softener - Clean Living</title>
        <meta name="description" content="Eco-friendly water treatment solution for home, industry, and agriculture." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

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
        <Faq/>
        <AffiliationSection/>
      <Review />
      <Contanct />
    </div>
    </>
  );
}
