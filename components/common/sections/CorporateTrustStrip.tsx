'use client'

import { ShieldCheck } from 'lucide-react'

export interface TrustStat {
    value: string
    label: string
}

interface CorporateTrustStripProps {
    stats: TrustStat[]
    theme?: 'light' | 'dark'
    badgeText?: string
}

/**
 * Unified enterprise trust metrics bar replacing placeholder avatar stacks.
 */
export default function CorporateTrustStrip({
    stats,
    theme = 'light',
    badgeText = 'Được doanh nghiệp tin chọn',
}: CorporateTrustStripProps) {
    const isDark = theme === 'dark'

    return (
        <div className="flex flex-wrap items-center gap-4 pt-2">
            <div
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold border ${
                    isDark
                        ? 'bg-white/10 border-white/20 text-white'
                        : 'bg-blue-50 border-blue-200/80 text-primary-dark'
                }`}
            >
                <ShieldCheck className={`w-4 h-4 ${isDark ? 'text-amber-300' : 'text-primary'}`} />
                <span>{badgeText}</span>
            </div>

            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className={`flex items-baseline gap-1.5 text-sm ${
                        isDark ? 'text-slate-200' : 'text-slate-600'
                    }`}
                >
                    <span className={`font-extrabold text-base sm:text-lg ${isDark ? 'text-amber-300' : 'text-primary-dark'}`}>
                        {stat.value}
                    </span>
                    <span>{stat.label}</span>
                </div>
            ))}
        </div>
    )
}
