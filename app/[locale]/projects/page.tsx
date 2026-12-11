'use client'

import { useState, useEffect } from 'react'
import AOS from 'aos'
import Link from 'next/link'
import Image from 'next/image'
import { useLocale } from 'next-intl'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface PublicProjectRow {
    id: number
    project_name: string
    client_name: string | null
    project_type: string
    status: string
    budget: number
    start_date: string | null
    completed_date: string | null
    progress: number
    description: string | null
    tech_stack: string | null
    notes: string | null
}

interface DisplayProject {
    id: number
    title: string
    client: string
    category: string
    statusLabel: string
    statusTone: string
    image: string
    year: string
    description: string
    technologies: string[]
    results: string[]
    budgetLabel: string
}

const FALLBACK_PROJECTS_VI: DisplayProject[] = [
    {
        id: 1,
        title: 'Nền Tảng Cày Thuê & Shop Acc Blox Fruit Tự Động',
        client: 'Hachiware Gaming Network',
        category: 'Gaming & Auto Service',
        statusLabel: 'Hoàn thành',
        statusTone: 'bg-emerald-100 text-emerald-700',
        image: '/landing-assets/hachiware/hero_banner.png',
        year: '2026',
        description: 'Hệ thống nhận đơn cày thuê tự động, tích hợp VietQR Check Bank 24/7, quản lý CTV và ví điện tử realtime.',
        technologies: ['Laravel 11', 'MySQL', 'TailwindCSS', 'VietQR API'],
        results: ['Xử lý 100+ đơn tự động/ngày', 'Đối soát ngân hàng 5 giây', 'Tối ưu Mobile-first'],
        budgetLabel: '1.990.000 ₫+',
    },
    {
        id: 2,
        title: 'CheatStore iOS iPA & Auto Sign Platform',
        client: 'Cheating Community VN',
        category: 'App & Platform',
        statusLabel: 'Hoàn thành',
        statusTone: 'bg-emerald-100 text-emerald-700',
        image: '/landing-assets/cheatstore/showcase_banner.png',
        year: '2026',
        description: 'Hệ thống phân phối chứng chỉ iPA & Game iOS tự động với API gạch thẻ, nạp ngân hàng và kích hoạt Key tức thì.',
        technologies: ['Laravel', 'REST API', 'MBBank Webhook', 'Redis'],
        results: ['Tự động hóa 99% cấp chứng chỉ', 'Bảo mật Anti-DDoS & IP Guard', 'Giao diện Dark-tech hiện đại'],
        budgetLabel: '2.490.000 ₫+',
    },
    {
        id: 3,
        title: 'Hệ Thống Bot Discord HoanVi V2 & Web Dashboard',
        client: 'HoanVi Community Server',
        category: 'Automation & Bot',
        statusLabel: 'Hoàn thành',
        statusTone: 'bg-emerald-100 text-emerald-700',
        image: '/discord_screenshots/01_client_overview_pc.png',
        year: '2026',
        description: 'Bộ giải pháp quản trị cộng đồng Discord toàn diện kèm Web Dashboard cấu hình realtime, Prison/Mute và Backup server.',
        technologies: ['Node.js', 'Discord.js', 'Express Dashboard', 'Security Engine'],
        results: ['Bảo vệ chống nuke server 24/7', 'Quản trị đa server trong 1 panel', 'Hỗ trợ cấp License Key tự động'],
        budgetLabel: '1.990.000 ₫+',
    },
    {
        id: 4,
        title: 'Portal Thiết Kế Website & CRM Đa Ngành Nemark',
        client: 'Nemark Digital Solutions',
        category: 'Website Doanh Nghiệp',
        statusLabel: 'Đang vận hành',
        statusTone: 'bg-blue-100 text-blue-700',
        image: '/banner/bannerwebsite.png',
        year: '2026',
        description: 'Kiến trúc Next.js + MySQL kết hợp kho giao diện, thanh toán VietQR/Crypto/PayPal và hệ thống Admin CRM nội bộ.',
        technologies: ['Next.js 16', 'TypeScript', 'MySQL', 'Telegram Bot'],
        results: ['PageSpeed tối ưu đa thiết bị', 'Báo lead Telegram realtime', 'Quản trị 100% qua Admin UI'],
        budgetLabel: '8.900.000 ₫+',
    },
]

