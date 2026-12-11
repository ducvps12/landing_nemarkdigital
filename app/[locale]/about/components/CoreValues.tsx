'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'
import { ShieldCheck, Zap, Eye, Globe2 } from 'lucide-react'

const EN_VALUES = [
    {
        title: 'Integrity & Full Ownership',
        description: 'Clean source code, transparent pricing, and 100% IP handover to your organization with zero hidden lock-in.',
        icon: ShieldCheck,
    },
    {
        title: 'Speed & Core Web Vitals',
        description: 'Every site is engineered for sub-second response times, green Google Lighthouse scores, and global CDN efficiency.',
        icon: Zap,
    },
    {
        title: 'Radical Transparency',
        description: 'Milestone-based sprints, real-time analytics dashboards, and direct Telegram access (@cloudfy07) with lead engineers.',
        icon: Eye,
    },
    {
        title: 'Built for Global Scale',
        description: 'Multilingual hreflang routing, PayPal/USDT/Bank settlement flows, and resilient cloud deployment ready for international users.',
        icon: Globe2,
    },
]

export default function CoreValues() {
    const locale = useLocale()
    const isEn = locale === 'en'

    return (
        <section className="w-full py-12 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-20 max-w-6xl">
                <div className="text-center mb-8" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary uppercase leading-tight tracking-tight mb-3">
                        {isEn ? 'Core Engineering Values' : 'Giá Trị Cốt Lõi'}
                    </h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
                </div>

                {isEn ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up" data-aos-delay="100">
                        {EN_VALUES.map((val) => {
                            const Icon = val.icon
                            return (
                                <div key={val.title} className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:border-primary/40 hover:shadow-xl transition-all">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-4">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">{val.title}</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div className="relative w-full aspect-[16/9] max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white" data-aos="fade-up" data-aos-delay="100">
                        <Image
                            src="/images/corevalues.png"
                            alt="Giá trị cốt lõi NEMARK"
                            fill
                            className="object-contain p-2"
                            priority
                        />
                    </div>
                )}
            </div>
        </section>
    )
}
