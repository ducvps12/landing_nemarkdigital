'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { CheckCircle2, Clock } from 'lucide-react'

const STEPS_VI = [
    {
        step: 1,
        title: 'AUDIT',
        subtitle: 'Phân tích Website & Đối thủ',
        duration: 'Tuần 1',
        deliverables: [
            'Quét toàn bộ lỗi Technical, Index, Canonical & Core Web Vitals',
            'Đánh giá sức khỏe Backlink & cấu trúc 5 đối thủ đứng đầu ngành',
            'Xuất báo cáo Audit & đề xuất lộ trình cải thiện chi tiết',
        ],
    },
    {
        step: 2,
        title: 'PLAN',
        subtitle: 'Bộ từ khóa & Chiến lược',
        duration: 'Tuần 2',
        deliverables: [
            'Nghiên cứu bộ từ khóa toàn phễu (Informational → Commercial)',
            'Quy hoạch cấu trúc Topic Cluster / Silo tránh ăn thịt từ khóa',
            'Ký kết KPI thứ hạng từ khóa & cam kết lưu lượng Organic',
        ],
    },
    {
        step: 3,
        title: 'ON-PAGE',
        subtitle: 'Tối ưu Kỹ thuật & Cấu trúc',
        duration: 'Tuần 3 – 4',
        deliverables: [
            'Cài đặt Schema JSON-LD (Organization, FAQ, Product, Article)',
            'Tối ưu tốc độ tải trang xanh 90+, Heading H1–H3 & Internal Link',
            'Chuẩn hóa UX/UI phễu chốt đơn ngay trên bài viết & Landing',
        ],
    },
    {
        step: 4,
        title: 'CONTENT',
        subtitle: 'Sản xuất Nội dung E-E-A-T',
        duration: 'Hàng tháng',
        deliverables: [
            'Viết bài chuyên sâu đúng Search Intent, không copy/spin',
            'Tối ưu cấu trúc trả lời trực diện để lên Google AI Overview',
            'Thiết kế ảnh minh họa, bảng so sánh giữ chân người đọc',
        ],
    },
    {
        step: 5,
        title: 'OFF-PAGE',
        subtitle: 'Entity & Backlink Chất lượng',
        duration: 'Liên tục',
        deliverables: [
            'Đồng bộ 50–100 mạng xã hội & Google Business Profile Entity',
            'Đi Guest Post & PR báo chí có Traffic thật theo ngữ cảnh',
            'Theo dõi & Disavow backlink bẩn bảo vệ uy tín tên miền',
        ],
    },
    {
        step: 6,
        title: 'REPORT',
        subtitle: 'Đo lường & Mở rộng KPI',
        duration: 'Định kỳ',
        deliverables: [
            'Cập nhật bảng thứ hạng từ khóa & Traffic GA4/GSC hàng tuần',
            'Phân tích tỷ lệ chuyển đổi (Lead/Đơn hàng) theo từng nhóm trang',
            'Bồi hoàn & mở rộng bộ từ khóa mới duy trì vị thế dẫn đầu',
        ],
    },
]

const STEPS_EN = [
    {
        step: 1,
        title: 'AUDIT',
        subtitle: 'Technical & Competitor Teardown',
        duration: 'Week 1',
        deliverables: [
            'Full site scan across indexing, canonicals, hreflang & Core Web Vitals',
            'Benchmark backlink velocity & structure of your top 5 SERP competitors',
            'Deliver prioritized Audit scorecard & quick-win execution blueprint',
        ],
    },
    {
        step: 2,
        title: 'PLAN',
        subtitle: 'Keyword Matrix & Roadmap',
        duration: 'Week 2',
        deliverables: [
            'Full-funnel keyword clustering from informational guides to buyer intent',
            'Topic Cluster & Silo site mapping eliminating keyword cannibalization',
            'Signed KPI targets covering target rankings and organic session lift',
        ],
    },
    {
        step: 3,
        title: 'ON-PAGE',
        subtitle: 'Technical & Architecture Fixes',
        duration: 'Weeks 3 – 4',
        deliverables: [
            'Deploy validated JSON-LD Schema (Organization, Product, FAQ, Article)',
            'Push Core Web Vitals into 90+ green zone alongside H1–H3 & internal links',
            'Embed high-converting CTA blocks cleanly across commercial pages',
        ],
    },
    {
        step: 4,
        title: 'CONTENT',
        subtitle: 'E-E-A-T Editorial & GEO',
        duration: 'Monthly',
        deliverables: [
            'Authoritative long-form writing matched cleanly to exact search intent',
            'Direct-answer formatting engineered for Google AI Overview citations',
            'Custom comparison tables & crisp visual diagrams boosting dwell time',
        ],
    },
    {
        step: 5,
        title: 'OFF-PAGE',
        subtitle: 'Entity & High-DR Digital PR',
        duration: 'Ongoing',
        deliverables: [
            'Synchronize 50–100 social entities & Google Business Profile authority',
            'Earn contextual Guest Posts & Digital PR on vetted, high-traffic outlets',
            'Continuous backlink toxicology audit & spam disavow protection',
        ],
    },
    {
        step: 6,
        title: 'REPORT',
        subtitle: 'Analytics & Pipeline Expansion',
        duration: 'Scheduled',
        deliverables: [
            'Weekly keyword rank tracking & organic traffic sync via GA4 / GSC',
            'Page-group conversion attribution linking SEO traffic directly to revenue',
            'Quarterly keyword expansion protecting and compounding Page-1 share',
        ],
    },
]

