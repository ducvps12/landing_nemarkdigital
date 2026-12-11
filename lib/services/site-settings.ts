import { getAllOptions, Option } from '@/lib/db/options'

export interface PublicSiteSettings {
    companyName: string
    hotline: string
    zaloPhone: string
    supportEmail: string
    telegramBotUsername: string
    facebookUrl: string
    tiktokUrl: string
    youtubeUrl: string
    bankId: string
    bankName: string
    bankAccountNo: string
    bankAccountName: string
    binanceUsdtAddress: string
    binanceNetwork: string
    paypalReceiverEmail: string
    vndExchangeRate: number
    depositAmount: number
    siteTitle: string
    siteDescription: string
    promoBannerEnabled: boolean
    promoBannerText: string
    statsClients: string
    statsWebsites: string
    statsExperience: string
    statsVps: string
    statsSystems: string
    statsSatisfaction: string
    enableCoursesModule: boolean
    pricingQuickStart: string
    pricingCustom: string
    pricingSource: string
    smtpEnabled: boolean
}

export interface SiteSettings extends PublicSiteSettings {
    telegramBotToken: string
    adminTelegramId: string
    bankApiToken: string
    bankApiUrl: string
    smtpHost: string
    smtpPort: number
    smtpSecure: boolean
    smtpUser: string
    smtpPass: string
    smtpFromName: string
    smtpFromEmail: string
}