const FALLBACK_PROJECTS_EN: DisplayProject[] = [
    {
        id: 1,
        title: 'Hachiware Automated Gaming & Account Commerce Portal',
        client: 'Hachiware Gaming Network',
        category: 'Gaming & Auto Service',
        statusLabel: 'Completed',
        statusTone: 'bg-emerald-100 text-emerald-700',
        image: '/landing-assets/hachiware/hero_banner.png',
        year: '2026',
        description: 'Automated order orchestration hub featuring 24/7 instant payment webhook settlement, reseller portals, and realtime ledger wallets.',
        technologies: ['Laravel 11', 'MySQL', 'TailwindCSS', 'Payment API'],
        results: ['100+ automated daily orders', '5-second webhook confirmation', 'Mobile-first checkout UX'],
        budgetLabel: '$79+',
    },
    {
        id: 2,
        title: 'CheatStore iOS iPA Signing & License Distribution Platform',
        client: 'Cheating Community VN',
        category: 'App & Platform',
        statusLabel: 'Completed',
        statusTone: 'bg-emerald-100 text-emerald-700',
        image: '/landing-assets/cheatstore/showcase_banner.png',
        year: '2026',
        description: 'Automated iOS developer certificate & iPA distribution portal with instant top-up APIs and real-time license key provisioning.',
        technologies: ['Laravel', 'REST API', 'Bank Webhook', 'Redis'],
        results: ['99% zero-touch certificate delivery', 'Edge Anti-DDoS & IP Guard', 'High-contrast Dark UI'],
        budgetLabel: '$99+',
    },
    {
        id: 3,
        title: 'HoanVi V2 Discord Security Bot & Web Admin Dashboard',
        client: 'HoanVi Community Server',
        category: 'Automation & Bot',
        statusLabel: 'Completed',
        statusTone: 'bg-emerald-100 text-emerald-700',
        image: '/discord_screenshots/01_client_overview_pc.png',
        year: '2026',
        description: 'End-to-end Discord server defense and moderation suite paired with a real-time Web Dashboard, anti-nuke shield, and license issuance.',
        technologies: ['Node.js', 'Discord.js', 'Express Dashboard', 'Security Engine'],
        results: ['24/7 anti-nuke & raid protection', 'Unified multi-guild control panel', 'Automated License Key billing'],
        budgetLabel: '$79+',
    },
    {
        id: 4,
        title: 'Nemark Digital Multilingual Web Agency & CRM Portal',
        client: 'Nemark Digital Solutions',
        category: 'Corporate Website',
        statusLabel: 'Live in Production',
        statusTone: 'bg-blue-100 text-blue-700',
        image: '/banner/bannerwebsite.png',
        year: '2026',
        description: 'Full-stack Next.js 16 + MySQL agency storefront combining interactive template demos, VietQR/USDT/PayPal billing, and Admin CRM.',
        technologies: ['Next.js 16', 'TypeScript', 'MySQL', 'Telegram Bot'],
        results: ['Fast multi-device Core Web Vitals', 'Instant @cloudfy07 lead routing', 'Full database-backed CMS UI'],
        budgetLabel: '$350+',
    },
]

const CATEGORY_MAP_VI: Record<string, string> = {
    website: 'Website Doanh Nghiệp',
    app: 'Mobile App',
    system: 'Hệ thống & CRM',
    seo: 'SEO & Marketing',
    tool: 'Automation & Bot',
    gaming: 'Gaming & Auto Service',
}

const CATEGORY_MAP_EN: Record<string, string> = {
    website: 'Corporate Website',
    app: 'Mobile App',
    system: 'CRM & ERP Systems',
    seo: 'SEO & Marketing',
    tool: 'Automation & Bot',
    gaming: 'Gaming & Auto Service',
}

const IMAGE_POOL = [
    '/banner/bannerwebsite.png',
    '/banner/branding-hero.png',
    '/banner/digital-hero.png',
    '/apps/app-banking-finance.png',
    '/apps/app-ecommerce.png',
    '/landing-assets/hachiware/hero_banner.png',
]

function parseTechStack(raw: string | null): string[] {
    if (!raw) return ['Next.js', 'TypeScript', 'MySQL']
    const trimmed = raw.trim()
    if (trimmed.startsWith('[')) {
        try {
            const parsed = JSON.parse(trimmed)
            if (Array.isArray(parsed)) {
                return parsed.map(String).filter(Boolean)
            }
        } catch {
            // fallback to comma split
        }
    }
    return trimmed.split(/[,;|]/).map((s) => s.trim()).filter(Boolean)
}

