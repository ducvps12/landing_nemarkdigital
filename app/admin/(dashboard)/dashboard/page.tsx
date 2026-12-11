'use client'

import React, { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import {
    Users,
    Briefcase,
    LayoutTemplate,
    ShieldAlert,
    TrendingUp,
    TrendingDown,
    Wallet,
    RefreshCw,
    ExternalLink,
    MessageCircle,
    ArrowRight,
    FileText,
    Settings,
    Sparkles,
    AlertTriangle,
    CheckCircle2,
} from 'lucide-react'

interface DashboardStats {
    leadsCount: number
    blogsCount: number
    templatesCount: number
    activeTemplatesCount: number
    categoriesCount: number
    optionsCount: number
    projects: {
        total: number
        in_progress: number
        completed: number
        total_budget: number
        total_paid: number
    }
    finance: {
        income: number
        expense: number
        profit: number
    }
    legal: {
        total: number
        completed: number
        overdue: number
    }
    risks: {
        total: number
        highOpen: number
    }
    recentLeads: Array<{
        id: number
        fullname: string
        email: string
        phone_number: string
        product: string
        customer_message: string
    }>
    urgentLegal: Array<{
        id: number
        title: string
        category: string
        deadline: string | null
        status: string
        priority: string
    }>
}

function formatVnd(amount: number) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0,
    }).format(amount || 0)
}

