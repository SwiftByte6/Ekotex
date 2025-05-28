// app/commercial-applications/page.tsx

import Image from 'next/image'
import Banner from '@/public/CommercialBanner.png'


export const metadata = {
  title: 'Commercial Water Descaling Solutions in India | EKOTEX',
  description: 'Discover how EKOTEX offers eco-friendly, maintenance-free water descaling systems for Indian commercial buildings, improving efficiency and sustainability.',
  keywords: ['water descaling India', 'commercial water treatment', 'EKOTEX India', 'eco-friendly water softener', 'scale prevention for businesses'],
  robots: 'index, follow'
}

const Page = () => {
  return (
    <main className="bg-white text-gray-800 min-h-screen">
      <section className="relative h-[60vh] w-full overflow-hidden">
        <Image
          src={Banner}
          alt="EKOTEX commercial installation in India"
          layout="fill"
          objectFit="cover"
          priority
          className="brightness-75"
        />
        <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center text-white text-center px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">EKOTEX for Commercial Buildings in India</h1>
            <p className="text-lg md:text-xl">Revolutionizing scale-free water for sustainable Indian infrastructure</p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-6 text-green-700">Why Water Descaling is Critical for Commercial Use in India</h2>
        <p className="text-lg leading-relaxed mb-6">
          In India, commercial buildings such as hotels, hospitals, office complexes, and educational institutions face serious issues due to hard water.
          Limescale deposits in plumbing lines, geysers, and HVAC systems not only reduce efficiency but also increase maintenance costs.
          Traditional water softeners that use chemicals or salt are not ideal for eco-conscious operations or facilities aiming for green certifications.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          <strong>EKOTEX</strong> offers a breakthrough solution — a chemical-free, salt-free physical water conditioning system
          that prevents scale buildup and extends the life of water-based appliances, all with zero maintenance.
          Made for the Indian climate and commercial load, EKOTEX works silently in the background while ensuring peak performance.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Applications Across Commercial Sectors</h2>

        <ul className="list-disc list-inside space-y-4 text-lg">
          <li><strong>Hotels & Resorts:</strong> Scale-free plumbing ensures longer appliance life and guest comfort.</li>
          <li><strong>Hospitals:</strong> Clean water is vital for equipment sterilization and HVAC system longevity.</li>
          <li><strong>Corporate Offices:</strong> Reduce operational overhead with low-maintenance water systems.</li>
          <li><strong>Educational Campuses:</strong> Maintain hygiene and cost-efficiency with no salt replenishment or servicing.</li>
          <li><strong>Malls & Multiplexes:</strong> Reduce breakdowns in centralized water heating and cooling systems.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Benefits of EKOTEX in Commercial Installations</h2>
        <ul className="list-disc list-inside text-lg space-y-3">
          <li><strong>No Chemicals:</strong> Safe for people and the planet — no risk of chemical contamination.</li>
          <li><strong>Zero Maintenance:</strong> Once installed, it runs for years without any servicing or parts replacement.</li>
          <li><strong>Eco-Friendly:</strong> Helps businesses reduce water wastage and carbon footprint.</li>
          <li><strong>Improves Energy Efficiency:</strong> Scale-free heat exchangers and pipes reduce energy bills.</li>
          <li><strong>Complies with Green Building Standards:</strong> Supports IGBC/LEED certification goals in India.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Real-World Impact in Indian Commercial Spaces</h2>
        <p className="text-lg leading-relaxed mb-6">
          In metros like Mumbai, Bengaluru, and Delhi NCR, EKOTEX has been successfully implemented in hotels, hospitals, and industrial kitchens
          to eliminate limescale-related failures. With rising awareness around sustainable infrastructure, our “One Unit, One Tree” initiative also
          contributes to India’s reforestation and ESG goals.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4">Partner with EKOTEX</h2>
        <p className="text-lg leading-relaxed mb-6">
          Whether you’re a facility manager, builder, or architect, EKOTEX can be the green partner your project needs.
          Let's build smarter, cleaner water systems for the next generation of Indian commercial spaces.
        </p>

        <div className="mt-10 text-center">
          <a href="/#contact" className="inline-block px-8 py-3 bg-green-600 text-white rounded-full text-lg font-semibold hover:bg-green-700 transition">
            Contact Our Experts
          </a>
        </div>
      </section>
    </main>
  )
}

export default Page