export const defaultSystemOptionDefinitions = [
    // 1. BANKING & VIETQR
    { option_code: 'BANK_ID', option_value: 'ACB', description: 'Mã ngân hàng VietQR (ACB, MB, VCB, TCB...)' },
    { option_code: 'BANK_NAME', option_value: 'ACB (Ngân Hàng TMCP Á Châu)', description: 'Tên hiển thị của ngân hàng' },
    { option_code: 'BANK_ACCOUNT_NO', option_value: '24488671', description: 'Số tài khoản thụ hưởng chính thức' },
    { option_code: 'BANK_ACCOUNT_NAME', option_value: 'MAI XUAN ANH', description: 'Tên chủ tài khoản ngân hàng (Không dấu)' },
    { option_code: 'BANK_API_TOKEN', option_value: '', description: 'Token API SieuthiCode kiểm tra biến động số dư' },
    { option_code: 'BANK_API_URL', option_value: '', description: 'URL API SieuthiCode' },
    { option_code: 'VND_EXCHANGE_RATE', option_value: '25400', description: 'Tỷ giá quy đổi USD sang VND' },
    { option_code: 'DEPOSIT_AMOUNT', option_value: '100000', description: 'Số tiền đặt cọc giữ mẫu mặc định (VNĐ)' },

    // 2. CRYPTO & BINANCE USDT
    { option_code: 'BINANCE_USDT_ADDRESS', option_value: 'TYyTFMozHeEbHoj1uHUh5NYUC95nhFLnp8', description: 'Địa chỉ ví USDT nạp tiền' },
    { option_code: 'BINANCE_NETWORK', option_value: 'TRX Tron (TRC20)', description: 'Mạng lưới chuyển USDT' },

    // 3. PAYPAL
    { option_code: 'PAYPAL_RECEIVER_EMAIL', option_value: 'mtienduc@gmail.com', description: 'Email tài khoản PayPal nhận thanh toán quốc tế' },

    // 4. CONTACTS, BRANDING & SOCIALS
    { option_code: 'COMPANY_NAME', option_value: 'Nemark Digital Solutions', description: 'Tên công ty / thương hiệu' },
    { option_code: 'HOTLINE', option_value: '0566 229 321', description: 'Hotline tư vấn hỗ trợ 24/7' },
    { option_code: 'ZALO_PHONE', option_value: '0566 229 321', description: 'Số điện thoại Zalo tư vấn' },
    { option_code: 'SUPPORT_EMAIL', option_value: 'support@nemarkdigital.com', description: 'Email tiếp nhận liên hệ' },
    { option_code: 'TELEGRAM_BOT_USERNAME', option_value: '@cloudfy07', description: 'Username Telegram tiếp nhận lead' },
    { option_code: 'FACEBOOK_URL', option_value: 'https://www.facebook.com', description: 'Link Fanpage Facebook chính thức' },
    { option_code: 'TIKTOK_URL', option_value: 'https://www.tiktok.com', description: 'Link kênh TikTok chính thức' },
    { option_code: 'YOUTUBE_URL', option_value: 'https://www.youtube.com', description: 'Link kênh YouTube chính thức' },

    // 5. TELEGRAM ALERTS
    { option_code: 'TELEGRAM_BOT_TOKEN', option_value: '', description: 'Token bot Telegram gửi thông báo' },
    { option_code: 'ADMIN_TELEGRAM_ID', option_value: '', description: 'Chat ID Telegram của Admin nhận alert' },

    // 6. SEO, STATS, PRICING & MODULES
    { option_code: 'SITE_TITLE', option_value: 'Nemark - Thiết Kế Website & Giải Pháp Công Nghệ Số', description: 'Tiêu đề website SEO mặc định' },
    { option_code: 'SITE_DESCRIPTION', option_value: 'Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, SEO, App Mobile cho doanh nghiệp.', description: 'Mô tả meta SEO website' },
    { option_code: 'PROMO_BANNER_ENABLED', option_value: 'true', description: 'Bật/Tắt thanh thông báo ưu đãi đầu trang (true/false)' },
    { option_code: 'PROMO_BANNER_TEXT', option_value: 'Ưu đãi tháng này: Tặng Hosting + Tên miền .COM & hoàn 100% cọc 100k khi chốt dự án', description: 'Nội dung thanh thông báo ưu đãi' },
    { option_code: 'STATS_CLIENTS', option_value: '16,868+', description: 'Số liệu Khách hàng trên trang chủ' },
    { option_code: 'STATS_WEBSITES', option_value: '860+', description: 'Số liệu Website/App đã triển khai' },
    { option_code: 'STATS_EXPERIENCE', option_value: '6+', description: 'Số năm kinh nghiệm' },
    { option_code: 'STATS_VPS', option_value: '5,000+', description: 'Số lượng VPS / Proxy vận hành' },
    { option_code: 'STATS_SYSTEMS', option_value: '500+', description: 'Số hệ thống doanh nghiệp' },
    { option_code: 'STATS_SATISFACTION', option_value: '98%', description: 'Tỷ lệ hài lòng đối tác' },
    { option_code: 'ENABLE_COURSES_MODULE', option_value: 'false', description: 'Bật/Tắt module Khóa học LMS (true/false)' },
    { option_code: 'PRICING_QUICK_START', option_value: '3.900.000 ₫', description: 'Giá gói Website triển khai nhanh theo mẫu' },
    { option_code: 'PRICING_CUSTOM', option_value: '8.900.000 ₫', description: 'Giá gói Thiết kế may đo theo yêu cầu' },
    { option_code: 'PRICING_SOURCE', option_value: '1.990.000 ₫', description: 'Giá tham khảo gói Bàn giao Full Source Code' },

    // 7. EMAIL SMTP
    { option_code: 'SMTP_ENABLED', option_value: 'false', description: 'Bật/Tắt gửi email thông báo qua SMTP (true/false)' },
    { option_code: 'SMTP_HOST', option_value: 'smtp.gmail.com', description: 'Máy chủ SMTP (VD: smtp.gmail.com)' },
    { option_code: 'SMTP_PORT', option_value: '465', description: 'Cổng SMTP (465 SSL hoặc 587 TLS)' },
    { option_code: 'SMTP_SECURE', option_value: 'true', description: 'Dùng SSL trực tiếp cổng 465 (true/false)' },
    { option_code: 'SMTP_USER', option_value: '', description: 'Email đăng nhập SMTP' },
    { option_code: 'SMTP_PASS', option_value: '', description: 'Mật khẩu ứng dụng (App Password) SMTP' },
    { option_code: 'SMTP_FROM_NAME', option_value: 'Nemark Digital Solutions', description: 'Tên hiển thị khi gửi Email' },
    { option_code: 'SMTP_FROM_EMAIL', option_value: '', description: 'Địa chỉ Email người gửi' },
]

