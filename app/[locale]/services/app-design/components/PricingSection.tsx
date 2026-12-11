'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import ContactModal from '@/components/common/modal/ContactModal'
import OrderDepositModal from '@/components/common/modal/OrderDepositModal'
import ServicePricingGrid, { PricingPackageItem } from '@/components/common/sections/ServicePricingGrid'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'
import type { WebsiteTemplate } from '@/lib/websiteData'

export default function PricingSection() {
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
    const toUsdFrom = (vnd: number) => `From $${Math.round(vnd / rate).toLocaleString('en-US')} USD`

    const openConsultForPackage = (pkgName: string, priceLabel: string) => {
        setSelectedPackageService(
            isEn ? `Mobile App Development - ${pkgName} (${priceLabel})` : `Thiết kế App Mobile - Gói ${pkgName} (${priceLabel})`
        )
        setIsModalOpen(true)
    }

    const openDepositForPackage = (pkgName: string, priceLabel: string) => {
        setDepositTarget({
            slug: `goi-app-${pkgName.toLowerCase()}`,
            title: isEn ? `Mobile App ${pkgName} Package (${priceLabel})` : `Gói Thiết Kế App ${pkgName} (${priceLabel})`,
            category: isEn ? 'Mobile App Development' : 'Thiết kế App Mobile',
            categoryId: 'app-design',
            categoryLabel: isEn ? 'Mobile App Plan' : 'Gói App Doanh Nghiệp',
            subcategories: [],
            price: priceLabel,
            time: isEn
                ? pkgName === 'BASIC' ? '~4 weeks' : pkgName === 'PRO' ? '6–8 weeks' : '10–14 weeks'
                : pkgName === 'BASIC' ? '~4 tuần' : pkgName === 'PRO' ? '6–8 tuần' : '10–14 tuần',
            description: isEn
                ? `Reserve discovery sprint & wireframing slot for ${pkgName} App at Nemark`
                : `Đặt cọc giữ suất khảo sát & thiết kế Wireframe gói App ${pkgName} tại Nemark`,
            demoUrl: `${prefix}/services/app-design`,
            image: '/apps/app-banking-finance.png',
            mainImages: ['/apps/app-banking-finance.png'],
            features: [],
            details: [],
            tags: ['iOS', 'Android', pkgName],
            rating: 5.0,
            likes: 150,
        })
    }

    const primaryCta = isEn ? 'Request Free Consultation' : 'Đăng ký tư vấn ngay'
    const secondaryCta = isEn
        ? `Or reserve sprint slot ($${depositUsd} Deposit)`
        : `Hoặc cọc ${depositK}k giữ lịch khảo sát UI/UX (VietQR)`

    const basicPrice = isEn ? toUsdFrom(25_000_000) : '> 25.000.000 VNĐ'
    const proPrice = isEn ? toUsdFrom(50_000_000) : '> 50.000.000 VNĐ'
    const premiumPrice = isEn ? toUsdFrom(85_000_000) : '> 85.000.000 VNĐ'

    const packages: PricingPackageItem[] = [
        {
            name: 'BASIC',
            tier: 'basic',
            price: basicPrice,
            subtitle: isEn
                ? '(For service showcases, branded catalogues & lean MVP validation)'
                : '(Dành cho khách cần App giới thiệu dịch vụ, Catalogue sản phẩm)',
            features: isEn
                ? [
                      '~4 weeks milestone delivery',
                      'Single-platform build: iOS or Android',
                      'Curated UX/UI layout library customization',
                      'Up to 05 core screen workflows',
                      'Standard user registration & login flows',
                      'Static / Offline-cached catalog architecture',
                      'Lightweight source bundle with instant startup',
                      '1-month post-launch technical warranty',
                      'Initial App Store / Google Play asset seeding',
                  ]
                : [
                      'Bàn giao trong ~4 tuần',
                      'Triển khai trên 1 nền tảng: iOS hoặc Android',
                      'Thiết kế UI/UX dựa trên thư viện mẫu chuẩn',
                      'Giới hạn tối đa 05 màn hình chức năng',
                      'Tính năng đăng nhập / đăng ký cơ bản',
                      'App dùng dữ liệu tĩnh / Offline',
                      'Tối ưu mã nguồn nhẹ, khởi động nhanh',
                      'Bảo trì kỹ thuật 01 tháng sau bàn giao',
                      'Hỗ trợ nạp nội dung lần đầu',
                  ],
            ctaLabel: primaryCta,
            secondaryCtaLabel: secondaryCta,
            onSelect: () => openConsultForPackage('BASIC', basicPrice),
            onSecondarySelect: () => openDepositForPackage('BASIC', basicPrice),
        },
        {
            name: 'PRO',
            tier: 'pro',
            price: proPrice,
            subtitle: isEn
                ? '(For retail storefronts, booking services & customer loyalty apps)'
                : '(Dành cho doanh nghiệp bán hàng, booking, membership)',
            badge: isEn ? 'MOST POPULAR' : 'PHỔ BIẾN NHẤT',
            highlight: true,
            features: isEn
                ? [
                      '6–8 weeks agile sprint delivery',
                      'Cross-platform shipping: iOS & Android simultaneously',
                      'Custom UI/UX design tailored to your brand kit',
                      'Synced Admin CMS for inventory & order ops',
                      'Payment gateway & social login API integrations',
                      'Automated Push Notification campaign engine',
                      'Role-based access control (Customer, VIP, Reseller)',
                      '3-month dedicated post-launch maintenance',
                      'Real-time operational metrics dashboard',
                  ]
                : [
                      'Bàn giao trong 6 – 8 tuần',
                      'Triển khai Đa nền tảng: cả iOS & Android',
                      'Thiết kế UI/UX Custom riêng theo yêu cầu',
                      'Có trang quản trị (CMS): Quản lý sản phẩm, đơn hàng',
                      'Tích hợp API: Thanh toán, đăng nhập MXH',
                      'Hệ thống thông báo đẩy (Push Notification)',
                      'Phân quyền người dùng (Khách, VIP, CTV)',
                      'Bảo trì chuyên sâu 03 tháng',
                      'Tích hợp báo cáo hiệu quả hoạt động',
                  ],
            ctaLabel: primaryCta,
            secondaryCtaLabel: secondaryCta,
            onSelect: () => openConsultForPackage('PRO', proPrice),
            onSecondarySelect: () => openDepositForPackage('PRO', proPrice),
        },
        {
            name: 'PREMIUM',
            tier: 'premium',
            price: premiumPrice,
            subtitle: isEn
                ? '(For marketplaces, multi-branch retail chains & automated ecosystems)'
                : '(Dành cho Sàn TMĐT, Chuỗi lớn cần hệ thống vận hành tự động)',
            isDarkCard: true,
            features: isEn
                ? [
                      '10–14 weeks full enterprise product cycle',
                      'Bespoke UX research, User Journey & Figma system',
                      'Automated warehouse, order & settlement engine',
                      'Loyalty wallets, promo vouchers & payment webhooks',
                      'Behavior-triggered hyper-personalized notifications',
                      'Executive Super Dashboard with live telemetry',
                      '2FA authentication, SSL & high-concurrency scaling',
                      '6-month SLA warranty + 24/7 rapid-response engineering',
                      'In-app behavioral analytics & heatmap telemetry',
                  ]
                : [
                      'Bàn giao trong 10 – 14 tuần',
                      'Full UI/UX Custom: Nghiên cứu User Journey',
                      'Hệ thống quản lý: Kho hàng, đơn hàng, doanh thu tự động',
                      'Tích hợp nâng cao: Mã giảm giá, Tích điểm, Ví điện tử',
                      'Cá nhân hóa: Thông báo theo hành vi khách',
                      'Super Dashboard: Báo cáo thời gian thực',
                      'Bảo mật 2FA, SSL & Tối ưu chịu tải lớn',
                      'Bảo trì 06 tháng + Hỗ trợ 2h (24/7)',
                      'Tích hợp phân tích hành vi (Heatmap)',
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
                backgroundVariant="clean-light"
                eyebrow={isEn ? 'Full Source Code Ownership' : 'Bàn giao 100% Source Code'}
                title={isEn ? 'MOBILE APP DEVELOPMENT PACKAGES' : 'BẢNG GIÁ THIẾT KẾ APP'}
                subtitle={
                    isEn
                        ? 'App Store & Google Play Deployment Guarantee'
                        : 'Cam kết đồng hành duyệt App Store & CH Play trọn gói'
                }
                packages={packages}
            />

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultService={selectedPackageService}
                onOpenDeposit={(svcLabel) => {
                    setIsModalOpen(false)
                    openDepositForPackage('PRO', svcLabel || proPrice)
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
