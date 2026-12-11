'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
    ShieldCheck,
    Bot,
    Zap,
    Download,
    ExternalLink,
    CheckCircle2,
    Volume2,
    Lock,
    Server,
    Key,
    Terminal,
    Users,
    Layers,
    Settings,
    HelpCircle,
    Sparkles,
    Clock,
    Radio,
    Eye,
    RefreshCw,
    Sliders,
    Copy,
    ChevronRight,
    Award
} from 'lucide-react'

const SCREENSHOTS_LIST = [
    { title: '01. Client Overview (PC)', img: '/discord_screenshots/01_client_overview_pc.png', category: 'Client Web Portal', desc: 'Trang chủ giao diện điều khiển máy chủ cho Server Owner' },
    { title: '02. Quản Lý Nhà Tù & Cấm Ngôn (PC)', img: '/discord_screenshots/02_client_prison_mute_pc.png', category: 'Client Web Portal', desc: 'Giám sát phạm nhân giam giữ, cấm chat voice và hẹn giờ phóng thích' },
    { title: '03. Bảo Vệ Anti-Raid & Sao Lưu (PC)', img: '/discord_screenshots/03_client_protection_backup_pc.png', category: 'Client Web Portal', desc: 'Cấu hình chống phá hoại đa tầng và lịch tự động backup cấu trúc server' },
    { title: '04. Cấu Hình Voice & Lời Chào TTS (PC)', img: '/discord_screenshots/04_client_voice_pc.png', category: 'Client Web Portal', desc: 'Thiết lập treo voice 24/7 và thông điệp giọng nói TTS tiếng Việt chào mừng' },
    { title: '05. Nhật Ký Kiểm Toán Audit Logs (PC)', img: '/discord_screenshots/05_client_logs_pc.png', category: 'Client Web Portal', desc: 'Lịch sử hành vi kỷ luật, vi phạm bot và các sự kiện bảo mật realtime' },
    { title: '06. Đăng Nhập Master Admin (PC)', img: '/discord_screenshots/06_admin_login_pc.png', category: 'Master Admin Portal', desc: 'Cổng xác thực quản trị viên tối cao với token bảo mật mã hóa' },
    { title: '07. Master Admin Dashboard (PC)', img: '/discord_screenshots/07_admin_dashboard_pc.png', category: 'Master Admin Portal', desc: 'Trung tâm chỉ huy toàn cục: Uptime, WebSocket latency, máy chủ kết nối' },
    { title: '08. Cấu Hình Lệnh & Profile Cá Nhân (PC)', img: '/discord_screenshots/08_admin_commands_profile_pc.png', category: 'Master Admin Portal', desc: 'Quản trị hệ thống lệnh prefix mv và tùy biến menu hồ sơ người dùng' },
    { title: '09. Quản Lý Toàn Bộ Máy Chủ (PC)', img: '/discord_screenshots/09_admin_servers_pc.png', category: 'Master Admin Portal', desc: 'Danh sách server đang chạy bot, bật tắt bảo vệ hoặc cưỡng chế rời server' },
    { title: '10. Quản Lý License Key Bản Quyền (PC)', img: '/discord_screenshots/10_admin_licenses_pc.png', category: 'Master Admin Portal', desc: 'Tạo và kích hoạt key bản quyền thương mại theo gói PRO / VIP' },
    { title: '11. Hệ Thống Nhật Ký Admin (PC)', img: '/discord_screenshots/11_admin_logs_pc.png', category: 'Master Admin Portal', desc: 'Tra cứu toàn bộ thao tác quản trị cấp cao và trạng thái API' },
    { title: '12. Cài Đặt Toàn Cục Hệ Thống (PC)', img: '/discord_screenshots/12_admin_settings_pc.png', category: 'Master Admin Portal', desc: 'Tùy chỉnh Brand Name, Prefix, Ngôn ngữ TTS, Bot ID và Webhook URL' },
    { title: '13. Trang Hướng Dẫn Sử Dụng (PC)', img: '/discord_screenshots/13_page_guide_pc.png', category: 'Trang Phụ & Tài Liệu', desc: 'Tài liệu hướng dẫn trực quan dành riêng cho người dùng và khách mua' },
    { title: '14. Điều Khoản Dịch Vụ (PC)', img: '/discord_screenshots/14_page_terms_pc.png', category: 'Trang Phụ & Tài Liệu', desc: 'Văn bản quy định điều khoản thương mại và bảo hành dịch vụ' },
    { title: '15. Chính Sách Bảo Mật (PC)', img: '/discord_screenshots/15_page_privacy_pc.png', category: 'Trang Phụ & Tài Liệu', desc: 'Cam kết bảo mật dữ liệu, không lưu trữ token người dùng trái phép' },
    { title: '16. Client Overview (Mobile)', img: '/discord_screenshots/16_client_overview_mobile.png', category: 'Giao Diện Mobile', desc: 'Trải nghiệm mượt mà, tối ưu cảm ứng trên điện thoại thông minh' },
    { title: '17. Quản Lý Nhà Tù (Mobile)', img: '/discord_screenshots/17_client_prison_mute_mobile.png', category: 'Giao Diện Mobile', desc: 'Kỷ luật thành viên và xử lý vi phạm nhanh chóng trên điện thoại' },
    { title: '18. Bảo Vệ & Backup (Mobile)', img: '/discord_screenshots/18_client_protection_backup_mobile.png', category: 'Giao Diện Mobile', desc: 'Kích hoạt Lockdown khẩn cấp chỉ bằng một chạm trên di động' },
    { title: '19. Cấu Hình Voice (Mobile)', img: '/discord_screenshots/19_client_voice_mobile.png', category: 'Giao Diện Mobile', desc: 'Điều khiển bot vào phòng voice và kiểm tra phát âm thanh trên di động' },
    { title: '20. Admin Dashboard (Mobile)', img: '/discord_screenshots/20_admin_dashboard_mobile.png', category: 'Giao Diện Mobile', desc: 'Theo dõi chỉ số máy chủ và tình trạng bot mọi lúc mọi nơi trên smartphone' },
    { title: '21. Quản Lý Lệnh & Profile (Mobile)', img: '/discord_screenshots/21_admin_commands_profile_mobile.png', category: 'Giao Diện Mobile', desc: 'Tùy biến tham số và thiết lập hồ sơ tiện lợi qua màn hình dọc' },
]

