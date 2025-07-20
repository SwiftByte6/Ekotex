import React from 'react';

export const metadata = {
  title: 'Installation Guide | Electronic Water Descaler | Ekotex Electrificient',
  description: 'Step-by-step installation guide for Ekotex electronic water descaler. Easy, no-plumbing, non-chemical water conditioner setup for hard water treatment.',
  keywords: [
    'installation guide',
    'how to install',
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
    'non-chemical water conditioner',
  ],
  openGraph: {
    title: 'Installation Guide | Electronic Water Descaler | Ekotex Electrificient',
    description: 'Step-by-step installation guide for Ekotex electronic water descaler. Easy, no-plumbing, non-chemical water conditioner setup for hard water treatment.',
    url: 'https://www.ekotexelectrificient.com/installation-guide',
    type: 'article',
    images: [
      {
        url: '/Product1.png',
        width: 1200,
        height: 630,
        alt: 'Electronic water descaler installation on pipe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Installation Guide | Electronic Water Descaler | Ekotex Electrificient',
    description: 'Step-by-step installation guide for Ekotex electronic water descaler. Easy, no-plumbing, non-chemical water conditioner setup for hard water treatment.',
    images: ['/Product1.png'],
    creator: '@ekotex',
  },
};

export default function InstallationGuidePage() {
  return (
    <main className="bg-white min-h-screen py-12 px-4 md:px-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">Installation Guide: Ekotex Electronic Water Descaler</h1>
      <ol className="max-w-3xl mx-auto space-y-8 text-lg text-gray-800 list-decimal list-inside">
        <li>
          <strong>Choose the Installation Location:</strong> <br />
          Select a straight section of your main water pipe (inlet) where the device can be easily mounted and powered.
        </li>
        <li>
          <strong>Clean the Pipe Surface:</strong> <br />
          Wipe the pipe clean and dry to ensure good contact for the signal cables.
        </li>
        <li>
          <strong>Attach the Device:</strong> <br />
          Secure the Ekotex descaler unit to the pipe using the provided mounting hardware or straps.
        </li>
        <li>
          <strong>Wrap the Signal Cables:</strong> <br />
          Wind the signal cables tightly around the pipe as shown in the product manual. Ensure even spacing and firm contact.
        </li>
        <li>
          <strong>Connect to Power:</strong> <br />
          Plug the device into a nearby power outlet. The indicator light should turn on, confirming operation.
        </li>
        <li>
          <strong>Check for Operation:</strong> <br />
          Verify the device is working as per the manual (indicator light, display, or app if available).
        </li>
        <li>
          <strong>Enjoy Scale-Free Water:</strong> <br />
          The system is now active. No plumbing changes or chemicals required. Enjoy the benefits of soft, scale-free water!
        </li>
      </ol>
      <div className="max-w-3xl mx-auto mt-12 text-center text-gray-600">
        <p>
          <strong>Need help?</strong> Contact our support team for installation assistance or download the full product manual.
        </p>
      </div>
    </main>
  );
} 