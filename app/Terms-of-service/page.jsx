import React from 'react'

export const metadata = {
  title: 'Terms of Service | Ekotex Electrificient',
  description: 'Read the terms of service for Ekotex Electrificient, provider of electronic water descaler and eco-friendly hard water treatment devices.',
  keywords: [
    'terms of service',
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
    'no-plumbing water softener',
  ],
  openGraph: {
    title: 'Terms of Service | Ekotex Electrificient',
    description: 'Read the terms of service for Ekotex Electrificient, provider of electronic water descaler and eco-friendly hard water treatment devices.',
    url: 'https://www.ekotexelectrificient.com/Terms-of-service',
    type: 'website',
    images: [
      {
        url: '/Logo.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex terms of service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | Ekotex Electrificient',
    description: 'Read the terms of service for Ekotex Electrificient, provider of electronic water descaler and eco-friendly hard water treatment devices.',
    images: ['/Logo.png'],
    creator: '@ekotex',
  },
};

export default function TermsOfService() {
  return (
    <div className="bg-white text-gray-800 px-6 py-12 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
      <p className="mb-4 text-sm text-gray-600">Last Updated: June 18, 2025</p>

      <p className="mb-6">
        These Terms of Service ("Terms") govern your use of the website operated by <strong>Ekotex</strong> ("we", "us", "our"), accessible at <a href="https://ekotex.in" className="text-blue-600 underline">https://ekotex.in</a>.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Acceptance of Terms</h2>
      <p className="mb-4">
        By accessing or using our website or placing an order, you agree to be bound by these Terms. If you do not agree, please do not use the site.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Use of the Website</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>You must be at least 18 years old or using the site under the supervision of a parent or guardian.</li>
        <li>You agree not to misuse the site or violate any applicable laws.</li>
        <li>You agree not to attempt to hack, disrupt, or modify any content or security on the site.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Products & Orders</h2>
      <p className="mb-4">
        We offer water descaling systems and accessories. Product descriptions and pricing are subject to change without notice. Orders may be declined or canceled at our discretion.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Payments</h2>
      <p className="mb-4">
        Payments must be completed before dispatch. We use third-party payment gateways. We are not liable for issues arising from those providers.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Returns & Refunds</h2>
      <p className="mb-4">
        Please refer to our <a href="/refund-policy" className="text-blue-600 underline">Refund Policy</a> for details on returns, cancellations, and eligibility for refunds.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Intellectual Property</h2>
      <p className="mb-4">
        All content on the site—including text, images, and logos—is the property of Ekotex and may not be reused without written permission.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Limitation of Liability</h2>
      <p className="mb-4">
        We are not liable for indirect or consequential damages arising from your use of our site or products. Products should be installed and used as per instructions.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">8. Changes to Terms</h2>
      <p className="mb-4">
        We may update these Terms at any time. Changes will be effective upon posting. Continued use of the site implies acceptance of the updated Terms.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">9. Governing Law</h2>
      <p className="mb-4">
        These Terms are governed by the laws of India. Any disputes will be subject to the jurisdiction of the courts in Gujarat.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">10. Contact Us</h2>
      <p className="mb-4">
        For any questions about these Terms, contact us at: <a href="mailto:support@ekotex.in" className="text-blue-600 underline">support@ekotex.in</a>
      </p>
    </div>
  );
}
