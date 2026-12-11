'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function Header({ adminName }: { adminName: string }) {
    const pathname = usePathname()

    const generateBreadcrumbs = () => {
        const paths = pathname.split('/').filter(Boolean)
        const breadcrumbs = [{ name: 'Admin', href: '/admin/dashboard' }]

        if (paths.length > 1) {
            const section = paths[1]
            const sectionNames: Record<string, string> = {
                dashboard: 'Dashboard',
                blogs: 'Quản lý Blog',
                courses: 'Quản lý Khóa học',
                customers: 'Quản lý Khách hàng',
                contacts: 'Yêu cầu tư vấn',
                portfolio: 'Mẫu Web & Danh mục',
                projects: 'Dự án CRM',
                options: 'Cài đặt chung',
                hr: 'Quản lý Nhân sự',
                legal: 'Checklist Pháp lý',
                finances: 'Tài chính Tổng quan',
                risks: 'Quản lý Rủi ro',
                consulting: 'Tài liệu Giám đốc',
            }
            breadcrumbs.push({
                name: sectionNames[section] || section,
                href: `/${paths.slice(0, 2).join('/')}`,
            })
        }

        return breadcrumbs
    }

    const breadcrumbs = generateBreadcrumbs()

    return (
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
            <div className="h-16 px-4 pl-14 lg:px-6 flex items-center justify-between gap-3">
                {/* Breadcrumbs */}
                <nav className="flex items-center space-x-2 text-sm min-w-0 truncate">
                    {breadcrumbs.map((crumb, index) => (
                        <div key={index} className="flex items-center min-w-0">
                            {index > 0 && (
                                <svg className="w-4 h-4 mx-1.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            )}
                            <Link
                                href={crumb.href}
                                className={`truncate hover:text-blue-600 transition-colors ${index === breadcrumbs.length - 1 ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}
                            >
                                {crumb.name}
                            </Link>
                        </div>
                    ))}
                </nav>

                {/* User info & Live View */}
                <div className="flex items-center space-x-3 shrink-0">
                    <Link
                        href="/"
                        target="_blank"
                        className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                    >
                        <span>Xem Web</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </Link>
                    <div className="text-right hidden xs:block">
                        <p className="text-sm font-medium text-slate-900">{adminName}</p>
                        <p className="text-xs text-slate-500">Administrator</p>
                    </div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold shrink-0">
                        {adminName.charAt(0).toUpperCase()}
                    </div>
                </div>
            </div>
        </header>
    )
}