function mapRowToDisplay(row: PublicProjectRow, index: number, isEn: boolean, rate: number): DisplayProject {
    const yearSource = row.completed_date || row.start_date
    const year = yearSource ? String(new Date(yearSource).getFullYear()) : '2026'
    const resultsList = (row.notes || '')
        .split(/\r?\n|•|;/)
        .map((s) => s.trim())
        .filter(Boolean)

    const statusBadge =
        row.status === 'completed'
            ? { label: isEn ? 'Completed' : 'Hoàn thành', tone: 'bg-emerald-100 text-emerald-700' }
            : row.status === 'review'
            ? { label: isEn ? 'In Review' : 'Đang nghiệm thu', tone: 'bg-amber-100 text-amber-700' }
            : { label: isEn ? 'Active Delivery' : 'Đang triển khai', tone: 'bg-blue-100 text-blue-700' }

    const budgetNum = Number(row.budget || 0)
    const budgetLabel =
        budgetNum > 0
            ? isEn
                ? `$${Math.max(10, Math.round(budgetNum / rate)).toLocaleString('en-US')}`
                : `${new Intl.NumberFormat('vi-VN').format(budgetNum)} ₫`
            : isEn
            ? 'Custom Quote'
            : 'Theo yêu cầu'

    const categoryMap = isEn ? CATEGORY_MAP_EN : CATEGORY_MAP_VI

    return {
        id: row.id,
        title: row.project_name,
        client: row.client_name || (isEn ? 'Enterprise Client' : 'Đối tác doanh nghiệp'),
        category: categoryMap[row.project_type] || row.project_type || (isEn ? 'Corporate Website' : 'Website Doanh Nghiệp'),
        statusLabel: statusBadge.label,
        statusTone: statusBadge.tone,
        image: IMAGE_POOL[index % IMAGE_POOL.length],
        year,
        description:
            row.description ||
            (isEn
                ? 'End-to-end architecture, UX engineering, and managed cloud deployment delivered to Nemark standards.'
                : 'Giải pháp thiết kế và phát triển hệ thống trọn gói theo tiêu chuẩn Nemark.'),
        technologies: parseTechStack(row.tech_stack),
        results:
            !isEn && resultsList.length > 0
                ? resultsList.slice(0, 3)
                : isEn
                ? [
                      `Delivery Progress: ${row.progress || 100}%`,
                      'Speed & Core Web Vitals Tuned',
                      'Full Source & Warranty Handover',
                  ]
                : [`Tiến độ hiện tại: ${row.progress || 100}%`, 'Tối ưu tốc độ & chuẩn SEO', 'Bàn giao & bảo hành đầy đủ'],
        budgetLabel,
    }
}

