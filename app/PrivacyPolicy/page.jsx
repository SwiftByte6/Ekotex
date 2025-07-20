import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Ekotex Electrificient',
  description: 'Read the privacy policy for Ekotex Electrificient, provider of electronic water descaler and eco-friendly hard water treatment devices.',
  keywords: [
    'privacy policy',
    'data protection',
    'electronic water descaler',
    'hard water treatment device',
    'eco-friendly limescale remover',
  ],
  openGraph: {
    title: 'Privacy Policy | Ekotex Electrificient',
    description: 'Read the privacy policy for Ekotex Electrificient, provider of electronic water descaler and eco-friendly hard water treatment devices.',
    url: 'https://www.ekotexelectrificient.com/PrivacyPolicy',
    type: 'website',
    images: [
      {
        url: '/Logo.png',
        width: 1200,
        height: 630,
        alt: 'Ekotex privacy policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Ekotex Electrificient',
    description: 'Read the privacy policy for Ekotex Electrificient, provider of electronic water descaler and eco-friendly hard water treatment devices.',
    images: ['/Logo.png'],
    creator: '@ekotex',
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-white text-gray-800 px-6 py-12 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
      <p className="mb-4 text-sm text-gray-600">Last Updated: June 18, 2025</p>

      <p className="mb-6">
        At <strong>Ekotex</strong>, your privacy is important to us. This policy explains how we collect, use, and protect your data when you visit our website or interact with our services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>Personal information (e.g., name, email, phone) from forms or demo requests.</li>
        <li>Usage data from website analytics (e.g., page visits, device type).</li>
        <li>Order and delivery information if applicable.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc ml-6 mb-4">
        <li>To respond to your inquiries or service requests.</li>
        <li>To process orders and manage shipping.</li>
        <li>To improve website performance and user experience.</li>
        <li>To send updates or offers (only if you've opted in).</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Sharing of Information</h2>
      <p className="mb-4">
        We do not sell your personal information. We may share it with trusted partners for service delivery (e.g., courier services, hosting providers).
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Cookies</h2>
      <p className="mb-4">
        Ekotex uses cookies to understand website usage and improve performance. You can modify your browser settings to disable cookies.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Data Security</h2>
      <p className="mb-4">
        Your information is stored securely. We implement standard security protocols to prevent unauthorized access.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Third-Party Links</h2>
      <p className="mb-4">
        Our website may link to other sites. We are not responsible for the privacy practices of those websites.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Your Rights</h2>
      <p className="mb-4">
        You may request access, correction, or deletion of your personal data by contacting us at the email below.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">8. Children's Privacy</h2>
      <p className="mb-4">
        Our services are not directed to children under the age of 13. We do not knowingly collect their information.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">9. Changes to This Policy</h2>
      <p className="mb-4">
        We may update this policy. Changes will be posted on this page with the updated date.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">10. Contact Us</h2>
      <p className="mb-4">
        If you have questions, email us at: <a className="text-blue-600 underline" href="mailto:privacy@ekotex.in">privacy@ekotex.in</a>
      </p>
    </div>
  );
}
