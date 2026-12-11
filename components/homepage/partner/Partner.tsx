'use client'

import { useTranslations } from 'next-intl'

export default function Partner() {
    const t = useTranslations('partner')
    const partners = [
        { name: 'Cloudinary', logo: '/partners/cloudinary.svg' },
        { name: 'Supabase', logo: '/partners/supabase.svg' },
        { name: 'VNPAY', logo: '/partners/vnpay.svg' },
        { name: 'Google', logo: '/partners/google.svg' },
        { name: 'Amazon AWS', logo: '/partners/aws.svg' },
        { name: 'DigitalOcean', logo: '/partners/digitalocean.svg' },
        { name: 'Vercel', logo: '/partners/vercel.svg' },
        { name: 'TikTok', logo: '/partners/tiktok.svg' },
    ]

    return (
        <section className="py-12 bg-white border-t border-slate-100 overflow-hidden">
            {/* Title */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <p
                    className="text-center text-sm font-medium text-slate-500 uppercase tracking-widest"
                    data-aos="fade-up"
                >
                    {t('title')}
                </p>
            </div>

            {/* Marquee Container - Full Width */}
            <div className="relative w-full overflow-hidden">
                {/* Gradient overlays for smooth edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                {/* Scrolling track */}
                <div className="marquee-track flex gap-16 py-4 items-center">
                    {/* First set of logos */}
                    {partners.map((partner, index) => (
                        <div
                            key={`first-${index}`}
                            className="flex-shrink-0 flex items-center justify-center hover:scale-105 transition-transform duration-300 cursor-pointer px-4 opacity-85 hover:opacity-100"
                        >
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="h-10 w-auto max-w-[150px] object-contain select-none"
                            />
                        </div>
                    ))}

                    {/* Duplicate set for seamless loop */}
                    {partners.map((partner, index) => (
                        <div
                            key={`second-${index}`}
                            className="flex-shrink-0 flex items-center justify-center hover:scale-105 transition-transform duration-300 cursor-pointer px-4 opacity-85 hover:opacity-100"
                        >
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="h-10 w-auto max-w-[150px] object-contain select-none"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
                
                .marquee-track {
                    display: flex;
                    width: max-content;
                    animation: marquee 25s linear infinite;
                    will-change: transform;
                }
                
                .marquee-track:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    )
}
