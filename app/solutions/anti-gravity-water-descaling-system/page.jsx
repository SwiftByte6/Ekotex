import React from 'react';
import Contact from '@/components/Contanct';
import Image from 'next/image';
import Script from 'next/script';

export const metadata = {
  title: 'Anti-Gravity Water Descaling System | Salt-Free Hard Water Solution India',
  description: 'Ekotex Anti-Gravity provides a salt-free, chemical-free hard water treatment for pipelines, geysers & appliances. Best borewell water scaling solution in India.',
  keywords: [
    'hard water solution for housing societies',
    'borewell water scaling solution',
    'salt free water softener India',
    'pipeline descaling system for apartments',
    'anti scaling system for pipelines',
    'pipeline protection system for housing societies',
    'apartment plumbing scaling solution',
    'industrial anti scaling system',
    'hard water treatment for apartments',
    'alternative to water softener India',
    'salt based water softener vs salt free',
    'chemical free water softener',
    'magnetic water descaler alternative'
  ],
  alternates: {
    canonical: 'https://www.ekotexelectrificient.com/solutions/anti-gravity-water-descaling-system',
  },
};

const AntiGravitySolutionPage = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does Ekotex reduce the TDS of my water?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. TDS stands for Total Dissolved Solids, which includes healthy minerals. Ekotex is a descaler, not a filter. It prevents the minerals from forming scale while keeping the water's natural mineral balance intact."
        }
      },
      {
        "@type": "Question",
        "name": "Will it remove existing scale from my old pipes?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Over a period of 3 to 6 months, you will notice that existing scale becomes brittle and starts to wash away. This is one of the unique benefits of the pipeline descaling system."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use the water for my garden?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely! In fact, plants often grow better with Ekotex-treated water because the minerals are more bio-available and there is no harmful salt discharge."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-cyan-700 text-white py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Ekotex Anti-Gravity Water Descaling System: <br className="hidden md:block" />
            <span className="text-cyan-300">The Ultimate Hard Water Solution for India</span>
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100 max-w-4xl mx-auto mb-10 font-medium">
            Say Goodbye to Scale: Protect Your Pipelines and Appliances with Salt-Free, Chemical-Free Technology
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full shadow-2xl transition-all transform hover:scale-105">
              Request Free Site Assessment
            </a>
            <a href="#how-it-works" className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold py-4 px-10 rounded-full transition-all">
              Learn How It Works
            </a>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Image src="/BackgroundEko.png" alt="Water Background" fill className="object-cover" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="prose prose-lg prose-blue max-w-none text-gray-700">
          <p>
            In many parts of India, from the bustling apartment complexes of Mumbai to the industrial hubs of Bangalore, hard water is a silent enemy. It chokes pipelines, destroys expensive geysers, and leaves a frustrating white film on every surface it touches. If you are struggling with borewell water scaling or high plumbing maintenance costs, you are not alone. For decades, Indian homeowners and facility managers have fought a losing battle against limescale, often resorting to expensive and environmentally damaging salt-based softeners.
          </p>
          <p>
            The traditional solution—salt-based water softeners—comes with its own set of problems: constant salt refills, wasted water, and the introduction of sodium into your drinking supply. But there is a better way. A way that is smarter, cleaner, and more efficient.
          </p>
          <p className="font-semibold text-blue-900">
            Introducing the **Ekotex Anti-Gravity Water Descaling System**, a revolutionary, eco-friendly, and maintenance-free electronic water conditioner designed specifically to combat the unique hard water challenges in India. This is not just a water softener; it is a complete **pipeline protection system** that safeguards your entire property's infrastructure.
          </p>
        </div>
      </section>

      {/* Problem Explanation */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-blue-600 pl-4">The Silent Destroyer: Understanding the Hard Water Scaling Crisis</h2>
              <p className="text-lg text-gray-600 mb-6">
                Hard water is characterized by high concentrations of dissolved minerals, primarily calcium and magnesium. When this water is heated or even just moves through pipes, these minerals precipitate and form a rock-hard layer known as limescale (calcium carbonate). This process is accelerated in India due to high ambient temperatures and the prevalence of deep borewell water sources.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-blue-800 mb-2">Pipeline Clogging</h3>
                  <p className="text-sm">Drastically reduces water pressure and leads to expensive pipe replacements.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-blue-800 mb-2">Appliance Damage</h3>
                  <p className="text-sm">Limescale insulates heating elements, burning out geysers and boilers prematurely.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-blue-800 mb-2">Maintenance Costs</h3>
                  <p className="text-sm">Frequent repairs for leaking taps, jammed valves, and stained sanitaryware.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-blue-800 mb-2">Industrial Losses</h3>
                  <p className="text-sm">Ruins cooling towers, irrigation systems, and heavy industrial machinery.</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/mockup.png" alt="Hard Water Damage" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How the Ekotex Anti-Gravity Water Descaling System Works: The Science of Descaling</h2>
        <div className="prose prose-lg max-w-none text-gray-700 mb-12">
          <p>
            Unlike traditional softeners that use ion exchange to replace minerals with salt, the Ekotex system uses advanced **Physical Water Conditioning (PWC)** technology. This is a non-invasive, electronic method of treating water that respects the natural chemistry of your water source.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 shadow-inner text-blue-600 font-bold">1</div>
            <h3 className="text-xl font-bold mb-4">Molecular Transformation</h3>
            <p className="text-gray-600">Complex electronic pulses transform "sticky" calcium into smooth, rod-shaped **Aragonite** crystals.</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 shadow-inner text-blue-600 font-bold">2</div>
            <h3 className="text-xl font-bold mb-4">Prevention of New Scale</h3>
            <p className="text-gray-600">Aragonite crystals lose their ability to attach to surfaces, flowing harmlessly through your taps.</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-6 shadow-inner text-blue-600 font-bold">3</div>
            <h3 className="text-xl font-bold mb-4">Removal of Existing Scale</h3>
            <p className="text-gray-600">Treated water helps break down old deposits, cleaning your entire system over time.</p>
          </div>
        </div>
        <div className="mt-16 bg-blue-900 text-white p-8 rounded-3xl text-center">
          <p className="text-xl italic">"This **salt free water softener** alternative is the safest and most efficient way to treat hard water without altering its chemical balance."</p>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Key Features and Benefits</h2>
          <p className="text-gray-400 text-lg">Our technology is built for the modern world, prioritizing efficiency, health, and sustainability.</p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Salt-Free', desc: 'No heavy bags of salt, no sodium-rich water.' },
            { title: 'Zero Maintenance', desc: 'No resin changes, no filters, no service calls.' },
            { title: 'Electrificient', desc: 'Consumes less power than a small LED bulb.' },
            { title: 'Chemical-Free', desc: '100% eco-friendly and safe for all uses.' },
            { title: 'Easy Install', desc: 'No pipe cutting. Non-invasive installation.' },
            { title: 'Borewell Expert', desc: 'Engineered for high TDS Indian borewell water.' },
            { title: 'Long Life', desc: 'Built with industrial grade components for 15-20 years.' },
            { title: 'Eco-Friendly', desc: 'Zero water wastage. No saline discharge.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-800 p-8 rounded-2xl hover:bg-gray-750 transition-colors border border-gray-700">
              <div className="w-12 h-1 bg-cyan-500 mb-6"></div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Housing Societies */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-blue-600 pl-4">Why Housing Societies and Apartment Complexes Should Switch to Ekotex</h2>
            <div className="prose prose-blue max-w-none text-gray-700">
              <p>Managing water in a **housing society** or a large **apartment complex** is a massive responsibility. Traditional softeners are impractical due to enormous salt costs, massive water wastage during backwashing, and large space requirements.</p>
              <ul className="space-y-4 font-medium text-gray-800">
                <li className="flex items-start gap-4">
                  <span className="text-green-500 font-bold">✓</span>
                  Unified Infrastructure Protection: One unit protects every flat in the building.
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-green-500 font-bold">✓</span>
                  Reduced Component Failure: Protects pumps, tanks, and distribution lines.
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-green-500 font-bold">✓</span>
                  Lower Maintenance Dues: Dramatically lowers annual plumbing budgets.
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-green-500 font-bold">✓</span>
                  Healthy Living: Residents enjoy conditioned water that's great for skin and hair.
                </li>
              </ul>
            </div>
          </div>
          <div className="lg:w-1/2 relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image src="/Banner2.png" alt="Housing Society Solution" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Borewell Section */}
      <section className="bg-blue-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">A Lifeline for Borewell Water Users</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              If your primary source of water is a borewell, you are at the front lines of the hard water war. The Ekotex Anti-Gravity system is specifically calibrated to handle aggressive mineral levels (high TDS).
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-md transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl mb-4 text-blue-600">🏡</div>
              <h3 className="font-bold mb-2">Villas & Homes</h3>
              <p className="text-sm text-gray-600">Protect premium sanitaryware & solar heaters.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl mb-4 text-blue-600">🏨</div>
              <h3 className="font-bold mb-2">Hotels & Resorts</h3>
              <p className="text-sm text-gray-600">Premium guest bathing & equipment protection.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl mb-4 text-blue-600">🏥</div>
              <h3 className="font-bold mb-2">Hospitals</h3>
              <p className="text-sm text-gray-600">Prevent scale in medical equipment & sterilizers.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-md transform hover:-translate-y-2 transition-transform">
              <div className="text-4xl mb-4 text-blue-600">🏭</div>
              <h3 className="font-bold mb-2">Industrial Sites</h3>
              <p className="text-sm text-gray-600">Protect boilers, chillers & CNC machines.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Savings Table */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Real Cost Savings: The True Value of Ekotex Electrificient</h2>
        <div className="overflow-x-auto shadow-2xl rounded-3xl">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="p-6 font-bold">Cost Category</th>
                <th className="p-6 font-bold">With Hard Water / Salt Softeners</th>
                <th className="p-6 font-bold">With Ekotex Anti-Gravity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { cat: 'Electricity Bills', old: '20-30% higher', new: 'Significant savings' },
                { cat: 'Consumables', old: 'Monthly salt & resin costs', new: 'Zero' },
                { cat: 'Water Bills', old: 'High wastage (backwashing)', new: 'No water wasted' },
                { cat: 'Maintenance', old: 'Frequent plumber visits', new: 'Minimal maintenance' },
                { cat: 'Appliance Life', old: 'Short (3-5 years)', new: 'Extended (10+ years)' }
              ].map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-6 font-semibold text-blue-900">{row.cat}</td>
                  <td className="p-6 text-gray-600">{row.old}</td>
                  <td className="p-6 text-green-600 font-bold">{row.new}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-center text-gray-500 font-medium italic">
          Typical ROI achieved within 12-18 months of operation.
        </p>
      </section>

      {/* Case Study Section */}
      <section className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-blue-800">
               <Image src="/Banner4.png" alt="Ekotex Installation Success" fill className="object-cover" />
               <div className="absolute inset-0 bg-blue-900/40"></div>
               <div className="absolute bottom-8 left-8 right-8 bg-blue-900/90 p-6 rounded-xl backdrop-blur-sm">
                  <p className="text-cyan-300 font-bold text-sm uppercase mb-2">Success Story</p>
                  <p className="text-xl font-bold">Pune Housing Society Saved ₹4 Lakhs Annually</p>
               </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-8">Case Study: How a 200-Unit Housing Society Saved ₹4 Lakhs Annually</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-cyan-300 mb-2">The Problem</h3>
                  <p className="text-gray-300 leading-relaxed italic">"Spent ₹35,000 monthly on salt and resin. Geyser failures were constant, and residents were complaining about skin issues."</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-cyan-300 mb-2">The Ekotex Solution</h3>
                  <p className="text-gray-300">Installed two industrial-grade Ekotex Anti-Gravity units on the borewell and municipal lines.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-800/50 p-4 rounded-xl">
                    <p className="text-2xl font-bold text-green-400">Zero</p>
                    <p className="text-sm">Salt Costs</p>
                  </div>
                  <div className="bg-blue-800/50 p-4 rounded-xl">
                    <p className="text-2xl font-bold text-green-400">70%</p>
                    <p className="text-sm">Less Repairs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ekotex vs. Salt-Based Water Softeners</h2>
          <p className="text-gray-600 text-lg">Why do experts recommend Ekotex over old-fashioned softeners?</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="border border-gray-200 p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gray-100 px-6 py-2 rounded-bl-3xl text-sm font-bold text-gray-500 italic">Legacy Tech</div>
              <h3 className="text-2xl font-bold mb-8 text-gray-400">Salt-Based Softeners</h3>
              <ul className="space-y-4">
                 <li className="flex items-center gap-4 text-gray-500">
                    <span className="text-red-400 font-bold">✘</span>
                    Increases Sodium (bad for heart)
                 </li>
                 <li className="flex items-center gap-4 text-gray-500">
                    <span className="text-red-400 font-bold">✘</span>
                    Saline discharge harms soil
                 </li>
                 <li className="flex items-center gap-4 text-gray-500">
                    <span className="text-red-400 font-bold">✘</span>
                    Monthly effort: Heavy salt refills
                 </li>
                 <li className="flex items-center gap-4 text-gray-500">
                    <span className="text-red-400 font-bold">✘</span>
                    Bulky, high space footprint
                 </li>
              </ul>
           </div>
           <div className="border-4 border-blue-600 p-10 rounded-3xl relative overflow-hidden bg-blue-50/30 shadow-xl">
              <div className="absolute top-0 right-0 bg-blue-600 px-6 py-2 rounded-bl-3xl text-sm font-bold text-white uppercase tracking-wider">The Modern Choice</div>
              <h3 className="text-2xl font-bold mb-8 text-blue-900">Ekotex Anti-Gravity</h3>
              <ul className="space-y-4">
                 <li className="flex items-center gap-4 font-semibold text-gray-800">
                    <span className="text-green-500 font-bold">✔</span>
                    Retains natural health minerals
                 </li>
                 <li className="flex items-center gap-4 font-semibold text-gray-800">
                    <span className="text-green-500 font-bold">✔</span>
                    Environmentally neutral discharge
                 </li>
                 <li className="flex items-center gap-4 font-semibold text-gray-800">
                    <span className="text-green-500 font-bold">✔</span>
                    Zero maintenance: Fit and Forget
                 </li>
                 <li className="flex items-center gap-4 font-semibold text-gray-800">
                    <span className="text-green-500 font-bold">✔</span>
                    Compact, wall-mounted design
                 </li>
              </ul>
           </div>
        </div>
      </section>

      {/* Installation Section */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center underline decoration-blue-500 underline-offset-8">Versatile Solution for Every Pipe Material</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['PVC & CPVC', 'Copper', 'Galvanized Iron (GI)', 'Stainless Steel'].map((pipe, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm text-center">
                 <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🔗</div>
                 <h4 className="font-bold text-lg">{pipe}</h4>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            Our **pipeline protection system** is designed to be installed without disrupting your water supply. No plumbing, no pipe cutting. Only induction cables wrapped around the exterior of your existing pipe.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Does Ekotex reduce the TDS of my water?',
              a: 'No. TDS stands for Total Dissolved Solids, which includes healthy minerals. Ekotex is a descaler, not a filter. It prevents the minerals from forming scale while keeping the water\'s natural mineral balance intact.'
            },
            {
              q: 'Will it remove existing scale from my old pipes?',
              a: 'Yes. Over a period of 3 to 6 months, you will notice that existing scale becomes brittle and starts to wash away. This is one of the unique benefits of the pipeline descaling system.'
            },
            {
              q: 'Can I use the water for my garden?',
              a: 'Absolutely! In fact, plants often grow better with Ekotex-treated water because the minerals are more bio-available and there is no harmful salt discharge.'
            },
            {
              q: 'How long does the device last?',
              a: 'The electronics are solid-state and built for longevity. We expect a service life of over 15 years for our residential and industrial units.'
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Q: {faq.q}</h3>
              <p className="text-gray-600 leading-relaxed">A: {faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Secure Your Plumbing Future Today</h2>
          <p className="text-xl mb-10 opacity-90">Join thousands of satisfied customers across India who have discovered the "Anti-Gravity" advantage. Protect your pipes, save on bills, and enjoy scale-free water permanently.</p>
          <a href="#contact" className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-5 px-12 rounded-full shadow-2xl transition-all transform hover:scale-105 inline-block text-lg">
            Request a Free Site Inspection Now!
          </a>
          <p className="mt-8 text-sm opacity-75 font-medium uppercase tracking-widest">* NO OBLIGATION * EXPERT SITE AUDIT * INDIA-WIDE SERVICE *</p>
        </div>
      </section>

      <div id="contact" className="py-20">
        <Contact />
      </div>

      <footer className="bg-gray-900 text-gray-500 py-12 text-center px-6">
         <p className="text-sm">© {new Date().getFullYear()} Ekotex Electrificient – Powering a Scale-Free India.</p>
      </footer>
    </div>
  );
};

export default AntiGravitySolutionPage;