export default function ProjectsPage() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400

    const [isContactModalOpen, setIsContactModalOpen] = useState(false)
    const allLabel = isEn ? 'All' : 'Tất cả'
    const [selectedCategory, setSelectedCategory] = useState(allLabel)
    const [apiRows, setApiRows] = useState<PublicProjectRow[] | null>(null)

    useEffect(() => {
        setSelectedCategory(isEn ? 'All' : 'Tất cả')
    }, [isEn])

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
        })

        let active = true
        fetch('/api/projects')
            .then((res) => (res.ok ? res.json() : null))
            .then((json) => {
                if (!active || !json?.data || !Array.isArray(json.data) || json.data.length === 0) return
                setApiRows(json.data as PublicProjectRow[])
            })
            .catch(() => {
                // Keep fallback showcase items cleanly
            })

        return () => {
            active = false
        }
    }, [])

    const projects: DisplayProject[] =
        apiRows && apiRows.length > 0 && !isEn
            ? apiRows.map((row, idx) => mapRowToDisplay(row, idx, false, rate))
            : isEn
            ? FALLBACK_PROJECTS_EN
            : FALLBACK_PROJECTS_VI

    const categories = [allLabel, ...Array.from(new Set(projects.map((p) => p.category)))]

    const filteredProjects =
        selectedCategory === allLabel
            ? projects
            : projects.filter((p) => p.category === selectedCategory)

    return (
        <div className="min-h-screen bg-white text-black overflow-x-clip">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="flex flex-col items-center w-full">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-br from-primary-dark to-primary py-16 md:py-20 pt-28 md:pt-32">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 text-center" data-aos="fade-up">
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-5">
                            {isEn ? 'Selected Client Projects' : 'Dự Án Tiêu Biểu'}
                        </h1>
                        <p className="text-base md:text-xl text-white/90 max-w-3xl mx-auto">
                            {isEn
                                ? 'Explore production web platforms, e-commerce ecosystems, automation bots, and custom software engineered by Nemark Digital.'
                                : 'Khám phá các hệ thống website, thương mại điện tử và phần mềm tự động mà Nemark đã triển khai cho khách hàng thực tế'}
                        </p>
                    </div>
                </div>

                {/* Breadcrumbs */}
                <div className="w-full max-w-7xl px-4 md:px-8 pt-8 pb-2" data-aos="fade-up">
                    <div className="flex flex-wrap items-center gap-2 text-sm md:text-base">
                        <Link className="text-primary font-medium hover:underline" href={prefix || '/'}>
                            {isEn ? 'Home' : 'Trang chủ'}
                        </Link>
                        <span className="text-slate-500">/</span>
                        <span className="text-slate-900 font-semibold">{isEn ? 'Projects' : 'Dự án'}</span>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="w-full max-w-7xl px-4 md:px-8 py-8 md:py-10" data-aos="fade-up">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        <div className="text-center p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">{settings.statsWebsites}</div>
                            <div className="text-xs sm:text-sm text-slate-700 font-medium">
                                {isEn ? 'Sites & Apps Shipped' : 'Website / App triển khai'}
                            </div>
                        </div>
                        <div className="text-center p-5 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-1">{settings.statsClients}</div>
                            <div className="text-xs sm:text-sm text-slate-700 font-medium">
                                {isEn ? 'Trusted Clients' : 'Khách hàng tin dùng'}
                            </div>
                        </div>
                        <div className="text-center p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-1">{settings.statsSatisfaction}</div>
                            <div className="text-xs sm:text-sm text-slate-700 font-medium">
                                {isEn ? 'Satisfaction Rate' : 'Tỷ lệ hài lòng'}
                            </div>
                        </div>
                        <div className="text-center p-5 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-1">{settings.statsExperience}</div>
                            <div className="text-xs sm:text-sm text-slate-700 font-medium">
                                {isEn ? 'Years Experience' : 'Năm kinh nghiệm'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="w-full max-w-7xl px-4 md:px-8 py-4" data-aos="fade-up">
                    <div className="flex flex-wrap gap-2.5 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                                    selectedCategory === category
                                        ? 'bg-primary text-white shadow-md'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="w-full max-w-7xl px-4 md:px-8 py-8 pb-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {filteredProjects.map((project, index) => (
                            <div
                                key={project.id}
                                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 flex flex-col"
                                data-aos="fade-up"
                                data-aos-delay={Math.min(index * 80, 320)}
                            >
                                {/* Project Image */}
                                <div className="relative w-full aspect-video overflow-hidden bg-slate-100">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm bg-white/95 text-slate-800">
                                        {project.budgetLabel}
                                    </div>
                                    <div className="absolute top-3 right-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                                        {project.year}
                                    </div>
                                </div>

                                {/* Project Content */}
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                            <span className="px-3 py-1 bg-primary-light text-primary text-xs font-semibold rounded-full">
                                                {project.category}
                                            </span>
                                            <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full ${project.statusTone}`}>
                                                {project.statusLabel}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>

                                        <p className="text-xs text-slate-500 mb-3">
                                            <span className="font-semibold text-slate-700">
                                                {isEn ? 'Client:' : 'Khách hàng:'}
                                            </span>{' '}
                                            {project.client}
                                        </p>

                                        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                                            {project.description}
                                        </p>

                                        {/* Technologies */}
                                        <div className="mb-4">
                                            <div className="text-xs font-semibold text-slate-700 mb-1.5">
                                                {isEn ? 'Tech Stack:' : 'Công nghệ:'}
                                            </div>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.technologies.map((tech, i) => (
                                                    <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Results & CTA */}
                                    <div className="border-t border-slate-100 pt-4 space-y-4">
                                        <ul className="space-y-1">
                                            {project.results.map((result, i) => (
                                                <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                                                    <span className="text-emerald-500 font-bold">✓</span>
                                                    <span>{result}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex items-center gap-2 pt-1">
                                            <button
                                                type="button"
                                                onClick={() => setIsContactModalOpen(true)}
                                                className="flex-1 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition cursor-pointer"
                                            >
                                                {isEn ? 'Request Similar Build' : 'Tư vấn dự án tương tự'}
                                            </button>
                                            <Link
                                                href={`${prefix}/mau-website`}
                                                className="py-2.5 px-3 rounded-xl border border-slate-200 hover:border-primary text-slate-700 hover:text-primary text-xs font-semibold transition"
                                            >
                                                {isEn ? 'Browse Templates' : 'Xem kho mẫu'}
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />
        </div>
    )
}