export default function DiscordBotLandingPage() {
    const [copied, setCopied] = useState(false)
    const [activeImg, setActiveImg] = useState<string | null>(null)
    const [selectedCategory, setSelectedCategory] = useState<string>('all')

    const zipPath = 'C:\\Users\\Administrator\\Desktop\\Goi_Ban_Giao_Discord_Bot_V2.zip'
    const contactZalo = 'https://zalo.me'

    const handleCopyZip = () => {
        navigator.clipboard.writeText(zipPath)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const categories = ['all', 'Client Web Portal', 'Master Admin Portal', 'Giao Diện Mobile', 'Trang Phụ & Tài Liệu']

    const filteredScreenshots = selectedCategory === 'all'
        ? SCREENSHOTS_LIST
        : SCREENSHOTS_LIST.filter(item => item.category === selectedCategory)

    return (
        <div className="min-h-screen bg-[#0b0e17] text-slate-100 font-sans selection:bg-[#5865F2] selection:text-white">
            {/* Top Bar Announcement */}
            <div className="bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#1e1b4b] py-2.5 px-4 text-center text-xs md:text-sm font-semibold border-b border-[#5865F2]/30">
                <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5865F2] text-white font-extrabold text-[11px] uppercase tracking-wider shadow-sm">
                        BẢN QUYỀN THƯƠNG MẠI 2026
                    </span>
                    <span>TRỌN BỘ MÃ NGUỒN BOT DISCORD V2 & WEB PORTAL QUẢN TRỊ 4.0</span>
                    <span className="text-indigo-300 hidden md:inline">— Anti-Raid Đa Tầng, Treo Voice 24/7 Tiếng Việt & Hệ Thống License Key</span>
                </div>
            </div>

            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 bg-[#0b0e17]/90 backdrop-blur-md border-b border-indigo-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#5865F2] via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-[0_0_20px_rgba(88,101,242,0.5)]">
                            <Bot className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <span className="text-xl font-black bg-gradient-to-r from-indigo-400 via-purple-300 to-sky-400 bg-clip-text text-transparent">
                                HOANVI BOT V2
                            </span>
                            <span className="block text-[11px] font-semibold text-indigo-300 tracking-wider">
                                PRIVATE DISCORD GUARD & WEB PORTAL
                            </span>
                        </div>
                    </div>

                    <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <a href="#features" className="hover:text-indigo-400 transition-colors">Tính Năng Vượt Trội</a>
                        <a href="#screenshots" className="hover:text-indigo-400 transition-colors">21 Ảnh UI Showcase</a>
                        <a href="#admin-portal" className="hover:text-indigo-400 transition-colors">Master Admin & Key</a>
                        <a href="#tech" className="hover:text-indigo-400 transition-colors">Kiến Trúc Kỹ Thuật</a>
                        <a href="#pricing" className="hover:text-indigo-400 transition-colors">Bảng Giá Source</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleCopyZip}
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-[#5865F2]/20 hover:bg-[#5865F2]/30 text-indigo-300 border border-[#5865F2]/40 transition-all flex items-center gap-2"
                        >
                            <Copy className="w-4 h-4" />
                            <span>{copied ? 'Đã Copy Đường Dẫn!' : 'Đường Dẫn File Zip'}</span>
                        </button>
                        <a
                            href="#pricing"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-gradient-to-r from-[#5865F2] via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-lg shadow-[#5865F2]/30 transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            <span>Mua Source Code</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-12 pb-24 overflow-hidden">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-[#5865F2]/15 blur-[150px] pointer-events-none rounded-full" />
                <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/15 blur-[130px] pointer-events-none rounded-full" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/40 text-indigo-300 text-xs font-semibold mb-6 shadow-inner">
                            <Sparkles className="w-4 h-4 text-indigo-400" />
                            <span>Mã Nguồn Bot Discord Đẳng Cấp Nhất Phục Vụ Kinh Doanh Dịch Vụ Server</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                            SIÊU PHẨM <span className="bg-gradient-to-r from-[#5865F2] via-indigo-400 to-purple-400 bg-clip-text text-transparent">BOT DISCORD V2</span> & WEB PORTAL QUẢN TRỊ ĐA TẦNG
                        </h1>

                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                            Giải pháp toàn diện bảo vệ máy chủ Discord chống phá hoại (Anti-Raid, Anti-Nuke), hệ thống Nhà Tù Kỷ Luật biệt giam, Treo Voice 24/7 phát giọng nói tiếng Việt, Sao Lưu Tự Động kênh/role và tích hợp trọn bộ Web Portal kèm License Key thương mại.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="#pricing"
                                className="px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-gradient-to-r from-[#5865F2] via-indigo-600 to-purple-600 hover:scale-[1.02] active:scale-[0.98] text-white shadow-xl shadow-[#5865F2]/25 transition-all flex items-center gap-2"
                            >
                                <Zap className="w-5 h-5" />
                                <span>Xem Bảng Giá & Sở Hữu Ngay</span>
                            </a>
                            <a
                                href="#screenshots"
                                className="px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-all flex items-center gap-2"
                            >
                                <Eye className="w-5 h-5 text-indigo-400" />
                                <span>Xem 21 Ảnh Chụp Thực Tế</span>
                            </a>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800">
                        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                            <div className="text-2xl sm:text-3xl font-black text-indigo-400 mb-1">03 Lần</div>
                            <div className="text-xs text-slate-400 font-medium">Ngưỡng Chống Raid Auto-Kick</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                            <div className="text-2xl sm:text-3xl font-black text-purple-400 mb-1">24/7 Voice</div>
                            <div className="text-xs text-slate-400 font-medium">Treo Phòng & Chào TTS Tiếng Việt</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                            <div className="text-2xl sm:text-3xl font-black text-emerald-400 mb-1">02 Cổng Web</div>
                            <div className="text-xs text-slate-400 font-medium">Client Dashboard & Master Admin</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                            <div className="text-2xl sm:text-3xl font-black text-amber-400 mb-1">100% Sạch</div>
                            <div className="text-xs text-slate-400 font-medium">Không Dữ Liệu Khách Cũ</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Features Grid */}
            <section id="features" className="py-20 bg-slate-900/40 border-y border-slate-800/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-xs font-bold tracking-widest uppercase text-indigo-400 mb-2">
                            TÍNH NĂNG ĐỘC QUYỀN
                        </h2>
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                            Bộ Công Cụ Toàn Năng Cho Chủ Máy Chủ & Người Bán Bot
                        </h3>
                        <p className="mt-4 text-sm sm:text-base text-slate-400">
                            Không chỉ là một bot Discord thông thường, Hoàn Vị V2 là một hệ sinh thái đầy đủ từ bot lõi, giao diện web cho khách, đến trang quản trị bản quyền License cho người kinh doanh.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* 1. Anti Raid */}
                        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/70 to-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-5 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">Anti-Raid & Anti-Nuke Đa Tầng</h4>
                            <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                Giám sát hành vi xóa channel, xóa role, kick hoặc ban thành viên hàng loạt. Khi đạt ngưỡng vi phạm (mặc định 3 lần), bot tự động tước quyền quản trị viên và trừng phạt kẻ phá hoại ngay lập tức.
                            </p>
                            <div className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Ngưỡng trừng phạt tùy chỉnh
                            </div>
                        </div>

                        {/* 2. Prison & Mute */}
                        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/70 to-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5 group-hover:scale-110 transition-transform">
                                <Lock className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">Nhà Tù Kỷ Luật Biệt Giam (Prison)</h4>
                            <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                Tước toàn bộ vai trò (role) của kẻ gây rối, tống vào phòng giam kỷ luật, chặn toàn bộ quyền xem các kênh khác. Hỗ trợ cấm chat, cấm voice và tự động trả lại role ban đầu khi hết hạn phạt.
                            </p>
                            <div className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Lưu và phục hồi role gốc 100%
                            </div>
                        </div>

                        {/* 3. Voice 24/7 */}
                        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/70 to-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-5 group-hover:scale-110 transition-transform">
                                <Volume2 className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">Treo Voice 24/7 & Chào Giọng Nói TTS</h4>
                            <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                Duy trì kết nối phòng thoại liên tục không bị Discord kick vì không hoạt động. Tích hợp tính năng đọc lời chào mừng bằng giọng đọc tiếng Việt truyền cảm khi có thành viên mới bước vào phòng thoại.
                            </p>
                            <div className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Giọng đọc TTS tự nhiên, không delay
                            </div>
                        </div>

                        {/* 4. Auto Backup */}
                        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/70 to-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                                <RefreshCw className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">Sao Lưu Cấu Trúc Server Tự Động</h4>
                            <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                Tự động chụp lại toàn bộ cây danh mục channel, các vai trò quyền hạn và cài đặt server định kỳ mỗi 2 ngày/lần. Hỗ trợ gửi bản backup về Discord Webhook riêng tư và khôi phục nhanh chỉ với 1 click.
                            </p>
                            <div className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> An tâm tuyệt đối trước hacker/nuker
                            </div>
                        </div>

                        {/* 5. Web Client Dashboard */}
                        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/70 to-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                                <Layers className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">Giao Diện Web Portal Cho Khách Hàng</h4>
                            <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                Khách hàng sở hữu server không cần nhớ cú pháp câu lệnh Discord rườm rà. Chỉ cần mở trình duyệt là có thể bật tắt Anti-Raid, quản lý danh sách giam giữ, cấu hình kênh thoại trực quan.
                            </p>
                            <div className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Responsive cả trên PC và Smartphone
                            </div>
                        </div>

                        {/* 6. Commercial License */}
                        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/70 to-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 transition-transform">
                                <Key className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-white mb-2">Master Admin & Quản Lý Bản Quyền Key</h4>
                            <p className="text-sm text-slate-400 leading-relaxed mb-4">
                                Phân hệ dành riêng cho bạn làm chủ dịch vụ: Sinh License Key bán cho khách theo gói 30 ngày hoặc vĩnh viễn, xem danh sách toàn bộ server đang sử dụng bot, ngắt quyền khi khách hết hạn dịch vụ.
                            </p>
                            <div className="text-xs font-semibold text-indigo-400 flex items-center gap-1">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Tự động hóa mô hình kinh doanh SaaS
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Screenshots Showcase Section */}
            <section id="screenshots" className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-3">
                            <Eye className="w-3.5 h-3.5 text-indigo-400" />
                            <span>BỘ ẢNH GIAO DIỆN FULL HD THỰC TẾ (21 ẢNH)</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                            Minh Chứng Thực Tế Từng Phân Hệ Giao Diện
                        </h2>
                        <p className="mt-3 text-sm text-slate-400">
                            Tất cả ảnh chụp màn hình trực tiếp từ phiên bản thương mại đang hoạt động. Bấm vào bất kỳ ảnh nào để xem kích thước lớn phóng to chi tiết.
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-[#5865F2] text-white shadow-lg shadow-[#5865F2]/30'
                                        : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                                }`}
                            >
                                {cat === 'all' ? 'Tất Cả (21 Ảnh)' : cat}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredScreenshots.map((item, idx) => (
                            <div
                                key={idx}
                                onClick={() => setActiveImg(item.img)}
                                className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-indigo-500/60 transition-all cursor-pointer shadow-lg hover:shadow-indigo-500/10"
                            >
                                <div className="aspect-[16/10] bg-slate-950 relative overflow-hidden flex items-center justify-center">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs">
                                        <Eye className="w-5 h-5 text-indigo-400" />
                                        <span>Bấm Để Phóng To</span>
                                    </div>
                                    <div className="absolute top-2.5 left-2.5">
                                        <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-bold text-indigo-300 border border-indigo-500/30 uppercase">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-white text-sm mb-1 group-hover:text-indigo-300 transition-colors">
                                        {item.title}
                                    </h4>
                                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            {activeImg && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                    onClick={() => setActiveImg(null)}
                >
                    <div className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center">
                        <button
                            onClick={() => setActiveImg(null)}
                            className="absolute -top-12 right-0 px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700"
                        >
                            ✕ Đóng [Esc]
                        </button>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={activeImg}
                            alt="Screenshot phóng to"
                            className="max-h-[85vh] w-auto object-contain rounded-xl border border-slate-700 shadow-2xl"
                        />
                    </div>
                </div>
            )}

            {/* Architecture / Tech Stack Section */}
            <section id="tech" className="py-20 bg-slate-900/60 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-4">
                                <Terminal className="w-3.5 h-3.5" />
                                <span>KIẾN TRÚC HIỆN ĐẠI & TỐI ƯU TÀI NGUYÊN</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
                                Viết Bằng Node.js 20+ & Discord.js 14 Chuẩn Công Nghiệp
                            </h2>
                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                                Hệ thống được thiết kế với tiêu chí: Nhẹ nhất, tiêu tốn ít RAM nhất và không phụ thuộc vào các dịch vụ bên thứ ba phức tạp. Khách mua có thể dễ dàng chạy trên bất kỳ VPS Linux hay Windows giá rẻ nào (kể cả VPS 1 Core 1GB RAM).
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Discord.js v14 & Slash Commands Chuẩn Discord</h4>
                                        <p className="text-xs text-slate-400 mt-0.5">Tương thích toàn diện quy chuẩn Discord API mới nhất, hỗ trợ cả Slash command (/) và lệnh tiền tố (mv).</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Cơ Chế JSON Store Zero-Dependency</h4>
                                        <p className="text-xs text-slate-400 mt-0.5">Lưu trữ trực tiếp dữ liệu cấu hình vào file JSON nội bộ siêu tốc, không cần cài đặt SQL Server hay MongoDB nặng nề.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">REST API Web Server Tích Hợp Sẵn</h4>
                                        <p className="text-xs text-slate-400 mt-0.5">Web dashboard chạy đồng thời cùng Bot trên 1 tiến trình Node duy nhất, tối ưu 100% dung lượng RAM chỉ tốn ~80-120MB.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Bàn Giao Zero-Leak Chuẩn Tuyệt Đối</h4>
                                        <p className="text-xs text-slate-400 mt-0.5">Đã làm sạch toàn bộ Webhook cũ, tài khoản server cũ và log thử nghiệm. Khách chỉ cần cắm Bot Token mới là chạy.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tech Spec Card */}
                        <div className="bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 relative">
                            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                                <span className="text-xs font-mono text-indigo-400">spec_manifest.json</span>
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                    STABLE V2.4.0
                                </span>
                            </div>

                            <div className="space-y-3 font-mono text-xs">
                                <div className="flex justify-between py-1.5 border-b border-slate-900">
                                    <span className="text-slate-400">Node.js Runtime:</span>
                                    <span className="text-slate-200 font-semibold">Node.js 20.x hoặc 22.x LTS</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-900">
                                    <span className="text-slate-400">Discord Engine:</span>
                                    <span className="text-indigo-300 font-semibold">discord.js v14.16.x</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-900">
                                    <span className="text-slate-400">Web Portal Port:</span>
                                    <span className="text-slate-200 font-semibold">Port 3000 (Tùy biến được)</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-900">
                                    <span className="text-slate-400">Bộ Nhớ RAM Yêu Cầu:</span>
                                    <span className="text-emerald-400 font-semibold">Tối thiểu 512MB RAM</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-900">
                                    <span className="text-slate-400">Dung Lượng Source:</span>
                                    <span className="text-amber-400 font-semibold">12.43 MB (File ZIP Siêu Nhẹ)</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-900">
                                    <span className="text-slate-400">Tài Khoản Admin Web:</span>
                                    <span className="text-slate-200 font-semibold">admin / admin123456</span>
                                </div>
                                <div className="flex justify-between py-1.5">
                                    <span className="text-slate-400">Prefix Lệnh Bot:</span>
                                    <span className="text-purple-400 font-semibold">mv (Đổi được trong Web)</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-slate-800">
                                <div className="text-[11px] text-slate-400 mb-2 font-mono">Đường dẫn file bàn giao trên máy chủ:</div>
                                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono text-indigo-300 break-all">
                                    <span>C:\Users\Administrator\Desktop\Goi_Ban_Giao_Discord_Bot_V2.zip</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Tiers Section */}
            <section id="pricing" className="py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-extrabold uppercase tracking-wider">
                            BẢNG GIÁ NIÊM YẾT MINH BẠCH
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
                            Chọn Gói Sở Hữu Phù Hợp Nhu Cầu
                        </h2>
                        <p className="mt-4 text-sm sm:text-base text-slate-400">
                            Bàn giao đầy đủ source code, quyền sở hữu vĩnh viễn, không thu phí duy trì hàng tháng.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Gói 1: Source Code */}
                        <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between">
                            <div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                    GÓI CƠ BẢN
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2">Full Source Code</h3>
                                <p className="text-xs text-slate-400 mb-6">Dành cho anh em dev hoặc người đã biết cài đặt Node.js tự quản trị.</p>

                                <div className="mb-6">
                                    <div className="text-3xl font-black text-white">899.000 ₫</div>
                                    <div className="text-xs text-slate-400 mt-1">Thanh toán một lần duy nhất</div>
                                </div>

                                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 border-t border-slate-800 pt-6">
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Full Source Code Node.js 20+
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> File Database Sạch (data/store.json)
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Cả 2 Web Portal (Client & Admin)
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Bộ 21 Ảnh Chụp Giao Diện Full HD
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Tài Liệu Hướng Dẫn Cài Đặt Chi Tiết
                                    </li>
                                </ul>
                            </div>

                            <a
                                href={contactZalo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all block"
                            >
                                Đặt Mua Gói Code
                            </a>
                        </div>

                        {/* Gói 2: Setup Trọn Gói A-Z (Best Choice) */}
                        <div className="p-8 rounded-3xl bg-gradient-to-b from-indigo-950/60 to-slate-900/90 border-2 border-[#5865F2] shadow-2xl shadow-[#5865F2]/20 relative flex flex-col justify-between">
                            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#5865F2] text-white font-black text-[11px] uppercase tracking-wider shadow-md">
                                ĐƯỢC CHỌN NHIỀU NHẤT
                            </div>

                            <div>
                                <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">
                                    GÓI SETUP TOÀN DIỆN
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2">Setup Trọn Gói A-Z</h3>
                                <p className="text-xs text-slate-300 mb-6">Được hỗ trợ cài đặt từ A đến Z lên VPS, bàn giao bot chạy 24/7 nhận ngay.</p>

                                <div className="mb-6">
                                    <div className="text-3xl font-black text-white">1.390.000 ₫</div>
                                    <div className="text-xs text-indigo-300 mt-1">Bao gồm toàn bộ công setup & cấu hình</div>
                                </div>

                                <ul className="space-y-3 text-xs sm:text-sm text-slate-200 border-t border-indigo-500/30 pt-6">
                                    <li className="flex items-center gap-2.5 font-medium">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Toàn bộ quyền lợi của Gói 1
                                    </li>
                                    <li className="flex items-center gap-2.5 font-medium">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Cài đặt & khởi chạy trực tiếp lên VPS của bạn
                                    </li>
                                    <li className="flex items-center gap-2.5 font-medium">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Cấu hình Discord Bot Token, OAuth & Quyền hạn
                                    </li>
                                    <li className="flex items-center gap-2.5 font-medium">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Cấu hình PM2 tự khởi động lại khi server restart
                                    </li>
                                    <li className="flex items-center gap-2.5 font-medium">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Trỏ Domain & Cài đặt chứng chỉ SSL cho Web Portal
                                    </li>
                                    <li className="flex items-center gap-2.5 font-medium">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Bảo hành kỹ thuật vận hành 30 ngày
                                    </li>
                                </ul>
                            </div>

                            <a
                                href={contactZalo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center bg-gradient-to-r from-[#5865F2] via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-lg shadow-[#5865F2]/40 transition-all block"
                            >
                                Đăng Ký Setup Ngay
                            </a>
                        </div>

                        {/* Gói 3: Custom Brand */}
                        <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between">
                            <div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                    GÓI THƯƠNG HIỆU RIÊNG
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2">Custom Brand Doanh Nghiệp</h3>
                                <p className="text-xs text-slate-400 mb-6">Tùy biến toàn bộ logo, tên gọi, tính năng theo thương hiệu độc quyền của bạn.</p>

                                <div className="mb-6">
                                    <div className="text-3xl font-black text-white">2.190.000 ₫</div>
                                    <div className="text-xs text-slate-400 mt-1">Bàn giao độc quyền theo thương hiệu</div>
                                </div>

                                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 border-t border-slate-800 pt-6">
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Toàn bộ quyền lợi của Gói 1 & Gói 2
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Đổi tên Bot, Avatar, Banner, Giới thiệu riêng
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Đổi Prefix, giao diện màu sắc Web Portal theo yêu cầu
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Thêm 2-3 câu lệnh Discord theo ý tưởng của bạn
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Hỗ trợ kỹ thuật ưu tiên 24/7 trong 60 ngày
                                    </li>
                                </ul>
                            </div>

                            <a
                                href={contactZalo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all block"
                            >
                                Liên Hệ Tư Vấn Custom
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section className="py-20 bg-slate-900/50 border-t border-slate-800">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-black text-white">
                            Tại Sao Nên Sở Hữu Hoàn Vị Bot V2 Thay Vì Dùng Bot Công Cộng?
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 text-slate-400">
                                    <th className="py-4 px-4 font-bold">Tiêu Chí So Sánh</th>
                                    <th className="py-4 px-4 font-bold text-red-400">Bot Public / Miễn Phí Khác</th>
                                    <th className="py-4 px-4 font-bold text-indigo-400 bg-indigo-950/40 rounded-t-xl">Hoàn Vị Bot V2 (Sở Hữu Riêng)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                                <tr>
                                    <td className="py-3.5 px-4 font-semibold text-slate-300">Quyền Kiểm Soát Dữ Liệu</td>
                                    <td className="py-3.5 px-4 text-slate-400">Dữ liệu nằm trên máy chủ người khác, nguy cơ rò rỉ</td>
                                    <td className="py-3.5 px-4 font-bold text-emerald-400 bg-indigo-950/20">Chạy trên VPS của bạn, 100% riêng tư tuyệt đối</td>
                                </tr>
                                <tr>
                                    <td className="py-3.5 px-4 font-semibold text-slate-300">Treo Voice 24/7 & TTS</td>
                                    <td className="py-3.5 px-4 text-slate-400">Phải trả phí hàng tháng đắt đỏ hoặc bị ngắt kết nối</td>
                                    <td className="py-3.5 px-4 font-bold text-emerald-400 bg-indigo-950/20">Treo 24/7 vĩnh viễn, phát giọng nói tiếng Việt mượt mà</td>
                                </tr>
                                <tr>
                                    <td className="py-3.5 px-4 font-semibold text-slate-300">Tính Năng Anti-Raid</td>
                                    <td className="py-3.5 px-4 text-slate-400">Hay bị bypass, delay xử lý do quá tải server chung</td>
                                    <td className="py-3.5 px-4 font-bold text-emerald-400 bg-indigo-950/20">Phản hồi mili-giây, trừng phạt kẻ phá hoại tức thì</td>
                                </tr>
                                <tr>
                                    <td className="py-3.5 px-4 font-semibold text-slate-300">Giao Diện Web Quản Trị</td>
                                    <td className="py-3.5 px-4 text-slate-400">Không có hoặc quảng cáo dày đặc</td>
                                    <td className="py-3.5 px-4 font-bold text-emerald-400 bg-indigo-950/20">2 Cổng Web Client & Master Admin sạch sẽ, bảo mật cao</td>
                                </tr>
                                <tr>
                                    <td className="py-3.5 px-4 font-semibold text-slate-300">Khả Năng Thương Mại Hóa</td>
                                    <td className="py-3.5 px-4 text-slate-400">Không thể mang đi bán lại kiếm tiền</td>
                                    <td className="py-3.5 px-4 font-bold text-emerald-400 bg-indigo-950/20">Tạo License Key bán dịch vụ cho hàng trăm server khác</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-slate-950 border-t border-slate-800 text-center text-xs text-slate-500">
                <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <Bot className="w-5 h-5 text-indigo-400" />
                        <span className="font-bold text-slate-300">HoanVi Discord Bot V2 Commercial Suite</span>
                    </div>
                    <div>
                        Phát triển & Bàn giao bởi <span className="text-indigo-400 font-semibold">Nemark Digital</span> • Sạch 100% Dữ Liệu
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="#features" className="hover:text-slate-300">Tính Năng</a>
                        <a href="#screenshots" className="hover:text-slate-300">Ảnh UI</a>
                        <a href="#pricing" className="hover:text-slate-300">Bảng Giá</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
