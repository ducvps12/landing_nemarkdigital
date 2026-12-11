'use client'

import { useLocale } from 'next-intl'
import { ShieldCheck, Globe2, Activity, ArrowRight, Server } from 'lucide-react'

interface HeroSectionProps {
    onOpenContactModal: () => void
}

export default function HeroSection({ onOpenContactModal }: HeroSectionProps) {
    const locale = useLocale()
    const isEn = locale === 'en'

    const nodes = isEn
        ? [
              { region: 'Hanoi • Viettel ISP', latency: '11 ms', ip: '171.244.***.18', type: 'Residential IPv4' },
              { region: 'HCMC • FPT Telecom', latency: '14 ms', ip: '118.69.***.92', type: 'Residential IPv4' },
              { region: 'CMC Datacenter VN', latency: '8 ms', ip: '103.142.***.45', type: 'Private Static' },
              { region: 'San Jose • USA Node', latency: '142 ms', ip: '172.86.***.104', type: 'Global MMO' },
          ]
        : [
              { region: 'Hà Nội • Viettel ISP', latency: '11 ms', ip: '171.244.***.18', type: 'Residential IPv4' },
              { region: 'TP.HCM • FPT Telecom', latency: '14 ms', ip: '118.69.***.92', type: 'Residential IPv4' },
              { region: 'CMC Datacenter VN', latency: '8 ms', ip: '103.142.***.45', type: 'Private Static' },
              { region: 'San Jose • USA Node', latency: '142 ms', ip: '172.86.***.104', type: 'Global MMO' },
          ]

    return (
        <section className="relative pt-28 pb-20 lg:pt-32 lg:pb-24 bg-gradient-to-br from-[#0F2854] via-[#1C4D8D] to-[#2563EB] text-white overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-sky-100 text-xs font-bold uppercase tracking-wider mb-6">
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            {isEn ? '100% Clean IP Infrastructure • Private Node' : 'Hạ tầng IP sạch 100% • Private Node'}
                        </span>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white leading-tight mb-5">
                            {isEn ? 'Residential & Datacenter' : 'Proxy & IP Dân Cư'}
                            <span className="block text-amber-300 mt-1">
                                {isEn ? 'High-Speed Static & Rotating Proxies' : 'Tốc Độ Cao, Siêu Ổn Định'}
                            </span>
                        </h1>

                        <p className="text-base md:text-lg text-sky-100 leading-relaxed mb-7 max-w-xl">
                            {isEn
                                ? 'Dedicated Static IPv4 & Rotating Key proxies across major ISPs (Viettel, FPT, VNPT & US Datacenters). Strictly non-shared clean bandwidth engineered for anti-checkpoint stability and scalable automation.'
                                : 'Hệ thống Proxy IPv4 Tĩnh & Key Xoay đa nhà mạng (Viettel, FPT, VNPT, Datacenter VN/US). Đường truyền độc lập không chia sẻ, chống checkpoint hiệu quả và tối ưu cho vận hành đa tài khoản.'}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mb-8">
                            <button
                                onClick={onOpenContactModal}
                                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#0F2854] font-extrabold rounded-xl shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                                <span>{isEn ? 'Request Free Trial & Quote' : 'Nhận tư vấn & Test Proxy'}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <a
                                href="#proxy-pricing"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F2854] font-bold transition-all shadow-md"
                            >
                                <span>{isEn ? 'View Pricing' : 'Xem bảng giá'}</span>
                            </a>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20 max-w-lg">
                            <div>
                                <div className="text-xl font-extrabold text-white">99.9%</div>
                                <div className="text-xs text-sky-200">{isEn ? 'Uptime SLA' : 'Uptime cam kết'}</div>
                            </div>
                            <div>
                                <div className="text-xl font-extrabold text-amber-300">Unlimited</div>
                                <div className="text-xs text-sky-200">{isEn ? 'Data Bandwidth' : 'Băng thông data'}</div>
                            </div>
                            <div>
                                <div className="text-xl font-extrabold text-white">HTTP / SOCKS5</div>
                                <div className="text-xs text-sky-200">{isEn ? 'Dual Protocol' : 'Đa giao thức'}</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Clean White Executive Monitor Card */}
                    <div className="relative" data-aos="fade-left">
                        <div className="rounded-2xl bg-white text-slate-900 border border-white/60 shadow-2xl p-6">
                            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                                <div className="flex items-center gap-2.5">
                                    <Server className="w-5 h-5 text-primary-dark" />
                                    <span className="font-extrabold text-sm text-[#0F2854]">Proxy Network Monitor</span>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                    All Nodes Online
                                </span>
                            </div>

                            <div className="space-y-3">
                                {nodes.map((node) => (
                                    <div
                                        key={node.region}
                                        className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-primary/40 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-blue-100/70 text-[#1C4D8D] flex items-center justify-center">
                                                <Globe2 className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-900">{node.region}</div>
                                                <div className="text-xs text-slate-500 font-mono">{node.ip} • {node.type}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                                                <Activity className="w-3.5 h-3.5" />
                                                {node.latency}
                                            </div>
                                            <div className="text-[11px] text-slate-500">Clean IP</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                                <span className="inline-flex items-center gap-1.5 font-medium">
                                    <ShieldCheck className="w-4 h-4 text-primary-dark" />
                                    {isEn ? 'Rotating API & User/Pass Auth' : 'Hỗ trợ API xoay IP & Auth User/Pass'}
                                </span>
                                <span className="text-primary-dark font-bold">{isEn ? 'VN & US Nodes' : '63 Tỉnh thành'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