export const defaultPublicSettings: PublicSiteSettings = {
    companyName: 'Nemark Digital Solutions',
    hotline: '0566 229 321',
    zaloPhone: '0566 229 321',
    supportEmail: 'support@nemarkdigital.com',
    telegramBotUsername: '@cloudfy07',
    facebookUrl: 'https://zalo.me/0566229321',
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
    promoBannerText: 'Ưu đãi đặc biệt: Tặng Domain + Hosting 1 năm & Hoàn 100% cọc giữ mẫu khi ký hợp đồng',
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

let cachedSettings: { data: SiteSettings; expiresAt: number } | null = null
const CACHE_TTL_MS = 15_000

export function invalidateSiteSettingsCache() {
    cachedSettings = null
}

function mapOptionsToSettings(options: Option[]): SiteSettings {
    const map: Record<string, string> = {}
    for (const opt of options) {
        if (opt.option_code) {
            map[opt.option_code] = opt.option_value ?? ''
        }
    }

    const pick = (key: string, fallback: string) => {
        const val = map[key]
        return val !== undefined && val !== '' ? val : fallback
    }

    const bankId = pick('BANK_ID', process.env.VNBANK_BANK_ID || defaultPublicSettings.bankId)
    const bankName = pick('BANK_NAME', process.env.VNBANK_BANK_NAME || defaultPublicSettings.bankName)
    const bankAccountNo = pick('BANK_ACCOUNT_NO', process.env.VNBANK_ACCOUNT_NO || defaultPublicSettings.bankAccountNo)
    const bankAccountName = pick('BANK_ACCOUNT_NAME', process.env.VNBANK_ACCOUNT_NAME || defaultPublicSettings.bankAccountName)
    const bankApiToken = pick('BANK_API_TOKEN', process.env.VNBANK_API_TOKEN || '')
    const defaultSeg = bankId.toUpperCase() === 'MB' ? 'historyapimbbank' : 'historyapiacb'
    const bankApiUrl = pick('BANK_API_URL', process.env.VNBANK_API_URL || (bankApiToken ? `https://api.sieuthicode.net/${defaultSeg}/${bankApiToken}` : ''))

    return {
        companyName: pick('COMPANY_NAME', defaultPublicSettings.companyName),
        hotline: pick('HOTLINE', defaultPublicSettings.hotline),
        zaloPhone: pick('ZALO_PHONE', defaultPublicSettings.zaloPhone),
        supportEmail: pick('SUPPORT_EMAIL', process.env.ADMIN_NOTIFICATION_EMAIL || defaultPublicSettings.supportEmail),
        telegramBotUsername: pick('TELEGRAM_BOT_USERNAME', defaultPublicSettings.telegramBotUsername),
        facebookUrl: pick('FACEBOOK_URL', defaultPublicSettings.facebookUrl),
        tiktokUrl: pick('TIKTOK_URL', defaultPublicSettings.tiktokUrl),
        youtubeUrl: pick('YOUTUBE_URL', defaultPublicSettings.youtubeUrl),
        bankId,
        bankName,
        bankAccountNo,
        bankAccountName,
        binanceUsdtAddress: pick('BINANCE_USDT_ADDRESS', process.env.BINANCE_USDT_ADDRESS || defaultPublicSettings.binanceUsdtAddress),
        binanceNetwork: pick('BINANCE_NETWORK', process.env.BINANCE_NETWORK || defaultPublicSettings.binanceNetwork),
        paypalReceiverEmail: pick('PAYPAL_RECEIVER_EMAIL', process.env.PAYPAL_RECEIVER_EMAIL || defaultPublicSettings.paypalReceiverEmail),
        vndExchangeRate: Number(pick('VND_EXCHANGE_RATE', process.env.VND_EXCHANGE_RATE || String(defaultPublicSettings.vndExchangeRate))) || 25400,
        depositAmount: Number(pick('DEPOSIT_AMOUNT', String(defaultPublicSettings.depositAmount))) || 100000,
        siteTitle: pick('SITE_TITLE', defaultPublicSettings.siteTitle),
        siteDescription: pick('SITE_DESCRIPTION', defaultPublicSettings.siteDescription),
        promoBannerEnabled: pick('PROMO_BANNER_ENABLED', 'true').toLowerCase() === 'true',
        promoBannerText: pick('PROMO_BANNER_TEXT', defaultPublicSettings.promoBannerText),
        statsClients: pick('STATS_CLIENTS', defaultPublicSettings.statsClients),
        statsWebsites: pick('STATS_WEBSITES', defaultPublicSettings.statsWebsites),
        statsExperience: pick('STATS_EXPERIENCE', defaultPublicSettings.statsExperience),
        statsVps: pick('STATS_VPS', defaultPublicSettings.statsVps),
        statsSystems: pick('STATS_SYSTEMS', defaultPublicSettings.statsSystems),
        statsSatisfaction: pick('STATS_SATISFACTION', defaultPublicSettings.statsSatisfaction),
        enableCoursesModule: pick('ENABLE_COURSES_MODULE', 'false').toLowerCase() === 'true',
        pricingQuickStart: pick('PRICING_QUICK_START', defaultPublicSettings.pricingQuickStart),
        pricingCustom: pick('PRICING_CUSTOM', defaultPublicSettings.pricingCustom),
        pricingSource: pick('PRICING_SOURCE', defaultPublicSettings.pricingSource),
        smtpEnabled: pick('SMTP_ENABLED', 'false').toLowerCase() === 'true',
        telegramBotToken: pick('TELEGRAM_BOT_TOKEN', process.env.TELEGRAM_BOT_TOKEN || ''),
        adminTelegramId: pick('ADMIN_TELEGRAM_ID', process.env.ADMIN_TELEGRAM_ID || ''),
        bankApiToken,
        bankApiUrl,
        smtpHost: pick('SMTP_HOST', process.env.SMTP_HOST || 'smtp.gmail.com'),
        smtpPort: Number(pick('SMTP_PORT', process.env.SMTP_PORT || '465')) || 465,
        smtpSecure: pick('SMTP_SECURE', 'true').toLowerCase() === 'true',
        smtpUser: pick('SMTP_USER', process.env.SMTP_USER || ''),
        smtpPass: pick('SMTP_PASS', process.env.SMTP_PASS || ''),
        smtpFromName: pick('SMTP_FROM_NAME', defaultPublicSettings.companyName),
        smtpFromEmail: pick('SMTP_FROM_EMAIL', process.env.SMTP_USER || defaultPublicSettings.supportEmail),
    }
}

export async function getSiteSettings(): Promise<SiteSettings> {
    if (cachedSettings && Date.now() < cachedSettings.expiresAt) {
        return cachedSettings.data
    }

    try {
        const { data } = await getAllOptions()
        const resolved = mapOptionsToSettings(data || [])
        cachedSettings = { data: resolved, expiresAt: Date.now() + CACHE_TTL_MS }
        return resolved
    } catch (error) {
        console.warn('[SiteSettings] Falling back to defaults/env:', error)
        return mapOptionsToSettings([])
    }
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
    const full = await getSiteSettings()
    const {
        telegramBotToken: _t,
        adminTelegramId: _a,
        bankApiToken: _bt,
        bankApiUrl: _bu,
        smtpHost: _sh,
        smtpPort: _sp,
        smtpSecure: _ss,
        smtpUser: _su,
        smtpPass: _spw,
        smtpFromName: _sfn,
        smtpFromEmail: _sfe,
        ...publicOnly
    } = full
    return publicOnly
}

export function normalizePhoneForLink(phone: string): string {
    return (phone || '').replace(/[^0-9+]/g, '')
}
