'use client'

import { Building2, BriefcaseBusiness, ShieldCheck, Check, ArrowRight, Sparkles, LucideIcon } from 'lucide-react'

export type PricingTierVariant = 'basic' | 'pro' | 'premium'

export interface PricingPackageItem {
    name: string
    tier: PricingTierVariant
    originalPrice?: string
    price: string
    subtitle: string
    badge?: string
    features: string[]
    highlight?: boolean
    isDarkCard?: boolean
    ctaLabel: string
    secondaryCtaLabel?: string
    onSelect: () => void
    onSecondarySelect?: () => void
}

interface ServicePricingGridProps {
    id?: string
    title: string
    subtitle?: string
    eyebrow?: string
    packages: PricingPackageItem[]
    backgroundVariant?: 'website-gradient' | 'clean-light'
}

const TIER_VISUALS: Record<PricingTierVariant, { Icon: LucideIcon; wrapperClass: string }> = {
    basic: {
        Icon: Building2,
        wrapperClass: 'bg-slate-900 text-white ring-4 ring-blue-50',
    },
    pro: {
        Icon: BriefcaseBusiness,
        wrapperClass: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white ring-4 ring-blue-100',
    },
    premium: {
        Icon: ShieldCheck,
        wrapperClass: 'bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 ring-4 ring-white/15',
    },
}

/**
 * Shared corporate 3-tier pricing card grid reused across Web Design and Mobile App Design pages.
 */
export default function ServicePricingGrid({
    id = 'pricing',
    title,
    subtitle,
    eyebrow,
    packages,
    backgroundVariant = 'clean-light',
}: ServicePricingGridProps) {
    const isSoftGradient = backgroundVariant === 'website-gradient'

    return (
        <section
            id={id}
            className={`py-16 lg:py-24 relative overflow-hidden ${isSoftGradient ? '' : 'bg-slate-50/70'}`}
        >
            {isSoftGradient && (
                <>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-light/30 via-blue-50 to-primary-light/20" />
                    <div className="absolute inset-0 opacity-30">
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#4988C4_1px,transparent_1px)] [background-size:40px_40px]" />
                    </div>
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
                </>
            )}

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-14 lg:mb-16" data-aos="fade-up">
                    {eyebrow && (
                        <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-primary-dark text-xs font-bold uppercase tracking-wider mb-4">
                            {eyebrow}
                        </span>
                    )}
                    <div className="flex items-center justify-center gap-4 mb-4">
                        <div className="h-px w-12 sm:w-16 bg-primary" />
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary-dark uppercase">
                            {title}
                        </h2>
                        <div className="h-px w-12 sm:w-16 bg-primary" />
                    </div>
                    {subtitle && (
                        <p className="text-lg md:text-xl text-accent font-semibold italic">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8 lg:gap-6 items-stretch">
                    {packages.map((pkg, index) => {
                        const { Icon, wrapperClass } = TIER_VISUALS[pkg.tier]
                        const isDark = pkg.isDarkCard ?? pkg.tier === 'premium'

                        return (
                            <div
                                key={pkg.name}
                                className={`relative rounded-2xl transition-all duration-300 flex flex-col border-2 ${
                                    isDark
                                        ? 'bg-primary-dark border-primary-dark text-white'
                                        : 'bg-white border-primary text-slate-900'
                                } ${
                                    pkg.highlight
                                        ? 'shadow-2xl md:scale-105 md:-mt-4 md:mb-4'
                                        : 'shadow-lg hover:shadow-xl'
                                }`}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                {pkg.badge && (
                                    <div className="absolute -top-0 -right-0 z-10">
                                        <div className="relative">
                                            <div className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-tl-2xl rounded-br-2xl shadow-lg uppercase">
                                                {pkg.badge}
                                            </div>
                                            <div className="absolute top-0 left-0 w-0 h-0 border-t-[20px] border-t-primary-dark border-r-[20px] border-r-transparent -ml-5" />
                                        </div>
                                    </div>
                                )}

                                <div className="p-7 sm:p-8 flex-1 flex flex-col">
                                    {/* Shared Corporate Icon Badge */}
                                    <div className="flex justify-center mb-6">
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${wrapperClass}`}>
                                            <Icon className="w-8 h-8 stroke-[1.8]" aria-hidden="true" />
                                        </div>
                                    </div>

                                    {/* Name & Price */}
                                    <div className="text-center mb-6">
                                        <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                                            {pkg.name}
                                        </h3>
                                        <div className="mb-3">
                                            {pkg.originalPrice && (
                                                <p className={`text-base line-through ${isDark ? 'text-white/60' : 'text-gray-400'}`}>
                                                    {pkg.originalPrice}
                                                </p>
                                            )}
                                            <p className={`text-2xl font-bold ${isDark ? 'text-amber-400' : 'text-red-500'}`}>
                                                {pkg.price}
                                            </p>
                                            <div className="w-24 h-1 bg-primary mx-auto mt-2" />
                                        </div>
                                        <p className={`text-sm italic ${isDark ? 'text-primary-light' : 'text-slate-600'}`}>
                                            {pkg.subtitle}
                                        </p>
                                    </div>

                                    {/* Features */}
                                    <ul className="space-y-3 mb-8 flex-1">
                                        {pkg.features.map((feature, fIndex) => (
                                            <li key={fIndex} className="flex items-start gap-3">
                                                <span
                                                    className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                                                        isDark ? 'bg-amber-400 text-slate-950' : 'bg-red-500 text-white'
                                                    }`}
                                                >
                                                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                                </span>
                                                <span className={`text-sm leading-relaxed ${isDark ? 'text-white' : 'text-slate-800'}`}>
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA Buttons */}
                                    <div className="space-y-2.5 mt-auto">
                                        <button
                                            type="button"
                                            onClick={pkg.onSelect}
                                            className={`flex items-center justify-center gap-2 w-full py-3.5 text-center font-bold rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer ${
                                                isDark
                                                    ? 'bg-white hover:bg-slate-100 text-primary-dark'
                                                    : 'bg-primary hover:bg-primary-dark text-white'
                                            }`}
                                        >
                                            <span>{pkg.ctaLabel}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>

                                        {pkg.secondaryCtaLabel && pkg.onSecondarySelect && (
                                            <button
                                                type="button"
                                                onClick={pkg.onSecondarySelect}
                                                className={`flex items-center justify-center gap-1.5 w-full py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                                                    isDark
                                                        ? 'text-amber-300 hover:bg-white/10'
                                                        : 'text-emerald-700 hover:bg-emerald-50'
                                                }`}
                                            >
                                                <Sparkles className="w-3.5 h-3.5" />
                                                <span>{pkg.secondaryCtaLabel}</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