function sanitizePhone(phone: string) {
    return (phone || '').replace(/[^0-9]/g, '')
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const loadStats = useCallback(async () => {
        setLoading(true)
        setError('')
        try {
            const res = await fetch('/api/admin/dashboard/stats', { cache: 'no-store' })
            if (!res.ok) {
                throw new Error('Không thể tải dữ liệu thống kê hệ thống')
            }
            const json = await res.json()
            setStats(json.data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Lỗi kết nối máy chủ')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        loadStats()
    }, [loadStats])

    if (loading && !stats) {
        return (
            <div className="space-y-6 animate-pulse">
                <div className="h-24 rounded-2xl bg-white border border-slate-200 p-6" />
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-36 rounded-2xl bg-white border border-slate-200" />
                    ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="h-80 rounded-2xl bg-white border border-slate-200" />
                    <div className="h-80 rounded-2xl bg-white border border-slate-200" />
                </div>
            </div>
        )
    }

    if (error && !stats) {
        return (
            <div className="bg-white rounded-2xl border border-red-200 p-8 text-center space-y-4">
                <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
                <h2 className="text-lg font-bold text-slate-900">{error}</h2>
                <button
                    onClick={loadStats}
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition cursor-pointer"
                >
                    Thử tải lại
                </button>
            </div>
        )
    }

    const s = stats!

    return (
        <div className="space-y-6 pb-8">
            {/* Header & Quick Actions */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        Dữ liệu thời gian thực từ MySQL
                    </div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        Bảng Điều Khiển Quản Trị Nemark
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Theo dõi khách hàng tiềm năng, tiến độ dự án CRM, tài chính & pháp lý tập trung
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        onClick={loadStats}
                        disabled={loading}
                        className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        <span>Làm mới</span>
                    </button>
                    <Link
                        href="/admin/options"
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
                    >
                        <Settings className="w-4 h-4" />
                        <span>Cài đặt chung</span>
                    </Link>
                    <Link
                        href="/admin/portfolio"
                        className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition"
                    >
                        <LayoutTemplate className="w-4 h-4" />
                        <span>Kho Mẫu Web</span>
                    </Link>
                </div>
            </div>

            {/* Row 1: Primary KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <Link
                    href="/admin/contacts"
                    className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Khách Hàng & Leads
                            </p>
                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                {s.leadsCount}
                            </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <Users className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-blue-600 font-semibold">
                        <span>Xem danh sách & Chuyển CRM</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                </Link>

                <Link
                    href="/admin/projects"
                    className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Dự Án CRM
                            </p>
                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                {s.projects.total}
                            </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <Briefcase className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                        <span>
                            <strong className="text-amber-600">{s.projects.in_progress}</strong> đang làm •{' '}
                            <strong className="text-emerald-600">{s.projects.completed}</strong> hoàn tất
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                </Link>

                <Link
                    href="/admin/portfolio"
                    className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Kho Mẫu & Blog SEO
                            </p>
                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                {s.activeTemplatesCount}
                                <span className="text-base font-semibold text-slate-400">
                                    /{s.templatesCount} mẫu
                                </span>
                            </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <FileText className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                        <span>
                            <strong>{s.categoriesCount}</strong> danh mục • <strong>{s.blogsCount}</strong> bài viết
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                </Link>

                <Link
                    href="/admin/legal"
                    className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-amber-300 transition-all"
                >
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Pháp Lý & Rủi Ro
                            </p>
                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                {s.legal.completed}
                                <span className="text-base font-semibold text-slate-400">
                                    /{s.legal.total} mục
                                </span>
                            </p>
                        </div>
                        <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                            <ShieldAlert className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
                        <span className={s.legal.overdue > 0 || s.risks.highOpen > 0 ? 'text-red-600 font-semibold' : 'text-emerald-600'}>
                            {s.legal.overdue} quá hạn • {s.risks.highOpen} rủi ro cao
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                </Link>
            </div>

            {/* Row 2: Finance & Project Revenue Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-sm">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                            Lợi Nhuận Sổ Sách (Thu - Chi)
                        </span>
                        <Wallet className="w-5 h-5 text-emerald-400" />
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold mt-2 text-emerald-400">
                        {formatVnd(s.finance.profit)}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
                        <div>
                            <span className="text-slate-400 flex items-center gap-1">
                                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Tổng Thu
                            </span>
                            <p className="font-bold text-white mt-0.5">{formatVnd(s.finance.income)}</p>
                        </div>
                        <div>
                            <span className="text-slate-400 flex items-center gap-1">
                                <TrendingDown className="w-3.5 h-3.5 text-rose-400" /> Tổng Chi
                            </span>
                            <p className="font-bold text-white mt-0.5">{formatVnd(s.finance.expense)}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Tổng Ngân Sách Dự Án CRM
                            </span>
                            <Link href="/admin/projects" className="text-xs font-semibold text-blue-600 hover:underline">
                                Chi tiết →
                            </Link>
                        </div>
                        <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                            {formatVnd(s.projects.total_budget)}
                        </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <span>Đã tạm ứng / thanh toán:</span>
                        <span className="font-bold text-emerald-600">{formatVnd(s.projects.total_paid)}</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Cấu Hình Vận Hành (Options)
                            </span>
                            <Link href="/admin/options" className="text-xs font-semibold text-blue-600 hover:underline">
                                Chỉnh sửa →
                            </Link>
                        </div>
                        <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                            {s.optionsCount} <span className="text-base font-medium text-slate-500">biến cấu hình</span>
                        </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                        <Link href="/admin/finances" className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">
                            Sổ Thu/Chi
                        </Link>
                        <Link href="/admin/risks" className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">
                            Quản lý Rủi ro
                        </Link>
                        <Link href="/admin/consulting" className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold">
                            Tài liệu Giám đốc
                        </Link>
                    </div>
                </div>
            </div>

            {/* Row 3: Recent Leads & Urgent Legal */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Recent Leads */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900">
                                Yêu Cầu Tư Vấn & Đặt Cọc Mới Nhất
                            </h2>
                            <p className="text-xs text-slate-500">8 khách hàng gửi form gần nhất trên toàn hệ thống</p>
                        </div>
                        <Link
                            href="/admin/contacts"
                            className="text-xs font-bold text-blue-600 hover:underline whitespace-nowrap"
                        >
                            Xem tất cả ({s.leadsCount})
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        {s.recentLeads.length === 0 ? (
                            <div className="p-8 text-center text-sm text-slate-500">
                                Chưa có yêu cầu tư vấn nào.
                            </div>
                        ) : (
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold border-b border-slate-100">
                                    <tr>
                                        <th className="px-4 py-3">Khách hàng</th>
                                        <th className="px-4 py-3">Nhu cầu / Sản phẩm</th>
                                        <th className="px-4 py-3 text-right">Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {s.recentLeads.map((lead) => {
                                        const isDeposit = (lead.product || '').includes('[ĐẶT CỌC]')
                                        const zaloDigits = sanitizePhone(lead.phone_number)
                                        return (
                                            <tr key={lead.id} className={isDeposit ? 'bg-emerald-50/40 hover:bg-emerald-50' : 'hover:bg-slate-50'}>
                                                <td className="px-4 py-3">
                                                    <div className="font-bold text-slate-900">{lead.fullname}</div>
                                                    <div className="text-xs text-slate-500">{lead.phone_number}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    {isDeposit && (
                                                        <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px] mr-1.5">
                                                            ĐẶT CỌC
                                                        </span>
                                                    )}
                                                    <span className="text-xs font-semibold text-slate-700 line-clamp-2">
                                                        {lead.product || 'Tư vấn chung'}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1.5">
                                                        {zaloDigits && (
                                                            <a
                                                                href={`https://zalo.me/${zaloDigits}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-bold inline-flex items-center gap-1"
                                                                title="Nhắn Zalo"
                                                            >
                                                                <MessageCircle className="w-3.5 h-3.5" />
                                                                Zalo
                                                            </a>
                                                        )}
                                                        <Link
                                                            href="/admin/contacts"
                                                            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold inline-flex items-center gap-1"
                                                        >
                                                            <ExternalLink className="w-3 h-3" />
                                                            Chi tiết
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                {/* Urgent Legal Checklist */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900">
                                Hạng Mục Pháp Lý & Vận Hành Cần Xử Lý
                            </h2>
                            <p className="text-xs text-slate-500">Ưu tiên theo mức độ quan trọng & hạn hoàn thành</p>
                        </div>
                        <Link
                            href="/admin/legal"
                            className="text-xs font-bold text-blue-600 hover:underline whitespace-nowrap"
                        >
                            Mở Checklist
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        {s.urgentLegal.length === 0 ? (
                            <div className="p-8 text-center text-sm text-emerald-600 font-semibold flex flex-col items-center gap-2">
                                <CheckCircle2 className="w-8 h-8" />
                                Tất cả hạng mục pháp lý đều đã hoàn thành!
                            </div>
                        ) : (
                            <table className="w-full text-left text-xs sm:text-sm">
                                <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold border-b border-slate-100">
                                    <tr>
                                        <th className="px-4 py-3">Hạng mục</th>
                                        <th className="px-4 py-3">Ưu tiên</th>
                                        <th className="px-4 py-3">Hạn</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {s.urgentLegal.map((item) => {
                                        const prioBadge =
                                            item.priority === 'critical'
                                                ? 'bg-red-100 text-red-700'
                                                : item.priority === 'high'
                                                ? 'bg-amber-100 text-amber-700'
                                                : 'bg-slate-100 text-slate-700'
                                        return (
                                            <tr key={item.id} className="hover:bg-slate-50">
                                                <td className="px-4 py-3">
                                                    <div className="font-semibold text-slate-900">{item.title}</div>
                                                    <div className="text-[11px] text-slate-500 uppercase">{item.category}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${prioBadge}`}>
                                                        {item.priority}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                                                    {item.deadline ? new Date(item.deadline).toLocaleDateString('vi-VN') : 'Chưa đặt'}
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
