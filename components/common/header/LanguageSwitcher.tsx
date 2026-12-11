'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

export default function LanguageSwitcher() {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()

    const switchLocale = (newLocale: string) => {
        if (newLocale === locale) return
        router.replace(pathname, { locale: newLocale as 'vi' | 'en' })
    }

    return (
        <div className="flex items-center gap-0.5 sm:gap-1 bg-gray-100 rounded-full p-0.5 shrink-0">
            {routing.locales.map((loc) => (
                <button
                    key={loc}
                    type="button"
                    onClick={() => switchLocale(loc)}
                    className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${locale === loc
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-gray-500 hover:text-primary'
                        }`}
                >
                    {loc === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN'}
                </button>
            ))}
        </div>
    )
}

