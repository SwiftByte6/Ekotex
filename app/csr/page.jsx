
import Masonry from '@/components/Masonary'
import Image from 'next/image'
import React from 'react'

export const metadata = {
  title: "CSR - Beach Clean Up Drive | Ekotex Electrificient",
  description: "Join Ekotex's beach cleanup initiative. We've engaged 2,500+ volunteers, removed 18+ tons of waste, and covered 42 km of coastline. Creating cleaner shores, one step at a time.",
  keywords: "Ekotex CSR, beach cleanup, corporate social responsibility, environmental conservation, coastal cleanup, waste removal, volunteer program, sustainability",
  openGraph: {
    title: "CSR - Beach Clean Up Drive | Ekotex Electrificient",
    description: "Join Ekotex's beach cleanup initiative. We've engaged 2,500+ volunteers, removed 18+ tons of waste, and covered 42 km of coastline.",
    type: "website",
    url: "https://ekotexelectrificient.com/csr",
    images: [
      {
        url: "/csr/csrHeader.png",
        width: 1200,
        height: 630,
        alt: "Ekotex Beach Clean Up Drive"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CSR - Beach Clean Up Drive | Ekotex Electrificient",
    description: "Join Ekotex's beach cleanup initiative. Creating cleaner shores, one step at a time.",
    images: ["/csr/csrHeader.png"]
  },
  alternates: {
    canonical: "https://ekotexelectrificient.com/csr"
  }
};

const Page = () => {

        const items = [
            {
                id: "1",
                img: "/csr/csr1.jpeg",
                url: "#csr1",
                height: 520,
            },
            {
                id: "2",
                img: "/csr/csr2.jpeg",
                url: "#csr2",
                height: 460,
            },
            {
                id: "3",
                img: "/csr/csr3.jpeg",
                url: "#csr3",
                height: 540,
            },
            {
                id: "4",
                img: "/csr/csr4.jpeg",
                url: "#csr4",
                height: 480,
            },
            {
                id: "5",
                img: "/csr/csr5.jpeg",
                url: "#csr5",
                height: 600,
            },
            {
                id: "6",
                img: "/csr/csr6.jpeg",
                url: "#csr6",
                height: 440,
            },
            {
                id: "7",
                img: "/csr/csr7.jpeg",
                url: "#csr7",
                height: 560,
            },
            {
                id: "8",
                img: "/csr/csr7.jpeg",
                url: "#csr6",
                height: 440,
            },
            {
                id: "9",
                img: "/csr/csr6.jpeg",
                url: "#csr7",
                height: 560,
            },
            
        ];


    return (
        <div>
            {/* Header on the top of the page */}
            <div className="w-full overflow-hidden relative bg-red-50 h-[70vh]">
                {/* Background image */}
                <Image
                    src="/csr/csrHeader.png"
                    fill
                    alt="background"
                    className="object-cover"
                    priority
                />

                {/* Semi-transparent overlay */}
                <div className="absolute inset-0 bg-black/30" />

                {/* Pattern layer (fills same area, sits above overlay) */}
                <div className="absolute -bottom-[12%] md:-bottom-[30%] lg:-bottom-[40%]  z-10 pointer-events-none">
                    <Image
                        src="/csr/pattern.png"
                        height={600}
                        width={600}
                        alt="pattern"
                        className="object-cover w-screen "
                        priority
                    />
                </div>

                {/* Hero overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center px-6 sm:px-10 text-center">
                    <div className="max-w-3xl space-y-4 sm:space-y-6">

                        <h1 className="text-white text-[2rem] sm:text-[2.6rem] md:text-[3.4rem] lg:text-[4rem] font-extrabold leading-tight drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                            Ekotex Beach Clean Up Drive
                        </h1>
                        <p className="text-white/90 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
                            Creating cleaner shores, one step at a time. Join us as we remove waste, restore habitats,
                            and keep our coastlines thriving for future generations.
                        </p>

                    </div>
                </div>

            </div>
            {/* Stats section */}
            <section className="w-full bg-white py-14 sm:py-16 lg:py-20" id="csr-initiatives">
                <div className="max-w-6xl mx-auto px-6 sm:px-10">
                    <div className="text-center mb-10 space-y-3">
                        <p className="text-sm uppercase tracking-[0.3em] text-sky-800 font-semibold">Impact At A Glance</p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">Our beach cleanup progress</h2>
                        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">Measuring the difference we make together—every bag collected, volunteer hour, and kilometer of coastline restored.</p>
                    </div>

                    <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                        {[{
                            label: 'Volunteers Engaged',
                            value: '2,500+',
                            detail: 'Community members and partners'
                        }, {
                            label: 'Waste Removed',
                            value: '18+ tons',
                            detail: 'Plastic, glass, and debris diverted'
                        }, {
                            label: 'Coastline Covered',
                            value: '42 km',
                            detail: 'Across 9 shoreline zones'
                        },
                    {
                            label: 'Events Hosted',
                            value: '2 ',
                            detail: 'Proud to host'
                        }
                    ].map((item) => (
                            <div key={item.label} className="bg-slate-50 rounded-2xl border border-slate-100 shadow-sm px-5 py-6 sm:px-6 sm:py-7 flex flex-col items-center text-center">
                                <div className="text-sky-700 font-semibold text-sm tracking-wide">{item.label}</div>
                                <div className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">{item.value}</div>
                                <div className="mt-2 text-sm text-slate-600">{item.detail}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            <section className='max-w-6xl mx-auto px-6 sm:px-8 lg:px-0 py-12 sm:py-14'>
                <div className="text-center mb-8 sm:mb-10 space-y-2 sm:space-y-3">
                    <p className="text-sm uppercase tracking-[0.25em] text-sky-800 font-semibold">Gallery</p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">Highlights from our clean-up drives</h2>
                    <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">Snapshots from our volunteers, community partners, and on-ground efforts to keep our coastlines clean.</p>
                </div>
                <Masonry
                    items={items}
                    ease="power3.out"
                    duration={0.6}
                    stagger={0.05}
                    animateFrom="bottom"
                    scaleOnHover={true}
                    hoverScale={0.95}
                    blurToFocus={true}
                    colorShiftOnHover={false}
                />
            </section>
            {/* Video section */}
            <section className="w-full bg-slate-50 py-14 sm:py-16 lg:py-20">
                <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-0">
                    <div className="text-center mb-8 sm:mb-10 space-y-2 sm:space-y-3">
                        <p className="text-sm uppercase tracking-[0.25em] text-sky-800 font-semibold">Video</p>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">See the drive in action</h2>
                        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">A quick glimpse of our team and volunteers working together to clean the shoreline.</p>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl shadow-xl bg-slate-900/80 ring-1 ring-black/5">
                        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-white/5 pointer-events-none" aria-hidden="true" />
                        <div className="relative aspect-video">
                            <video
                                className="w-full h-full object-cover"
                                controls
                                playsInline
                                preload="metadata"
                                poster="/csr/csrHeader.png"
                            >
                                <source src="/csr/vedios.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Page