export default function ProcessSection() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const steps = isEn ? STEPS_EN : STEPS_VI

    const [activeStep, setActiveStep] = useState(0)
    const current = steps[activeStep]
    const progressPercent = (activeStep / (steps.length - 1)) * 100

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-primary-dark text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Transparent 6-Step Roadmap' : 'Lộ trình minh bạch 6 bước'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                        {isEn ? 'Nemark SEO Execution Process' : 'Quy trình triển khai SEO tại NEMARK'}
                    </h2>
                </div>

                {/* Interactive Horizontal Pipeline (Desktop & Tablet) */}
                <div className="hidden md:block mb-10" data-aos="fade-up">
                    <div className="relative px-8">
                        {/* Track base + glowing active fill */}
                        <div className="absolute left-16 right-16 top-7 h-1 bg-slate-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-primary to-cyan-400 transition-all duration-500 rounded-full"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>

                        <div className="grid grid-cols-6 gap-4 relative z-10">
                            {steps.map((item, idx) => {
                                const isDoneOrActive = idx <= activeStep
                                const isCurrent = idx === activeStep
                                return (
                                    <button
                                        key={item.step}
                                        type="button"
                                        onClick={() => setActiveStep(idx)}
                                        className="flex flex-col items-center text-center group focus:outline-none"
                                    >
                                        <div
                                            className={`w-14 h-14 rounded-2xl flex items-center justify-center font-extrabold text-lg transition-all duration-300 border-2 mb-3 ${
                                                isCurrent
                                                    ? 'bg-primary text-white border-sky-300 shadow-lg shadow-primary/35 scale-110'
                                                    : isDoneOrActive
                                                    ? 'bg-blue-50 text-primary-dark border-primary'
                                                    : 'bg-white text-slate-400 border-slate-200 group-hover:border-primary/50 group-hover:text-slate-700'
                                            }`}
                                        >
                                            0{item.step}
                                        </div>
                                        <span
                                            className={`text-xs font-extrabold tracking-wider uppercase mb-0.5 ${
                                                isCurrent ? 'text-primary-dark' : 'text-slate-800'
                                            }`}
                                        >
                                            {item.title}
                                        </span>
                                        <span className="text-xs text-slate-500 leading-snug">
                                            {item.subtitle}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Interactive Step Detail Panel */}
                    <div className="mt-8 rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50/70 border border-blue-200/70 p-7 sm:p-8 shadow-sm transition-all duration-300">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-blue-200/60">
                            <div className="flex items-center gap-3">
                                <span className="px-3.5 py-1 rounded-full bg-primary text-white text-xs font-extrabold uppercase">
                                    {isEn ? `Step 0${current.step}: ${current.title}` : `Bước 0${current.step}: ${current.title}`}
                                </span>
                                <h3 className="text-xl font-bold text-slate-900">
                                    {current.subtitle}
                                </h3>
                            </div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700">
                                <Clock className="w-3.5 h-3.5 text-primary" />
                                {isEn ? `Timeline: ${current.duration}` : `Thời gian: ${current.duration}`}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {current.deliverables.map((deliv) => (
                                <div
                                    key={deliv}
                                    className="rounded-xl bg-white p-4 border border-slate-200/80 shadow-xs flex items-start gap-2.5"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                    <span className="text-sm text-slate-700 leading-relaxed font-medium">
                                        {deliv}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mobile Accordion/Stepper */}
                <div className="md:hidden space-y-4">
                    {steps.map((item, idx) => (
                        <div
                            key={item.step}
                            data-aos="fade-up"
                            data-aos-delay={idx * 70}
                            className="rounded-2xl bg-slate-50 border border-slate-200 p-5"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <span className="w-9 h-9 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center">
                                        0{item.step}
                                    </span>
                                    <div>
                                        <div className="font-extrabold text-sm text-slate-900">
                                            {item.title}
                                        </div>
                                        <div className="text-xs text-slate-500">{item.subtitle}</div>
                                    </div>
                                </div>
                                <span className="text-[11px] font-bold text-primary bg-blue-50 px-2.5 py-1 rounded-full">
                                    {item.duration}
                                </span>
                            </div>
                            <ul className="space-y-2 pt-2 border-t border-slate-200/70">
                                {item.deliverables.map((deliv) => (
                                    <li key={deliv} className="text-xs text-slate-700 flex items-start gap-2">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                                        <span>{deliv}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
