import React from 'react';
import Contact from '@/components/Contanct';
import Image from 'next/image';
import Script from 'next/script';

export const metadata = {
  title: 'Electronic Water Descaling System | Salt-Free Hard Water Solution India',
  description: 'Ekotex Electronic Water Descaler is a chemical-free, salt-free solution for hard water scaling in pipelines, geysers & industries. Trusted in India.',
  keywords: [
    'hard water solution India',
    'pipeline descaling system',
    'salt free water softener',
    'borewell water scaling solution',
    'electronic water descaler',
    'hard water treatment for apartments',
    'pipeline protection system',
    'calcium buildup in pipelines',
    'hard water plumbing damage',
    'industrial anti scaling system',
    'hard water maintenance cost',
    'geyser scaling problem'
  ],
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/solutions/electronic-water-descaler',
  },
};

const ElectronicDescalerPage = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does the electronic descaler reduce TDS?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. TDS (Total Dissolved Solids) includes healthy minerals like calcium and magnesium. The Ekotex system changes the physical behavior of these minerals so they don't form scale, while keeping the water's natural mineral balance intact."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see results?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Existing scale begins to soften and wash away within 3 to 6 months. Fresh scale prevention starts immediately upon installation."
        }
      },
      {
        "@type": "Question",
        "name": "Is it effective for borewell water with 2000+ TDS?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Ekotex systems are specifically designed to handle the high-mineral borewell water commonly found in various parts of India."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <Script id="faq-schema-master" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>

      {/* Hero Section */}
      <section className="relative bg-navy-900 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 text-white py-32 px-6">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-7xl font-black mb-8 tracking-tight leading-tight">
            Ekotex Electronic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-300">Water Descaling System</span>
          </h1>
          <p className="text-xl md:text-3xl text-blue-100 max-w-4xl mx-auto mb-12 font-light leading-relaxed">
            The Future of Salt-Free Hard Water Treatment in India. <br className="hidden md:block" />
            Protect Your Infrastructure with Advanced Chemical-Free Technology.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#contact" className="bg-cyan-500 hover:bg-cyan-400 text-blue-900 font-black py-5 px-12 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 text-lg">
              Book Free Site Audit
            </a>
            <a href="#tech" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-bold py-5 px-12 rounded-2xl transition-all text-lg">
              Explore Technology
            </a>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500 blur-[150px] rounded-full"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 blur-[130px] rounded-full"></div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto py-24 px-6">
        <article className="prose prose-xl prose-blue max-w-none text-gray-700 leading-relaxed">
          <h2 className="text-4xl font-bold text-blue-900 mb-10">The Silent Enemy: Understanding the Impact of Scaling</h2>
          <p>
            In India, hard water is characterized by high concentrations of dissolved calcium and magnesium. When this water is heated or undergoes pressure changes, these minerals crystallize, forming a rock-hard layer known as **limescale**.
          </p>
          <p className="border-l-4 border-cyan-500 pl-8 my-12 italic text-2xl text-gray-500 font-medium">
            "Just 1mm of scale can increase energy consumption by up to 15%. Across India, limescale is causing billions in damage to homes and industries."
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-16">
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow">
               <span className="text-4xl mb-4 block">🚿</span>
               <h3 className="text-2xl font-bold text-blue-800 mb-4">Pipeline Damage</h3>
               <p className="text-lg">Scaling narrows the internal diameter of pipes, reducing water pressure and eventually leading to complete blockages.</p>
            </div>
            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow">
               <span className="text-4xl mb-4 block">🔥</span>
               <h3 className="text-2xl font-bold text-blue-800 mb-4">Geyser & Appliance Failure</h3>
               <p className="text-lg">Calcium buildup on heating elements acts as an insulator, forcing geysers to burn out prematurely.</p>
            </div>
          </div>
        </article>
      </div>

      {/* Technology Section */}
      <section id="tech" className="bg-blue-900 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold mb-8">How Ekotex Electromagnetic Technology Works</h2>
              <p className="text-xl text-blue-200 mb-10 leading-relaxed">
                Unlike traditional softeners that use ion exchange to chemically swap calcium for sodium, the Ekotex system uses high-frequency **electromagnetic impulses**.
              </p>
              <div className="space-y-8">
                {[
                    { t: 'Pulse Generation', d: 'induction cables wrap around the pipe to transmit precise pulses.' },
                    { t: 'Molecular Transformation', d: 'Converts sticky calcium into smooth Aragonite crystals.' },
                    { t: 'Prevention & Removal', d: 'Aragonite crystals flow out freely; existing scale is dissolved over time.' }
                ].map((step, i) => (
                    <div key={i} className="flex gap-6">
                        <div className="flex-shrink-0 w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center font-bold text-blue-900 text-xl">{i+1}</div>
                        <div>
                            <h4 className="text-xl font-bold mb-1">{step.t}</h4>
                            <p className="text-blue-300">{step.d}</p>
                        </div>
                    </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative h-[500px] w-full rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(34,211,238,0.3)]">
                <Image src="/Banner4.png" alt="Electromagnetic Technology" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Sector Applications */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">Multi-Sector Applications</h2>
        <p className="text-xl text-gray-500 text-center mb-16 max-w-3xl mx-auto">From individual homes to massive industrial plants, Ekotex provides a specialized solution for every scale problem.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
                { title: 'Residential', icon: '🏠', desc: 'Protects apartment pipelines, geysers, and expensive plumbing fixtures.', kw: 'hard water treatment for apartments' },
                { title: 'Commercial', icon: '🏢', desc: 'Ideal for hotels, hospitals, and office buildings with cooling towers.', kw: 'commercial hard water solution' },
                { title: 'Industrial', icon: '🏭', desc: 'Prevents scale in boilers, heat exchangers, and CNC machines.', kw: 'industrial anti scaling system' },
                { title: 'Agriculture', icon: '🚜', desc: 'Protects drip irrigation lines and submersible pumps from borewell scale.', kw: 'borewell water scaling solution' }
            ].map((app, i) => (
                <div key={i} className="bg-white p-10 rounded-[32px] border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform">
                    <div className="text-5xl mb-6">{app.icon}</div>
                    <h3 className="text-2xl font-bold mb-4 text-blue-900">{app.title}</h3>
                    <p className="text-gray-600 mb-6 font-medium leading-relaxed">{app.desc}</p>
                    <div className="text-xs font-bold text-cyan-600 uppercase tracking-widest">{app.kw}</div>
                </div>
            ))}
        </div>
      </section>

      {/* Comparison Section */}
      <section className="bg-gray-50 py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Ekotex vs. Salt-Based Softeners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-12 rounded-[40px] shadow-sm relative grayscale opacity-60 scale-95 origin-right">
                <h3 className="text-2xl font-bold mb-8 text-gray-600">Legacy Salt Softeners</h3>
                <ul className="space-y-6 text-gray-500">
                    <li className="flex gap-4">🚫 Wastes 100s of Ltrs of Water</li>
                    <li className="flex gap-4">🚫 Adds Sodium to Water</li>
                    <li className="flex gap-4">🚫 Constant Salt Refills</li>
                    <li className="flex gap-4">🚫 High Monthly Cost</li>
                </ul>
            </div>
            <div className="bg-white p-12 rounded-[40px] shadow-2xl border-4 border-cyan-500 relative z-10">
                <div className="absolute top-[-20px] right-8 bg-cyan-500 text-white font-bold px-6 py-2 rounded-full uppercase tracking-widest text-sm">Smart Choice</div>
                <h3 className="text-2xl font-bold mb-8 text-blue-900">Ekotex Electronic Descaler</h3>
                <ul className="space-y-6 text-gray-800 font-medium">
                    <li className="flex gap-4"><span className="text-green-500">✔</span> Zero Water Wastage</li>
                    <li className="flex gap-4"><span className="text-green-500">✔</span> Retains Healthy Minerals</li>
                    <li className="flex gap-4"><span className="text-green-500">✔</span> Zero Maintenance</li>
                    <li className="flex gap-4"><span className="text-green-500">✔</span> One-time Investment</li>
                </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto bg-blue-950 rounded-[48px] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">"Typical ROI Achieved within 12-18 Months."</h2>
            <p className="text-xl md:text-2xl text-blue-200 font-light mb-12">By eliminating salt costs and extending the life of your plumbing, Ekotex pays for itself.</p>
            <div className="h-2 w-24 bg-cyan-500 mx-auto rounded-full"></div>
          </div>
          <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <Image src="/Agri.png" alt="Agriculture Background" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-900">Expert Q&A</h2>
        <div className="space-y-8">
            {[
                { q: "Will it work for high TDS borewell water?", a: "Absolutely. Ekotex is specifically engineered for the high-mineral water common in Indian deep borewells." },
                { q: "Is it suitable for industrial boilers?", a: "Yes. Our industrial-grade units are designed for heavy-duty application in boilers and heat exchangers." },
                { q: "Does the device require any plumbing?", a: "No. It is a non-invasive installation. We wrap induction cables around your existing pipes." }
            ].map((faq, i) => (
                <div key={i} className="border-b border-gray-100 pb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 tracking-tight">Q: {faq.q}</h3>
                    <p className="text-lg text-gray-500 leading-relaxed">A: {faq.a}</p>
                </div>
            ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cyan-500 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black text-blue-900 mb-10 leading-tight">Stop Scale Before It Starts</h2>
            <p className="text-xl md:text-2xl text-blue-900/80 mb-12 font-medium">Join over 10,000+ happy customers across India who have switched to Ekotex Electrificient.</p>
            <a href="#contact" className="bg-blue-900 text-white font-black py-6 px-16 rounded-[32px] shadow-2xl hover:scale-105 transition-all text-xl inline-block">
                Request a Free Water Audit Today
            </a>
            <p className="mt-12 text-blue-900/60 font-bold uppercase tracking-widest text-sm">No Obligation • Expert Site Audit • PAN India Service</p>
        </div>
      </section>

      <div id="contact" className="py-24">
        <Contact />
      </div>

      <footer className="bg-blue-950 text-blue-300 py-16 px-6 text-center">
          <p className="text-lg">© {new Date().getFullYear()} Ekotex Electrificient Private Limited. <br className="md:hidden" /> Engineering a Scale-Free India.</p>
      </footer>
    </div>
  );
};

export default ElectronicDescalerPage;
