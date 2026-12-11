'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { PublicSiteSettings } from '@/lib/services/site-settings'

const fallbackPublicSettings: PublicSiteSettings = {
    companyName: 'Nemark Digital Solutions',
    hotline: '0566 229 321',
    zaloPhone: '0566 229 321',
    supportEmail: 'support@nemarkdigital.com',
    telegramBotUsername: '@cloudfy07',
    facebookUrl: 'https://www.facebook.com',
    tiktokUrl: '',
    youtubeUrl: '',
    bankId: 'ACB',
    bankName: 'ACB (Ngân Hàng TMCP Á Châu)',
    bankAccountNo: '24488671',
    bankAccountName: 'MAI XUAN ANH',
    binanceUsdtAddress: 'TYyTFMozHeEbHoj1uHUh5NYUC95nhFLnp8',
    binanceNetwork: 'TRX Tron (TRC20)',
    paypalReceiverEmail: 'mtienduc@gmail.com',
    vndExchangeRate: 25400,
    depositAmount: 100000,
    siteTitle: 'Nemark - Thiết Kế Website & Giải Pháp Công Nghệ Số',
    siteDescription: 'Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, SEO, App Mobile cho doanh nghiệp.',
    promoBannerEnabled: true,
    promoBannerText: 'Ưu đãi tháng này: Tặng Domain + Hosting 1 năm & Hoàn 100% cọc giữ mẫu khi ký hợp đồng',
    statsClients: '16,868+',
    statsWebsites: '860+',
    statsExperience: '6+',
    statsVps: '5,000+',
    statsSystems: '500+',
    statsSatisfaction: '98%',
    enableCoursesModule: false,
    pricingQuickStart: '3.900.000 ₫',
    pricingCustom: '8.900.000 ₫',
    pricingSource: '1.990.000 ₫',
    smtpEnabled: false,
}

interface SiteSettingsContextValue {
    settings: PublicSiteSettings
    refreshSettings: () => Promise<void>
}

const SiteSettingsContext = createContext<SiteSettingsContextValue>({
    settings: fallbackPublicSettings,
    refreshSettings: async () => {},
})

export function SiteSettingsProvider({
    initialSettings,
    children,
}: {
    initialSettings?: PublicSiteSettings
    children: React.ReactNode
}) {
    const [settings, setSettings] = useState<PublicSiteSettings>(initialSettings || fallbackPublicSettings)

    const refreshSettings = useCallback(async () => {
        try {
            const res = await fetch('/api/public/settings', { cache: 'no-store' })
            if (res.ok) {
                const json = await res.json()
                if (json.data) {
                    setSettings(json.data)
                }
            }
        } catch {
            // Keep existing settings on transient fetch failure
        }
    }, [])

    useEffect(() => {
        if (!initialSettings) {
            refreshSettings()
        }
    }, [initialSettings, refreshSettings])

    return (
        <SiteSettingsContext.Provider value={{ settings, refreshSettings }}>
            {children}
        </SiteSettingsContext.Provider>
    )
}

export function useSiteSettings() {
    return useContext(SiteSettingsContext)
}
