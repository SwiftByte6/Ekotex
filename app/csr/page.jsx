import Masonry from '@/components/Masonary'
import Image from 'next/image'
import React from 'react'

export const metadata = {
  title: "CSR & Social Impact Initiatives | Ekotex Electrificient",
  description:
    "Explore Ekotex’s Corporate Social Responsibility initiatives including beach cleanups, tree plantation drives, public awareness programs, and community-led environmental actions.",
  keywords:
    "Ekotex CSR, social impact, corporate social responsibility, sustainability initiatives, environmental conservation, community programs, beach cleanup, tree plantation",
  openGraph: {
    title: "CSR & Social Impact Initiatives | Ekotex Electrificient",
    description:
      "Ekotex actively contributes to environmental sustainability and community development through impactful CSR initiatives across regions.",
    type: "website",
    url: "https://ekotexelectrificient.com/csr",
    images: [
      {
        url: "/csr/csrHeader.png",
        width: 1200,
        height: 630,
        alt: "Ekotex CSR & Social Impact Initiatives"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CSR & Social Impact Initiatives | Ekotex Electrificient",
    description:
      "Discover how Ekotex drives positive change through sustainability and community-focused CSR initiatives.",
    images: ["/csr/csrHeader.png"]
  },
  alternates: {
    canonical: "https://ekotexelectrificient.com/csr"
  }
}

const Page = () => {
  const items = [
    { id: "1", img: "/csr/csr1.jpeg", url: "#csr1", height: 520, alt: "Team leading a coastal cleanup" },
    { id: "2", img: "/csr/csr2.jpeg", url: "#csr2", height: 460, alt: "Volunteers preparing saplings" },
    { id: "3", img: "/csr/csr3.jpeg", url: "#csr3", height: 540, alt: "Community members planting trees" },
    { id: "4", img: "/csr/csr4.jpeg", url: "#csr4", height: 480, alt: "Awareness drive with local residents" },
    { id: "5", img: "/csr/csr5.jpeg", url: "#csr5", height: 600, alt: "Ekotex team sorting recyclables" },
    { id: "6", img: "/csr/csr6.jpeg", url: "#csr6", height: 440, alt: "Children participating in green workshop" },
    { id: "7", img: "/csr/csr7.jpeg", url: "#csr7", height: 560, alt: "Group photo after cleanup drive" },
    { id: "8", img: "/csr/csr8.jpeg", url: "#csr8", height: 510, alt: "Tree plantation volunteers" },
    { id: "9", img: "/csr/csr9.jpeg", url: "#csr9", height: 470, alt: "Team distributing awareness material" },
    { id: "10", img: "/csr/csr10.jpeg", url: "#csr10", height: 530, alt: "CSR drive at urban location" },
    { id: "11", img: "/csr/csr11.jpeg", url: "#csr11", height: 490, alt: "Beach cleanup volunteers at work" },
    { id: "12", img: "/csr/csr12.jpeg", url: "#csr12", height: 580, alt: "Saplings ready for plantation" },
    { id: "13", img: "/csr/csr13.jpeg", url: "#csr13", height: 650, alt: "Large group photo post event" }
  ]

  return (
    <div>
      {/* HERO */}
      <div className="w-full overflow-hidden relative h-[70vh]">
        <Image
          src="/csr/csrHeader.png"
          fill
          alt="Ekotex CSR Initiatives"
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute -bottom-[12%] md:-bottom-[30%] lg:-bottom-[40%] z-10 pointer-events-none">
          <Image
            src="/csr/pattern.png"
            height={600}
            width={600}
            alt="decorative pattern"
            className="object-cover w-screen"
            loading="lazy"
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 z-20 flex items-center justify-center px-6 text-center">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-white text-[clamp(1.9rem,4vw+0.4rem,3.6rem)] font-extrabold drop-shadow-lg leading-tight">
              Ekotex Social Responsibility Initiatives
            </h1>
            <p className="text-white/90 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
              Driving meaningful change through environmental conservation,
              community engagement, and sustainability-focused initiatives.
            </p>
          </div>
        </div>
      </div>

      {/* STATS */}
      <section className="w-full bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-800 font-semibold">
              Impact at a Glance
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Creating measurable social impact
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our CSR initiatives are driven by collective effort, measurable outcomes,
              and long-term environmental responsibility.
            </p>
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Volunteers Engaged", value: "2,500+", detail: "Employees & community members" },
              { label: "Waste Managed", value: "18+ tons", detail: "Collected & responsibly processed" },
              { label: "Trees Planted", value: "2,500+", detail: "Saplings planted and nurtured" },
              { label: "Regions Impacted", value: "42+ km", detail: "Urban & coastal areas" },
             
            ].map((item) => (
              <div
                key={item.label}
                className="bg-slate-50 rounded-2xl border border-slate-100 shadow-sm px-6 py-7 text-center"
              >
                <div className="text-sky-700 font-semibold text-sm">{item.label}</div>
                <div className="mt-3 text-4xl font-extrabold text-slate-900">{item.value}</div>
                <div className="mt-2 text-sm text-slate-600">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="text-center mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-sky-800 font-semibold">
            Gallery
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Moments from our social initiatives
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Highlights from our environmental drives, community programs,
            and on-ground CSR efforts.
          </p>
        </div>

        <Masonry
          items={items}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover
          hoverScale={0.95}
          blurToFocus
        />
      </section>

      {/* VIDEO */}
      <section className="w-full bg-slate-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10 space-y-3">
            <p className="text-sm uppercase tracking-[0.25em] text-sky-800 font-semibold">
              In Action
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Our CSR initiatives on ground
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              A glimpse into one of our initiatives showcasing teamwork,
              responsibility, and real-world impact.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl shadow-xl bg-black">
            <div className="relative aspect-video">
              <video
                className="w-full h-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster="/csr/csrHeader.png"
              >
                <source src="/csr/vedios.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Page
