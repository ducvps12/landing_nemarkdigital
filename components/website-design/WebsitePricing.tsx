'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import ContactModal from '@/components/common/modal/ContactModal'
import OrderDepositModal from '@/components/common/modal/OrderDepositModal'
import ServicePricingGrid, { PricingPackageItem } from '@/components/common/sections/ServicePricingGrid'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'
import type { WebsiteTemplate } from '@/lib/websiteData'

export default function WebsitePricing() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''
    const { settings } = useSiteSettings()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedPackageService, setSelectedPackageService] = useState('')
    const [depositTarget, setDepositTarget] = useState<WebsiteTemplate | null>(null)

    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const depositK = Math.round((settings.depositAmount || 100000) / 1000)
    const depositUsd = Math.max(1, Math.round((settings.depositAmount || 100000) / rate))
    const toUsd = (vnd: number) => `$${Math.round(vnd / rate).toLocaleString('en-US')} USD`

    const openConsultForPackage = (pkgName: string, salePrice: string) => {
        setSelectedPackageService(
            isEn ? `Web Design - ${pkgName} Plan (${salePrice})` : `Thiết kế Website - Gói ${pkgName} (${salePrice})`
        )
        setIsModalOpen(true)
    }

    const openDepositForPackage = (pkgName: string, salePrice: string) => {
        setDepositTarget({
            slug: `goi-website-${pkgName.toLowerCase()}`,
            title: isEn ? `${pkgName} Website Design Plan (${salePrice})` : `Gói Thiết Kế Website ${pkgName} (${salePrice})`,
            category: isEn ? 'Web Design' : 'Thiết kế Website',
            categoryId: 'thiet-ke-website',
            categoryLabel: isEn ? 'Business Plan' : 'Gói Doanh Nghiệp',
            subcategories: [],
            price: salePrice,
            time: isEn
                ? pkgName === 'BASIC' ? '2–3 days' : pkgName === 'PRO' ? '5–7 days' : '10–15 days'
                : pkgName === 'BASIC' ? '2-3 ngày' : pkgName === 'PRO' ? '5-7 ngày' : '10-15 ngày',
            description: isEn
                ? `Lock exclusive package slot for ${pkgName} (${salePrice}) at Nemark`
                : `Đặt cọc giữ suất ưu đãi gói Website ${pkgName} (${salePrice}) tại Nemark`,
            demoUrl: `${prefix}/dich-vu/thiet-ke-website`,
            image: '/banner/bannerwebsite.png',
            mainImages: ['/banner/bannerwebsite.png'],
            features: [],
            details: [],
            tags: [pkgName],
            rating: 5.0,
            likes: 120,
        })
    }

    const secondaryCta = isEn
        ? `Or reserve offer with $${depositUsd} deposit (PayPal / USDT / QR)`
        : `Hoặc cọc ${depositK}k giữ suất ưu đãi ngay (VietQR)`
    const primaryCta = isEn ? 'Request Free Consultation' : 'Đăng ký tư vấn ngay'

    const basicPrice = isEn ? toUsd(1_500_000) : '1.500.000 VNĐ'
    const proPrice = isEn ? toUsd(5_000_000) : '5.000.000 VNĐ'
    const premiumPrice = isEn ? toUsd(12_000_000) : '12.000.000 VNĐ'

    const packages: PricingPackageItem[] = [
        {
            name: 'BASIC',
            tier: 'basic',
            originalPrice: isEn ? toUsd(3_000_000) : '3.000.000 VNĐ',
            price: basicPrice,
            subtitle: isEn
                ? '(Ideal for startups & personal brands launching a fast, polished website)'
                : '(Dành cho doanh nghiệp mới cần website tinh gọn – chuẩn thương hiệu)',
            features: isEn
                ? [
                      '2–3 business day turnaround',
                      'Tailored from premium template kit with your branding',
                      'Automated weekly cloud backups',
                      'Unlimited global bandwidth',
                      '24/7 engineering & ticket support',
                      'CMS dashboard onboarding & training',
                      'Product / Blog publishing guide included',
                      'Foundational On-Page Technical SEO setup',
                      'Lifetime bug-fix warranty',
                      'Free 1-year .com / .net international domain',
                      'Free 1GB NVMe SSD cloud hosting',
                      'Integrated live chat & Telegram alert box',
                  ]
                : [
                      'Bàn giao trong 2–3 ngày',
                      'Sử dụng giao diện mẫu đẹp, chỉnh sửa theo thương hiệu',
                      'Backup dữ liệu hàng tuần',
                      'Băng thông không giới hạn',
                      'Hỗ trợ kỹ thuật 24/7',
                      'Hướng dẫn quản trị website',
                      'Hướng dẫn đăng bài viết / sản phẩm',
                      'Công cụ tối ưu SEO cơ bản',
                      'Bảo hành trọn đời',
                      'Tặng tên miền quốc tế .com / .net (1 năm)',
                      'Tặng hosting SSD 1GB',
                      'Tặng box chat hỗ trợ trực tuyến',
                  ],
            ctaLabel: primaryCta,
            secondaryCtaLabel: secondaryCta,
            onSelect: () => openConsultForPackage('BASIC', basicPrice),
            onSecondarySelect: () => openDepositForPackage('BASIC', basicPrice),
        },
        {
            name: 'PRO',
            tier: 'pro',
            originalPrice: isEn ? toUsd(10_000_000) : '10.000.000 VNĐ',
            price: proPrice,
            subtitle: isEn
                ? '(Built for scaling companies needing Technical SEO & modular extensibility)'
                : '(Dành cho doanh nghiệp tăng trưởng – chuẩn SEO – dễ mở rộng)',
            badge: isEn ? 'MOST POPULAR' : 'PHỔ BIẾN NHẤT',
            highlight: true,
            features: isEn
                ? [
                      '5–7 business day agile delivery',
                      'Custom-tailored layout matched closely to brand identity',
                      'High-converting UX/UI engineered for retention',
                      'Smart lead capture, quote & instant callback forms',
                      'PageSpeed optimization & On-Page SEO tuning',
                      'Pixel-perfect Mobile, Tablet & Desktop responsiveness',
                      'Weekly automated cloud backups',
                      '24/7 priority support',
                      'Advanced Schema markup + AVIF/WebP compression',
                      'Detailed admin handover documentation',
                      '10% loyalty discount on subsequent web projects',
                      'Free 1-year .com / .net domain registration',
                      'Free 2GB high-speed NVMe SSD hosting',
                  ]
                : [
                      'Bàn giao 5–7 ngày',
                      'Thiết kế website theo nhu cầu – chỉnh sửa theo brand',
                      'Giao diện pro, tối ưu trải nghiệm người dùng',
                      'Tích hợp Form liên hệ – Form báo giá',
                      'Tối ưu tốc độ & SEO Onpage',
                      'Tương thích mọi thiết bị (Mobile – Tablet – PC)',
                      'Backup dữ liệu hàng tuần',
                      'Hỗ trợ 24/7',
                      'Công cụ SEO nâng cao + tối ưu hình ảnh',
                      'Hướng dẫn quản trị chi tiết',
                      'Giảm 10% khi làm website tiếp theo',
                      'Tặng tên miền quốc tế .com / .net',
                      'Tặng hosting SSD 2GB',
                  ],
            ctaLabel: primaryCta,
            secondaryCtaLabel: secondaryCta,
            onSelect: () => openConsultForPackage('PRO', proPrice),
            onSecondarySelect: () => openDepositForPackage('PRO', proPrice),
        },
        {
            name: 'PREMIUM',
            tier: 'premium',
            originalPrice: isEn ? toUsd(15_000_000) : '15.000.000 VNĐ',
            price: premiumPrice,
            subtitle: isEn
                ? '(Flagship custom UX/UI crafted on Figma for enterprise conversion & full ownership)'
                : '(Giải pháp doanh nghiệp cao cấp – UI/UX độc bản – tối ưu chuyển đổi)',
            isDarkCard: true,
            features: isEn
                ? [
                      '10–15 day custom sprint schedule',
                      '100% bespoke Figma UI/UX design (zero pre-made templates)',
                      'Industry-specific engineering: SaaS, E-Commerce, Corporate, Real Estate',
                      'Full Technical SEO (Semantics, Schema, 85–95+ speed scores)',
                      'Automated weekly backups & staging workflow',
                      'Unmetered bandwidth & edge caching',
                      '24/7 dedicated priority engineering squad',
                      'Admin mastery & workflow training included',
                      'Conversion suite (smart popups, CTAs, GA4 funnels)',
                      'Lifetime maintenance warranty on shipped code',
                      'Free 3–5GB NVMe Cloud Hosting (Year 1)',
                      'Free 1 international .com / .net domain',
                      'Integrated multi-channel Telegram & live support widget',
                  ]
                : [
                      'Bàn giao trong 10–15 ngày',
                      'Thiết kế UI/UX riêng trên Figma (không dùng template)',
                      'Xây website theo ngành: dịch vụ – bán hàng – công ty – bất động sản…',
                      'Tối ưu SEO Technical (heading, schema, tốc độ 85–95)',
                      'Backup dữ liệu hàng tuần',
                      'Băng thông không giới hạn',
                      'Hỗ trợ 24/7 + đội kỹ thuật ưu tiên',
                      'Hướng dẫn quản trị chi tiết',
                      'Công cụ tối ưu chuyển đổi (CTA, form, popup, tracking)',
                      'Bảo hành trọn đời',
                      'Tặng hosting 3–5GB (giá trị 3.000.000–3.500.000/năm)',
                      'Tặng 1 tên miền quốc tế .com / .net',
                      'Tặng box chat chuyên nghiệp',
                  ],
            ctaLabel: primaryCta,
            secondaryCtaLabel: secondaryCta,
            onSelect: () => openConsultForPackage('PREMIUM', premiumPrice),
            onSecondarySelect: () => openDepositForPackage('PREMIUM', premiumPrice),
        },
    ]

    return (
        <>
            <ServicePricingGrid
                id="pricing"
                backgroundVariant="website-gradient"
                title={isEn ? 'WEBSITE DESIGN PACKAGES' : 'BẢNG GIÁ THIẾT KẾ WEBSITE'}
                subtitle={isEn ? '100% Satisfaction Money-Back Guarantee' : 'Hoàn Tiền 100% Nếu Bạn Không Hài Lòng'}
                packages={packages}
            />

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultService={selectedPackageService}
                onOpenDeposit={(svcLabel) => {
                    setIsModalOpen(false)
                    const label = svcLabel || selectedPackageService || (isEn ? 'Nemark Web Design Plan' : 'Gói Website Nemark')
                    setDepositTarget({
                        slug: 'goi-website-tu-van',
                        title: label,
                        category: isEn ? 'Web Design' : 'Thiết kế Website',
                        categoryId: 'thiet-ke-website',
                        categoryLabel: isEn ? 'Business Plan' : 'Gói Doanh Nghiệp',
                        subcategories: [],
                        price: isEn ? 'Custom Plan' : 'Theo gói chọn',
                        time: isEn ? '3 – 10 days' : '3 - 10 ngày',
                        description: isEn ? `Reserve slot for ${label} at Nemark` : `Đặt cọc giữ suất ưu đãi ${label} tại Nemark`,
                        demoUrl: `${prefix}/dich-vu/thiet-ke-website`,
                        image: '/banner/bannerwebsite.png',
                        mainImages: ['/banner/bannerwebsite.png'],
                        features: [],
                        details: [],
                        tags: ['Website'],
                        rating: 5.0,
                        likes: 120,
                    })
                }}
            />

            <OrderDepositModal
                isOpen={!!depositTarget}
                onClose={() => setDepositTarget(null)}
                template={depositTarget}
            />
        </>
    )
}
