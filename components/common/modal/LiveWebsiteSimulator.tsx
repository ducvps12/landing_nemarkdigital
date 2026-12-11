'use client'

import React, { useState } from 'react'
import {
    Search,
    Menu,
    X,
    ShoppingCart,
    Phone,
    Star,
    CheckCircle,
    ArrowRight,
    Sparkles,
    Shield,
    ChevronDown,
    Award,
    Clock,
    UserCheck,
    Send,
    MessageCircle,
    Heart,
    Zap,
    Play,
    Volume2,
    Calendar,
    Check,
    ExternalLink,
    Lock,
    Coffee,
    Home,
    Grid,
    SlidersHorizontal,
    ShoppingBag,
    HelpCircle,
    Truck,
    RotateCcw,
    ShieldCheck,
    Filter,
    Camera,
    Activity,
    Layers,
    Compass,
    Key,
    Wifi,
    Fingerprint,
    Eye,
    Video,
    Sliders,
    Building2,
    ArrowUpCircle,
    Maximize2,
    BookOpen,
    GraduationCap,
    Award as Trophy,
    Mic,
    FileText,
    TrendingUp,
    Globe,
    Gem,
    Crown,
    Tag,
    Flame,
    Gauge,
    RefreshCw,
    Percent,
    Dumbbell
} from 'lucide-react'
import { WebsiteTemplate } from '@/lib/websiteData'

interface LiveWebsiteSimulatorProps {
    product: WebsiteTemplate
    device: 'desktop' | 'tablet' | 'mobile'
    onOpenContactModal?: () => void
}

export default function LiveWebsiteSimulator({
    product,
    device,
    onOpenContactModal
}: LiveWebsiteSimulatorProps) {
    const isMobileView = device === 'mobile' || device === 'tablet'

    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [activeTab, setActiveTab] = useState('all')
    const [cartCount, setCartCount] = useState(3)
    const [showNotification, setShowNotification] = useState<string | null>(null)
    const [likedItems, setLikedItems] = useState<Record<string, boolean>>({})

    // Interactive Tarot widget state
    const [isTarotRevealed, setIsTarotRevealed] = useState(false)
    // Interactive IELTS widget state
    const [aiSpeakingScore, setAiSpeakingScore] = useState('8.5')
    const [isAIEvaluating, setIsAIEvaluating] = useState(false)
    // Interactive Korean quiz widget state
    const [selectedKoreanQuiz, setSelectedKoreanQuiz] = useState<number | null>(null)
    const [koreanQuizResult, setKoreanQuizResult] = useState<string | null>(null)
    const [koreanQuizAnswers, setKoreanQuizAnswers] = useState<Record<number, number>>({})
    // Interactive Coffee selector widget state
    const [coffeeType, setCoffeeType] = useState('shop')
    // Interactive Skin Analysis widget state
    const [selectedSkinType, setSelectedSkinType] = useState('dry')
    // Interactive Smartlock 3D Face ID test state
    const [isFaceScanning, setIsFaceScanning] = useState(false)
    const [scanUnlocked, setScanUnlocked] = useState(false)
    // Interactive Elevator estimator state
    const [elevatorFloors, setElevatorFloors] = useState(4)
    const [elevatorFinish, setElevatorFinish] = useState<'gold' | 'glass' | 'steel'>('gold')
    // Interactive Chinese 1688 chat state
    const [chatStep, setChatStep] = useState(1)

    // Interactive Fashion states (Maison De Rose)
    const [fashionTab, setFashionTab] = useState<'all' | 'dress' | 'office'>('all')
    const [fashionHeight, setFashionHeight] = useState(162)
    const [fashionWeight, setFashionWeight] = useState(50)
    const [selectedFashionSize, setSelectedFashionSize] = useState<string | null>(null)

    // Interactive Jewelry states (Aurum Haute Joaillerie)
    const [jewelryTab, setJewelryTab] = useState<'all' | 'rings' | 'necklaces' | 'bracelets'>('all')
    const [jewelryCarat, setJewelryCarat] = useState('1.0')
    const [jewelryClarity, setJewelryClarity] = useState('VVS1')
    const [jewelryColor, setJewelryColor] = useState('D')
    const [isGiaVerifying, setIsGiaVerifying] = useState(false)
    const [giaVerified, setGiaVerified] = useState(false)

    // Interactive SIM states (Nemark SIM VIP)
    const [simSearch, setSimSearch] = useState('')
    const [simCarrier, setSimCarrier] = useState('all')
    const [simPrefix, setSimPrefix] = useState('all')
    const [simType, setSimType] = useState('all')
    const [simInstallmentMonths, setSimInstallmentMonths] = useState(12)
    const [simPrepayPercent, setSimPrepayPercent] = useState(30)
    const [selectedSimPrice, setSelectedSimPrice] = useState<number>(450000000)
    const [selectedSimNumber, setSelectedSimNumber] = useState<string>('091.888.9999')

    // Interactive Sports Ball states (Molten Sport VN)
    const [ballTab, setBallTab] = useState<'all' | 'football' | 'basketball' | 'volleyball'>('all')
    const [ballPressure, setBallPressure] = useState(0.8)
    const [selectedBallCategory, setSelectedBallCategory] = useState<'football' | 'basketball' | 'volleyball'>('football')
    const [isTestingBounce, setIsTestingBounce] = useState(false)
    const [bounceResult, setBounceResult] = useState<{ height: number; status: string; type: 'success' | 'warning' | 'danger' } | null>(null)

    // Interactive GC Nature Korean Cosmetics states
    const [gcCategory, setGcCategory] = useState<'all' | 'face' | 'hair' | 'body' | 'makeup' | 'gift'>('all')
    const [gcCartCount, setGcCartCount] = useState(2)
    const [gcSearchTerm, setGcSearchTerm] = useState('')
    const [gcCouponCode, setGcCouponCode] = useState('GCNATURE23')

    const notify = (msg: string) => {
        setShowNotification(msg)
        setTimeout(() => setShowNotification(null), 3200)
    }

    const toggleLike = (id: string) => {
        setLikedItems(prev => ({ ...prev, [id]: !prev[id] }))
        notify(!likedItems[id] ? 'Đã thêm vào danh sách yêu thích!' : 'Đã xóa khỏi yêu thích')
    }

    const scrollToSection = (sectionId: string) => {
        setIsSidebarOpen(false)
        const el = document.getElementById(sectionId)
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    const slug = product.slug

    // =========================================================================
    // UNIVERSAL MOBILE SIDEBAR DRAWER COMPONENT
    // Pin directly to device viewport via position: fixed
    // =========================================================================
    const renderMobileDrawer = (
        brandName: string,
        navItems: { label: string; sectionId: string; icon?: string; badge?: string }[],
        theme: { bg: string; text: string; accent: string; border: string; btnBg: string; btnText: string }
    ) => {
        if (!isMobileView || !isSidebarOpen) return null

        return (
            <div
                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 }}
                className="flex font-sans"
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />

                {/* Drawer Content */}
                <div
                    style={{ backgroundColor: theme.bg, color: theme.text }}
                    className={`relative w-[280px] max-w-[85%] h-full shadow-2xl flex flex-col justify-between p-5 z-10 border-r ${theme.border} animate-in slide-in-from-left duration-200 overflow-y-auto`}
                >
                    <div>
                        {/* Drawer Header */}
                        <div className={`flex items-center justify-between pb-3.5 border-b ${theme.border} mb-4`}>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-base tracking-wide">{brandName}</span>
                            </div>
                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/10 transition-colors cursor-pointer"
                                title="Đóng menu"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Drawer Nav Links */}
                        <div className="space-y-1.5 text-xs font-bold uppercase tracking-wider">
                            {navItems.map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => scrollToSection(item.sectionId)}
                                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all cursor-pointer hover:bg-white/10`}
                                >
                                    <span className="flex items-center gap-2">
                                        {item.icon && <span>{item.icon}</span>}
                                        <span>{item.label}</span>
                                    </span>
                                    {item.badge && (
                                        <span
                                            style={{ backgroundColor: theme.accent, color: theme.btnText }}
                                            className="px-1.5 py-0.5 text-[9px] font-extrabold rounded-md uppercase"
                                        >
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Quick Contact Box */}
                        <div className="mt-6 p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs">
                            <div className="text-[11px] text-slate-400 mb-1">Hotline tư vấn 24/7:</div>
                            <a href="tel:0566229321" className="font-bold text-sm tracking-wider flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5" />
                                <span>0566.229.321</span>
                            </a>
                            <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span>Chuyên viên đang trực tuyến</span>
                            </div>
                        </div>
                    </div>

                    {/* Drawer Bottom CTA */}
                    <div className={`pt-4 border-t ${theme.border}`}>
                        <button
                            onClick={() => {
                                setIsSidebarOpen(false)
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            style={{ backgroundColor: theme.btnBg, color: theme.btnText }}
                            className="w-full py-3 font-bold text-xs uppercase rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                        >
                            <span>ĐẶT CỌC MẪU NÀY (100K)</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // =========================================================================
    // 1. WEBSITE KHÓA CỬA THÔNG MINH (KRONOS SMARTLOCK - EXACT SMARTLOCK_UI_MOCKUP)
    // =========================================================================
    if (slug.includes('khoa-cua') || slug.includes('smartlock')) {
        return (
            <div className="w-full min-h-full bg-[#0C1017] text-slate-100 flex flex-col relative font-sans">
                {showNotification && (
                    <div className="absolute top-16 right-4 z-50 bg-[#141B26] text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-cyan-500/30">
                        <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                {/* Header */}
                <header className="sticky top-0 z-40 bg-[#0C1017]/95 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shrink-0 shadow-md">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                                title="Mở menu"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('sl-hero')} className="flex items-center gap-2 cursor-pointer">
                            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                                <Lock className="w-4 h-4" />
                            </div>
                            <div>
                                <span className="font-black text-lg tracking-wider text-white">KRONOS</span>
                                <span className="text-[10px] text-cyan-400 block font-bold tracking-widest -mt-1">SMARTLOCK</span>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-300">
                            <button onClick={() => scrollToSection('sl-hero')} className="text-cyan-400">Trang Chủ</button>
                            <button onClick={() => scrollToSection('sl-models')} className="hover:text-white">Dòng Khóa Flagship</button>
                            <button onClick={() => scrollToSection('sl-matrix')} className="hover:text-white">Bảng So Sánh</button>
                            <button onClick={() => scrollToSection('sl-demo')} className="text-cyan-400 flex items-center gap-1">
                                <Fingerprint className="w-3.5 h-3.5" />
                                <span>Thử Nghiệm Face ID</span>
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button onClick={onOpenContactModal} className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase rounded-xl shadow cursor-pointer">
                            TƯ VẤN LẮP ĐẶT
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'KRONOS SMARTLOCK',
                    [
                        { label: 'Trang Chủ', sectionId: 'sl-hero', icon: '🏠' },
                        { label: 'Dòng Khóa Flagship', sectionId: 'sl-models', icon: '🔐', badge: 'HOT' },
                        { label: 'Bảng So Sánh Tính Năng', sectionId: 'sl-matrix', icon: '📊' },
                        { label: 'Mô Phỏng Quét Face ID', sectionId: 'sl-demo', icon: '👁️', badge: 'DEMO' },
                    ],
                    { bg: '#0C1017', text: '#F1F5F9', accent: '#00A3FF', border: 'border-slate-800', btnBg: '#00A3FF', btnText: '#000000' }
                )}

                {/* Hero */}
                <section id="sl-hero" className={`px-4 sm:px-10 py-10 sm:py-16 text-center border-b border-slate-800 bg-gradient-to-b from-[#0C1017] via-[#111927] to-[#0C1017]`}>
                    <div className="max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                            🛡️ GERMAN 3D FACE ID & BIOMETRIC TECHNOLOGY
                        </span>
                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                            Khóa Cửa Thông Minh <br />
                            <span className="text-cyan-400">3D Face ID & Sinh Trắc Học</span> Đỉnh Cao
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                            Bảo vệ ngôi nhà đa tầng với nhận diện tĩnh mạch, cảm biến vân tay FPC Thụy Điển 0.3s, chuông hình góc rộng 160° và mã hóa ngân hàng AES-256.
                        </p>

                        {/* Interactive Hero Lock Visual */}
                        <div className="py-6 flex justify-center">
                            <div className="relative p-6 rounded-3xl bg-gradient-to-b from-slate-900 to-[#141B26] border border-cyan-500/30 shadow-[0_0_50px_rgba(0,163,255,0.15)] max-w-sm w-full text-center">
                                <div className="w-20 h-20 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 animate-pulse">
                                    <Fingerprint className="w-10 h-10" />
                                </div>
                                <div className="font-black text-white text-base">KRONOS PRO FACE 3D</div>
                                <div className="text-xs text-cyan-400 mt-0.5">Dual-Core AI Biometric Chip</div>
                                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800 text-[11px]">
                                    <div>
                                        <div className="font-bold text-cyan-400 text-sm">0.3s</div>
                                        <div className="text-slate-500">Nhận diện</div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-cyan-400 text-sm">AES-256</div>
                                        <div className="text-slate-500">Bảo mật</div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-cyan-400 text-sm">100K+</div>
                                        <div className="text-slate-500">Tin dùng</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-2">
                            <button onClick={() => scrollToSection('sl-models')} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase rounded-xl shadow cursor-pointer">
                                XEM 3 DÒNG KHÓA FLAGSHIP
                            </button>
                            <button onClick={() => scrollToSection('sl-demo')} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase rounded-xl border border-slate-700 cursor-pointer">
                                TEST MỞ KHÓA MÔ PHỎNG
                            </button>
                        </div>
                    </div>
                </section>

                {/* 3 Flagship Models */}
                <section id="sl-models" className="py-12 px-4 max-w-5xl mx-auto w-full">
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block mb-1">
                            BỘ SƯU TẬP 2026
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white">
                            3 Kiệt Tác Khóa Thông Minh
                        </h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-3 gap-6'}`}>
                        {[
                            {
                                id: 'sl1',
                                name: 'Villa Luxury Gold 24K',
                                tag: 'ĐỈNH CAO BIỆT THỰ',
                                price: '14.890.000 đ',
                                old: '17.500.000 đ',
                                desc: 'Hợp kim kẽm mạ vàng 24K nguyên khối, nhận diện khuôn mặt 3D và tĩnh mạch bàn tay, chuông hình góc rộng.',
                                icon: '👑'
                            },
                            {
                                id: 'sl2',
                                name: 'Slim Xingfa Aluminum Glass Lock',
                                tag: 'CHUYÊN NHÔM XINGFA',
                                price: '6.890.000 đ',
                                old: '8.200.000 đ',
                                desc: 'Thiết kế thân khóa siêu mỏng chỉ 38mm, vừa vặn tuyệt đối cho cửa nhôm Xingfa và cửa kính lùa, chống nước IP65.',
                                icon: '🚪'
                            },
                            {
                                id: 'sl3',
                                name: 'Pro Face 3D Video Doorbell',
                                tag: 'BÁN CHẠY NHẤT',
                                price: '9.450.000 đ',
                                old: '11.200.000 đ',
                                desc: 'Camera góc siêu rộng 160° chuẩn 2K, đàm thoại video 2 chiều trực tiếp qua smartphone, mở khóa từ xa qua WiFi.',
                                icon: '📹'
                            },
                        ].map(item => (
                            <div key={item.id} className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between hover:border-cyan-500/50 transition-all">
                                <div>
                                    <div className="relative aspect-video bg-slate-950 rounded-xl mb-3 flex items-center justify-center text-4xl border border-slate-800">
                                        <span>{item.icon}</span>
                                        <span className="absolute top-2 left-2 px-2 py-0.5 bg-cyan-500 text-slate-950 text-[10px] font-black rounded">
                                            {item.tag}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-sm text-white mb-1">{item.name}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-500 line-through">{item.old}</div>
                                        <div className="font-black text-cyan-400 text-sm">{item.price}</div>
                                    </div>
                                    <button
                                        onClick={() => { setCartCount(c => c + 1); notify(`Đã thêm ${item.name} vào danh sách đặt hàng!`); }}
                                        className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg cursor-pointer"
                                    >
                                        Đặt Mua
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Comparison Matrix Table */}
                <section id="sl-matrix" className="py-12 px-4 max-w-5xl mx-auto w-full">
                    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 overflow-x-auto">
                        <h3 className="font-bold text-base text-white mb-4 flex items-center gap-2">
                            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                            <span>Bảng So Sánh Tính Năng (Lock Comparison Matrix)</span>
                        </h3>
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-800 text-slate-400">
                                    <th className="pb-3 font-semibold">Model</th>
                                    <th className="pb-3 font-semibold text-center">Vân Tay</th>
                                    <th className="pb-3 font-semibold text-center">Face ID</th>
                                    <th className="pb-3 font-semibold text-center">App Mobile</th>
                                    <th className="pb-3 font-semibold text-center">Tự Động Khóa</th>
                                    <th className="pb-3 font-semibold text-center">Chuẩn ANSI</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60 text-slate-300">
                                <tr>
                                    <td className="py-3 font-bold text-white">Villa Luxury Gold 24K</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ FPC 360°</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ 3D Hồng Ngoại</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Tuya / Zigbee</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Cảm biến Hall</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">Grade 1 (Cao cấp)</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-white">Slim Xingfa Glass</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Cạnh hông</td>
                                    <td className="py-3 text-center text-slate-600">—</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ TTLock Bluetooth</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Có</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">Grade 2</td>
                                </tr>
                                <tr>
                                    <td className="py-3 font-bold text-white">Pro Face 3D Video</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ FPC</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Camera 2K</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Video Call 2 Chiều</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">✓ Có</td>
                                    <td className="py-3 text-center text-cyan-400 font-bold">Grade 1</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Live Face ID Demo Widget */}
                <section id="sl-demo" className="py-10 px-4 max-w-2xl mx-auto w-full">
                    <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 text-center shadow-xl">
                        <span className="text-cyan-400 font-bold text-xs uppercase tracking-wider block mb-1">
                            BẢN DEMO TƯƠNG TÁC
                        </span>
                        <h3 className="text-xl font-black text-white mb-2">Thử Nghiệm Mở Khóa 3D Face ID</h3>
                        <p className="text-xs text-slate-400 mb-4">
                            Ấn vào nút bên dưới để xem mô phỏng cảm biến hồng ngoại 3D quét và mở khóa cửa:
                        </p>
                        <div className="py-4">
                            <button
                                onClick={() => {
                                    setIsFaceScanning(true)
                                    setTimeout(() => {
                                        setIsFaceScanning(false)
                                        setScanUnlocked(true)
                                        notify('🔓 Mở khóa thành công! Cửa tự động bung chốt sau 0.3s')
                                        setTimeout(() => setScanUnlocked(false), 3000)
                                    }, 1200)
                                }}
                                className={`w-24 h-24 mx-auto rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${isFaceScanning
                                    ? 'border-cyan-400 bg-cyan-500/20 animate-spin'
                                    : scanUnlocked
                                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-400'
                                        : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-cyan-400 hover:text-cyan-400'
                                    }`}
                            >
                                {scanUnlocked ? <CheckCircle className="w-10 h-10" /> : <Eye className="w-10 h-10" />}
                            </button>
                        </div>
                        <div className="text-xs font-bold text-slate-300">
                            {isFaceScanning ? 'Đang quét bản đồ khuôn mặt 3D...' : scanUnlocked ? 'CỬA ĐÃ MỞ KHÓA!' : 'ẤN ĐỂ QUÉT FACE ID'}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#080B10] text-slate-500 text-xs py-10 px-4 border-t border-slate-800 mt-auto">
                    <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-6">
                        <div>
                            <div className="font-black text-white text-base mb-1">KRONOS SMARTLOCK GERMANY</div>
                            <p className="text-[11px] max-w-sm">Hệ thống phân phối khóa cửa thông minh sinh trắc học chuẩn an ninh Châu Âu.</p>
                            <div className="text-[11px] mt-2">Hotline kỹ thuật 24/7: <strong className="text-white">1900 6868</strong></div>
                        </div>
                        <div className="text-[11px]">
                            © 2026 Kronos SmartLock. Bản quyền thiết kế bởi Nemark Digital.
                        </div>
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 2. WEBSITE THIẾT BỊ THANG MÁY (AURA ELEVATORS - EXACT ELEVATOR_UI_MOCKUP)
    // =========================================================================
    if (slug.includes('thang-may') || slug.includes('elevator')) {
        return (
            <div className="w-full min-h-full bg-[#0B1220] text-slate-100 flex flex-col relative font-sans">
                {showNotification && (
                    <div className="absolute top-16 right-4 z-50 bg-[#111C30] text-[#E2C285] px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-[#C5A059]/30">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                <header className="sticky top-0 z-40 bg-[#0B1220]/95 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-md">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
                                title="Mở menu"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('el-hero')} className="flex items-center gap-2 cursor-pointer">
                            <span className="font-serif font-black text-2xl tracking-widest text-[#E2C285]">AURA</span>
                            <span className="text-[10px] text-slate-400 block font-bold tracking-widest -mt-1 font-serif">ELEVATORS</span>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-300">
                            <button onClick={() => scrollToSection('el-hero')} className="text-[#E2C285]">Trang Chủ</button>
                            <button onClick={() => scrollToSection('el-models')} className="hover:text-white">Thang Máy Biệt Thự</button>
                            <button onClick={() => scrollToSection('el-models')} className="hover:text-white">Thang Kính Panorama</button>
                            <button onClick={() => scrollToSection('el-calc')} className="text-[#E2C285] flex items-center gap-1">
                                <Building2 className="w-3.5 h-3.5" />
                                <span>Tính Giá Dự Toán</span>
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button onClick={onOpenContactModal} className="px-4 py-2 bg-[#C5A059] hover:bg-[#b08e4d] text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer">
                            BÁO GIÁ DỰ TOÁN 0Đ
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'AURA ELEVATORS',
                    [
                        { label: 'Trang Chủ', sectionId: 'el-hero', icon: '🏛️' },
                        { label: 'Dòng Thang Máy Biệt Thự', sectionId: 'el-models', icon: '🛗', badge: 'VIP' },
                        { label: 'Thang Kính Panorama 360°', sectionId: 'el-models', icon: '🪟' },
                        { label: 'Công Cụ Tính Giá Dự Toán', sectionId: 'el-calc', icon: '🧮', badge: 'TỰ ĐỘNG' },
                    ],
                    { bg: '#0B1220', text: '#F1F5F9', accent: '#C5A059', border: 'border-slate-800', btnBg: '#C5A059', btnText: '#0B1220' }
                )}

                {/* Hero */}
                <section id="el-hero" className="px-4 sm:px-10 py-12 sm:py-16 text-center border-b border-slate-800 bg-gradient-to-b from-[#0B1220] via-[#101A2D] to-[#0B1220]">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#C5A059]/10 text-[#E2C285] border border-[#C5A059]/30 rounded-full text-xs font-bold uppercase tracking-wider">
                            🏛️ ULTRA-LUXURY EUROPEAN HOME ELEVATORS & VILLA HOMELIFTS
                        </span>
                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-serif text-white leading-tight`}>
                            Thang Máy Biệt Thự & <br />
                            <span className="italic text-[#E2C285]">Thang Kính Panorama Chuẩn Châu Âu</span>
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                            Tuyệt tác nâng tầm không gian sống thượng lưu. Công nghệ trục vít Thụy Điển không cần phòng máy, hố pit siêu nông chỉ 50mm, vận hành êm ái dưới 45dB.
                        </p>

                        {/* 4 Spec Badges */}
                        <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2.5 pt-4' : 'grid-cols-4 gap-3 pt-6'}`}>
                            {[
                                { title: '50mm', sub: 'Hố Pit Siêu Nông', icon: '📐' },
                                { title: 'Zero', sub: 'Không Phòng Máy', icon: '🔇' },
                                { title: '45%', sub: 'Tiết Kiệm Điện', icon: '⚡' },
                                { title: '100%', sub: 'Chuẩn EN 81-41 Thụy Điển', icon: '🛡️' },
                            ].map((spec, i) => (
                                <div key={i} className="bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800 text-center">
                                    <div className="text-xl mb-1">{spec.icon}</div>
                                    <div className="font-bold text-white text-sm sm:text-base">{spec.title}</div>
                                    <div className="text-[10px] text-slate-400 mt-0.5">{spec.sub}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-4">
                            <button onClick={() => scrollToSection('el-models')} className="px-6 py-3 bg-[#C5A059] hover:bg-[#b08e4d] text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer">
                                XEM CÁC DÒNG THANG MÁY
                            </button>
                            <button onClick={() => scrollToSection('el-calc')} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase rounded-xl border border-slate-700 cursor-pointer">
                                TÍNH GIÁ DỰ TOÁN NGAY
                            </button>
                        </div>
                    </div>
                </section>

                {/* 3 Elevator Models */}
                <section id="el-models" className="py-12 px-4 max-w-5xl mx-auto w-full">
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#E2C285] block mb-1">
                            KIẾN TRÚC ĐỈNH CAO
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif text-white">
                            3 Thiết Kế Thang Máy Xuất Sắc Nhất
                        </h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-3 gap-6'}`}>
                        {[
                            {
                                name: 'Villa Homelift Signature',
                                tag: 'BIỆT THỰ CAO CẤP',
                                price: 'Từ 350.000.000 đ',
                                desc: 'Nội thất inox sọc nhung mạ vàng champagne kết hợp ốp gỗ óc chó tự nhiên, trần sao sợi quang học lung linh.',
                                icon: '🏛️'
                            },
                            {
                                name: 'Panoramic Crystal 360',
                                tag: 'THANG KÍNH TRÒN 360°',
                                price: 'Từ 480.000.000 đ',
                                desc: 'Vách kính cường lực uốn cong 360° xuyên suốt, góc nhìn toàn cảnh không điểm mù, nâng tầm kiến trúc giếng trời.',
                                icon: '🪟'
                            },
                            {
                                name: 'Commercial Heavy-Duty VVVF',
                                tag: 'TÒA NHÀ & VĂN PHÒNG',
                                price: 'Từ 550.000.000 đ',
                                desc: 'Tải trọng 630kg – 1600kg, tốc độ cao 2.5m/s với hệ biến tần VVVF siêu êm, vận hành ổn định 24/7.',
                                icon: '🏢'
                            },
                        ].map((m, idx) => (
                            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between hover:border-[#C5A059]/50 transition-all">
                                <div>
                                    <div className="relative aspect-video bg-slate-950 rounded-xl mb-3 flex items-center justify-center text-4xl border border-slate-800">
                                        <span>{m.icon}</span>
                                        <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#C5A059] text-slate-950 text-[10px] font-bold rounded">
                                            {m.tag}
                                        </span>
                                    </div>
                                    <h3 className="font-serif font-bold text-base text-white mb-1">{m.name}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed">{m.desc}</p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                                    <div className="font-bold text-[#E2C285] text-sm">{m.price}</div>
                                    <button
                                        onClick={onOpenContactModal}
                                        className="px-3 py-1.5 bg-[#C5A059] hover:bg-[#b08e4d] text-slate-950 font-bold text-xs rounded-lg cursor-pointer"
                                    >
                                        Nhận Báo Giá
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Interactive Pricing Estimator */}
                <section id="el-calc" className="py-10 px-4 max-w-2xl mx-auto w-full">
                    <div className="bg-slate-900 border border-[#C5A059]/30 rounded-2xl p-6 text-left shadow-xl">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold text-[#E2C285] flex items-center gap-1.5">
                                🧮 CÔNG CỤ TÍNH GIÁ DỰ TOÁN THANG MÁY
                            </span>
                            <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#E2C285] text-[10px] font-bold rounded">
                                TỰ ĐỘNG CHUẨN XÁC
                            </span>
                        </div>

                        <div className="space-y-4 text-xs">
                            <div>
                                <label className="text-slate-300 font-semibold block mb-1.5">Số tầng công trình: <strong className="text-[#E2C285]">{elevatorFloors} Tầng</strong></label>
                                <div className="flex gap-2">
                                    {[2, 3, 4, 5, 6, 7].map(num => (
                                        <button
                                            key={num}
                                            onClick={() => setElevatorFloors(num)}
                                            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${elevatorFloors === num ? 'bg-[#C5A059] text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                                        >
                                            {num}T
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-slate-300 font-semibold block mb-1.5">Chất liệu vách cabin:</label>
                                <div className="flex gap-2">
                                    {[
                                        { id: 'gold', label: 'Inox Mạ Vàng Champagne' },
                                        { id: 'glass', label: 'Vách Kính Panorama 360°' },
                                        { id: 'steel', label: 'Inox Sọc Nhuyễn Gương' },
                                    ].map(f => (
                                        <button
                                            key={f.id}
                                            onClick={() => setElevatorFinish(f.id as 'gold' | 'glass' | 'steel')}
                                            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${elevatorFinish === f.id ? 'bg-[#C5A059] text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}
                                        >
                                            {f.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between mt-4">
                                <div>
                                    <div className="text-slate-400 text-[11px]">Dự toán trọn gói thiết bị & thi công:</div>
                                    <div className="text-xl font-bold text-[#E2C285]">
                                        {(320 + elevatorFloors * 25 + (elevatorFinish === 'glass' ? 60 : elevatorFinish === 'gold' ? 40 : 0)).toLocaleString('vi-VN')}.000.000 đ
                                    </div>
                                    <div className="text-[10px] text-emerald-400 mt-0.5">Bao gồm kiểm định an toàn và bảo hành 36 tháng</div>
                                </div>
                                <button
                                    onClick={onOpenContactModal}
                                    className="px-4 py-2.5 bg-[#C5A059] text-slate-950 font-bold text-xs rounded-xl shadow cursor-pointer"
                                >
                                    Gửi Bản Vẽ Khảo Sát
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <footer className="bg-[#070B14] text-slate-500 text-xs py-8 text-center border-t border-slate-800 mt-auto font-serif">
                    © 2026 AURA ELEVATORS. Chứng nhận TÜV Rheinland & ISO 9001. Thiết kế bởi Nemark Digital.
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 3. WEBSITE KHÓA HỌC TAROT (ASTRALIS TAROT - EXACT TAROT_UI_MOCKUP)
    // =========================================================================
    if (slug.includes('taro')) {
        return (
            <div className="w-full min-h-full bg-[#080414] text-white flex flex-col relative font-serif">
                {showNotification && (
                    <div className="absolute top-16 right-4 z-50 bg-[#160E2A] text-amber-300 px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-sans border border-amber-500/30">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                <header className="sticky top-0 z-40 bg-[#080414]/95 backdrop-blur-md border-b border-purple-950 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 font-sans">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-purple-300">
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('tr-hero')} className="cursor-pointer">
                            <span className="font-serif font-black text-xl tracking-wider text-amber-300">ASTRALIS</span>
                            <span className="text-[10px] text-purple-300 block tracking-widest -mt-1 font-sans font-bold">TAROT ACADEMY</span>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase text-purple-200">
                            <button onClick={() => scrollToSection('tr-hero')} className="text-amber-300">Học Viện</button>
                            <button onClick={() => scrollToSection('tr-courses')} className="hover:text-white">Giáo Trình 78 Lá</button>
                            <button onClick={() => scrollToSection('tr-spread')} className="text-amber-300 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Trải Bài 3 Lá Free</span>
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button onClick={onOpenContactModal} className="px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer">
                            GIA NHẬP NGAY
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'ASTRALIS TAROT',
                    [
                        { label: 'Học Viện Huyền Bí', sectionId: 'tr-hero', icon: '🔮' },
                        { label: 'Giáo Trình 78 Lá Bài', sectionId: 'tr-courses', icon: '🎴', badge: 'HOT' },
                        { label: 'Trải Bài 3 Lá Miễn Phí', sectionId: 'tr-spread', icon: '✨', badge: 'FREE' },
                    ],
                    { bg: '#080414', text: '#F1F5F9', accent: '#F59E0B', border: 'border-purple-950', btnBg: '#F59E0B', btnText: '#080414' }
                )}

                {/* Hero */}
                <section id="tr-hero" className="px-4 sm:px-10 py-12 sm:py-16 text-center border-b border-purple-950 bg-gradient-to-b from-[#14082C] via-[#0E051E] to-[#080414]">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 text-amber-300 border border-amber-400/30 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                            ✨ HỌC VIỆN TAROT & TÂM LÝ HỌC BIỂU TƯỢNG QUỐC TẾ
                        </span>
                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-serif text-white leading-tight`}>
                            Đánh Thức Trực Giác & <br />
                            <span className="text-amber-300 italic">Làm Chủ 78 Lá Bài Tarot</span>
                        </h1>
                        <p className="text-xs sm:text-sm font-sans text-purple-300 max-w-xl mx-auto leading-relaxed">
                            Khám phá chiều sâu tâm thức qua biểu tượng học phương Tây và phân tâm học Carl Jung. Lộ trình bài bản giúp bạn tự chữa lành và trở thành Reader chuyên nghiệp.
                        </p>

                        <div className={`grid ${isMobileView ? 'grid-cols-3 gap-2 pt-3' : 'grid-cols-3 gap-4 pt-6'} font-sans`}>
                            <div className="p-3 bg-purple-950/40 rounded-xl border border-purple-800/40">
                                <div className="text-lg sm:text-xl font-bold text-amber-300">10.000+</div>
                                <div className="text-[10px] text-purple-300">Học viên tốt nghiệp</div>
                            </div>
                            <div className="p-3 bg-purple-950/40 rounded-xl border border-purple-800/40">
                                <div className="text-lg sm:text-xl font-bold text-amber-300">Jungian</div>
                                <div className="text-[10px] text-purple-300">Chuẩn tâm lý học</div>
                            </div>
                            <div className="p-3 bg-purple-950/40 rounded-xl border border-purple-800/40">
                                <div className="text-lg sm:text-xl font-bold text-amber-300">15+</div>
                                <div className="text-[10px] text-purple-300">Trải bài nâng cao</div>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-3 font-sans">
                            <button onClick={() => scrollToSection('tr-courses')} className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer">
                                KHÁM PHÁ KHÓA HỌC
                            </button>
                            <button onClick={() => scrollToSection('tr-spread')} className="px-6 py-3 bg-purple-950/60 hover:bg-purple-900 text-purple-200 font-bold text-xs uppercase rounded-xl border border-purple-800/40 cursor-pointer">
                                RÚT BÀI 3 LÁ FREE
                            </button>
                        </div>
                    </div>
                </section>

                {/* 4 Flagship Courses */}
                <section id="tr-courses" className="py-12 px-4 max-w-5xl mx-auto w-full font-sans">
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block mb-1">
                            LỘ TRÌNH ĐÀO TẠO
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif text-white">
                            Các Khóa Học Cốt Lõi
                        </h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-4 gap-4'}`}>
                        {[
                            { name: 'Major Arcana Foundations', sub: '22 Lá Ẩn Chính & Trực Giác', price: '1.890.000 đ', tag: 'NHẬP MÔN' },
                            { name: 'Celtic Cross Masterclass', sub: 'Bậc Thầy Trải Bài 10 Lá Thần Thánh', price: '2.890.000 đ', tag: 'CHUYÊN SÂU' },
                            { name: 'Jungian Shadow Work', sub: 'Tâm Lý Học Bóng Tối & Chữa Lành', price: '3.490.000 đ', tag: 'TÂM THỨC' },
                            { name: 'Professional Reader', sub: 'Chứng Chỉ Nghề & Kèm 1-1', price: '5.900.000 đ', tag: 'SỰ NGHIỆP' },
                        ].map((c, idx) => (
                            <div key={idx} className="bg-purple-950/30 rounded-2xl border border-purple-800/40 p-5 flex flex-col justify-between hover:border-amber-400 transition-all">
                                <div>
                                    <span className="text-[10px] font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded">{c.tag}</span>
                                    <h3 className="font-serif font-bold text-sm text-white mt-2 mb-1">{c.name}</h3>
                                    <p className="text-xs text-purple-300 mb-3">{c.sub}</p>
                                </div>
                                <div className="pt-3 border-t border-purple-900/50 flex items-center justify-between">
                                    <div className="font-bold text-amber-300 text-xs">{c.price}</div>
                                    <button
                                        onClick={onOpenContactModal}
                                        className="px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] rounded-lg cursor-pointer"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Interactive 3-Card Spread */}
                <section id="tr-spread" className="py-10 px-4 max-w-2xl mx-auto w-full font-sans">
                    <div className="bg-gradient-to-b from-purple-950/40 to-slate-950 border border-amber-500/30 rounded-3xl p-6 text-center shadow-xl">
                        <span className="text-amber-300 font-bold text-xs uppercase tracking-wider block mb-1">
                            TRẢI BÀI 3 LÁ TƯƠNG TÁC
                        </span>
                        <h3 className="text-xl font-serif text-white mb-2">Thông Điệp: Quá Khứ – Hiện Tại – Tương Lai</h3>
                        <p className="text-xs text-purple-300 mb-5">
                            Tĩnh tâm và ấn vào nút bên dưới để vũ trụ gửi đến bạn thông điệp dẫn dắt:
                        </p>

                        <div className="grid grid-cols-3 gap-3 mb-5">
                            {[
                                { title: 'Quá Khứ', card: 'The Magician', desc: 'Bạn đã tích lũy đủ kỹ năng và tiềm năng.' },
                                { title: 'Hiện Tại', card: 'The Lovers', desc: 'Đứng trước lựa chọn quan trọng về định hướng.' },
                                { title: 'Tương Lai', card: 'Wheel of Fortune', desc: 'Vận mệnh xoay vần, bước ngoặt tài lộc sắp tới.' },
                            ].map((slot, i) => (
                                <div key={i} className="p-3 bg-purple-950/60 rounded-xl border border-purple-800/40 text-center">
                                    <div className="text-[10px] text-amber-300 font-bold uppercase mb-1">{slot.title}</div>
                                    <div className={`h-24 rounded-lg flex items-center justify-center font-serif text-xs font-bold transition-all ${isTarotRevealed ? 'bg-amber-400/20 text-amber-200 border border-amber-400/40' : 'bg-purple-900/40 text-purple-400'}`}>
                                        {isTarotRevealed ? slot.card : '🎴 Ẩn'}
                                    </div>
                                    {isTarotRevealed && (
                                        <div className="text-[10px] text-purple-200 mt-2 leading-relaxed">{slot.desc}</div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => {
                                setIsTarotRevealed(true)
                                notify('✨ Vũ trụ đã tiết lộ 3 lá bài chỉ dẫn của bạn!')
                            }}
                            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer"
                        >
                            {isTarotRevealed ? 'RÚT LẠI TRẢI BÀI MỚI' : 'ẤN ĐỂ LẬT BÀI CHIÊM NGHIỆM'}
                        </button>
                    </div>
                </section>

                <footer className="bg-[#04020A] text-purple-400 text-xs py-8 text-center border-t border-purple-950 mt-auto">
                    © 2026 ASTRALIS TAROT ACADEMY. Bản quyền thiết kế bởi Nemark Digital.
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 4. WEBSITE LUYỆN THI IELTS (APEX IELTS - EXACT IELTS_UI_MOCKUP)
    // =========================================================================
    if (slug.includes('ielts') || slug.includes('tieng-anh')) {
        return (
            <div className="w-full min-h-full bg-[#070F1E] text-white flex flex-col relative font-sans">
                {showNotification && (
                    <div className="absolute top-16 right-4 z-50 bg-[#0E1A34] text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-blue-500/30">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                <header className="sticky top-0 z-40 bg-[#070F1E]/95 backdrop-blur-md border-b border-blue-900/30 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-md">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300">
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('ie-hero')} className="cursor-pointer">
                            <span className="font-black text-xl text-blue-400">APEX IELTS</span>
                            <span className="text-[10px] text-amber-400 block font-bold tracking-wider -mt-1">ACADEMY</span>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase text-slate-300">
                            <button onClick={() => scrollToSection('ie-hero')} className="text-blue-400">Lộ Trình 8.5+</button>
                            <button onClick={() => scrollToSection('ie-courses')} className="hover:text-white">Khóa Học</button>
                            <button onClick={() => scrollToSection('ie-ai')} className="text-amber-400 flex items-center gap-1">
                                <Mic className="w-3.5 h-3.5" />
                                <span>Phòng Luyện AI Lab</span>
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button onClick={onOpenContactModal} className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer">
                            TEST ĐẦU VÀO 0Đ
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'APEX IELTS ACADEMY',
                    [
                        { label: 'Lộ Trình Chinh Phục 8.0+', sectionId: 'ie-hero', icon: '🚀' },
                        { label: 'Các Khóa Học Cốt Lõi', sectionId: 'ie-courses', icon: '📚', badge: 'HOT' },
                        { label: 'Phòng AI Chấm Điểm 24/7', sectionId: 'ie-ai', icon: '🎙️', badge: 'AI LAB' },
                    ],
                    { bg: '#070F1E', text: '#F1F5F9', accent: '#3B82F6', border: 'border-blue-900/40', btnBg: '#F59E0B', btnText: '#070F1E' }
                )}

                {/* Hero */}
                <section id="ie-hero" className="px-4 sm:px-10 py-12 sm:py-16 text-center border-b border-blue-900/30 bg-gradient-to-b from-[#070F1E] via-[#0E1C36] to-[#070F1E]">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                            🎓 CAMBRIDGE EX-EXAMINERS & NEXT-GEN AI TUTOR
                        </span>
                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                            Chinh Phục <span className="text-amber-400">IELTS 8.0+</span> <br />
                            Cùng Cựu Giám Khảo & AI Tutor 24/7
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                            Phương pháp phản xạ học thuật bứt phá band điểm. Tích hợp công nghệ phòng thi ảo AI Speaking & Writing mô phỏng phòng thi thật British Council.
                        </p>

                        {/* Partner Badges */}
                        <div className="flex flex-wrap items-center justify-center gap-4 pt-3 text-xs text-slate-400">
                            <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 font-bold text-white">British Council</span>
                            <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 font-bold text-white">IDP Education</span>
                            <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 font-bold text-white">Cambridge Assessment</span>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-3">
                            <button onClick={() => scrollToSection('ie-courses')} className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase rounded-xl cursor-pointer">
                                KHÁM PHÁ KHÓA HỌC
                            </button>
                            <button onClick={() => scrollToSection('ie-ai')} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded-xl cursor-pointer">
                                TEST NÓI VỚI AI 24/7
                            </button>
                        </div>
                    </div>
                </section>

                {/* Courses */}
                <section id="ie-courses" className="py-12 px-4 max-w-5xl mx-auto w-full">
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block mb-1">
                            LỘ TRÌNH ĐÀO TẠO
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white">Khóa Học IELTS Bán Chạy</h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-4 gap-4'}`}>
                        {[
                            { name: 'Foundation 0 – 5.0', price: '4.200.000 đ', tag: 'MẤT GỐC', desc: 'Xây dựng lại nền tảng ngữ pháp, 1500 từ vựng cốt lõi và phát âm chuẩn IPA.' },
                            { name: 'Intensive Bứt Phá 6.5', price: '6.800.000 đ', tag: 'RA TRƯỜNG', desc: 'Luyện đề 4 kỹ năng, chiến thuật làm Reading & Listening đạt 7.5+.' },
                            { name: 'Master Săn Học Bổng 7.5+', price: '9.900.000 đ', tag: 'DU HỌC VIP', desc: 'Sửa bài Writing Task 2 và Speaking trực tiếp cùng cựu giám khảo chấm thi IDP.' },
                            { name: 'AI Speaking & Writing Lab', price: '1.490.000 đ', tag: 'CÔNG NGHỆ', desc: 'Chấm sửa phát âm, từ vựng và ngữ pháp 24/7 không giới hạn số lượt nộp bài.' },
                        ].map((c, i) => (
                            <div key={i} className="bg-slate-900/90 rounded-2xl border border-blue-900/30 p-5 flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">{c.tag}</span>
                                    <h3 className="font-bold text-sm text-white mt-2 mb-1">{c.name}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed mb-3">{c.desc}</p>
                                </div>
                                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                                    <div className="font-black text-amber-400 text-xs">{c.price}</div>
                                    <button onClick={onOpenContactModal} className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg cursor-pointer">
                                        Đăng ký
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* AI Speaking Lab Demo */}
                <section id="ie-ai" className="py-10 px-4 max-w-2xl mx-auto w-full">
                    <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-6 shadow-xl">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                                🎙️ AI SPEAKING SIMULATOR (MÔ PHỎNG CHẤM ĐIỂM)
                            </span>
                            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] font-bold rounded">
                                BAND 8.5
                            </span>
                        </div>
                        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 mb-4">
                            <div className="text-xs text-slate-400 mb-1">Câu hỏi Speaking Part 2:</div>
                            <div className="font-bold text-sm text-white">&quot;Describe an experience when you overcame a challenge.&quot;</div>
                        </div>

                        <div className="grid grid-cols-4 gap-2 text-center text-xs mb-4">
                            <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                                <div className="text-slate-500 text-[10px]">Fluency</div>
                                <div className="font-bold text-blue-400">8.5</div>
                            </div>
                            <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                                <div className="text-slate-500 text-[10px]">Lexical</div>
                                <div className="font-bold text-amber-400">9.0</div>
                            </div>
                            <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                                <div className="text-slate-500 text-[10px]">Grammar</div>
                                <div className="font-bold text-blue-400">8.5</div>
                            </div>
                            <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                                <div className="text-slate-500 text-[10px]">Pronunciation</div>
                                <div className="font-bold text-emerald-400">8.5</div>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                setIsAIEvaluating(true)
                                setTimeout(() => {
                                    setIsAIEvaluating(false)
                                    notify('🎉 AI đã phân tích câu trả lời: Band 8.5 – Ngữ điệu tự nhiên, từ vựng C2 phong phú!')
                                }, 1500)
                            }}
                            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded-xl cursor-pointer"
                        >
                            {isAIEvaluating ? 'AI ĐANG LẮNG NGHE & CHẤM ĐIỂM...' : 'THỬ NÓI VÀ NHẬN ĐÁNH GIÁ NGAY'}
                        </button>
                    </div>
                </section>

                <footer className="bg-[#040810] text-slate-500 text-xs py-8 text-center border-t border-blue-900/30 mt-auto">
                    © 2026 APEX IELTS ACADEMY. Bản quyền thiết kế bởi Nemark Digital.
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 5. WEBSITE TIẾNG TRUNG HSK & 1688 (HOA NGU TAN VAN - EXACT CHINESE_UI_MOCKUP)
    // =========================================================================
    if (slug.includes('tieng-trung') || slug.includes('hsk')) {
        return (
            <div className="w-full min-h-full bg-[#120808] text-white flex flex-col relative font-sans">
                {showNotification && (
                    <div className="absolute top-16 right-4 z-50 bg-[#250E0E] text-amber-300 px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-red-500/30">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                <header className="sticky top-0 z-40 bg-[#120808]/95 backdrop-blur-md border-b border-red-950 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-md">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300">
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('cn-hero')} className="cursor-pointer">
                            <span className="font-black text-xl text-red-500">华语双魂</span>
                            <span className="text-[10px] text-amber-400 block font-bold tracking-wider -mt-1">HOA NGU TAN VAN</span>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase text-slate-300">
                            <button onClick={() => scrollToSection('cn-hero')} className="text-red-400">Khóa HSK 3.0</button>
                            <button onClick={() => scrollToSection('cn-courses')} className="hover:text-white">Đàm Phán 1688</button>
                            <button onClick={() => scrollToSection('cn-chat')} className="text-amber-400 flex items-center gap-1">
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>Mô Phỏng Ép Giá Xưởng</span>
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button onClick={onOpenContactModal} className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase rounded-xl cursor-pointer">
                            HỌC THỬ 0Đ
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'HOA NGU TAN VAN',
                    [
                        { label: 'Trang Chủ HSK 3.0', sectionId: 'cn-hero', icon: '🏮' },
                        { label: 'Các Khóa Học Tiếng Trung', sectionId: 'cn-courses', icon: '📖', badge: 'HOT' },
                        { label: 'Mô Phỏng Đàm Phán Xưởng 1688', sectionId: 'cn-chat', icon: '💬', badge: 'THỰC CHIẾN' },
                    ],
                    { bg: '#120808', text: '#F1F5F9', accent: '#DC2626', border: 'border-red-950', btnBg: '#DC2626', btnText: '#FFFFFF' }
                )}

                {/* Hero */}
                <section id="cn-hero" className="px-4 sm:px-10 py-12 sm:py-16 text-center border-b border-red-950 bg-gradient-to-b from-[#1C0A0A] via-[#140808] to-[#120808]">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-red-500/10 text-red-400 border border-red-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                            🏮 CHUẨN ĐẦU RA HSK 3.0 & ĐÀM PHÁN BÁN BUÔN 1688
                        </span>
                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                            Làm Chủ Tiếng Trung HSK 1-6 & <br />
                            <span className="text-amber-400">Đàm Phán Xưởng Bán Buôn 1688</span> Tận Gốc
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                            Độc quyền phương pháp phản xạ thực chiến: Vừa đỗ chứng chỉ HSK điểm cao, vừa tự tin mặc cả giá tận xưởng Quảng Châu không qua trung gian.
                        </p>

                        <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-3' : 'grid-cols-4 gap-3 pt-6'}`}>
                            <div className="p-3 bg-red-950/40 rounded-xl border border-red-900/40">
                                <div className="text-base font-bold text-amber-400">15.000+</div>
                                <div className="text-[10px] text-slate-400">Học viên</div>
                            </div>
                            <div className="p-3 bg-red-950/40 rounded-xl border border-red-900/40">
                                <div className="text-base font-bold text-amber-400">98%</div>
                                <div className="text-[10px] text-slate-400">Đậu HSK lần đầu</div>
                            </div>
                            <div className="p-3 bg-red-950/40 rounded-xl border border-red-900/40">
                                <div className="text-base font-bold text-amber-400">1.200+</div>
                                <div className="text-[10px] text-slate-400">Đơn hàng ép giá</div>
                            </div>
                            <div className="p-3 bg-red-950/40 rounded-xl border border-red-900/40">
                                <div className="text-base font-bold text-amber-400">4.9 ⭐</div>
                                <div className="text-[10px] text-slate-400">Đánh giá xuất sắc</div>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3 pt-3">
                            <button onClick={() => scrollToSection('cn-courses')} className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase rounded-xl cursor-pointer">
                                KHÁM PHÁ KHÓA HỌC
                            </button>
                            <button onClick={() => scrollToSection('cn-chat')} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase rounded-xl border border-slate-700 cursor-pointer">
                                TEST ĐÀM PHÁN 1688
                            </button>
                        </div>
                    </div>
                </section>

                {/* Courses */}
                <section id="cn-courses" className="py-12 px-4 max-w-5xl mx-auto w-full">
                    <div className="text-center mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-red-400 block mb-1">
                            GIÁO TRÌNH BÀI BẢN
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white">Khóa Học Tiếng Trung Tiêu Biểu</h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-4 gap-4'}`}>
                        {[
                            { name: 'HSK 1-2 Foundations', price: '2.890.000 đ', tag: 'SƠ CẤP', desc: 'Bảng phiên âm Pinyin chuẩn giọng Bắc Kinh, 500 từ vựng cốt lõi trong 4 tuần.' },
                            { name: 'HSK 3-4 Cấp Tốc', price: '4.690.000 đ', tag: 'TRUNG CẤP', desc: 'Chiến thuật thi đỗ HSK 4 đạt học bổng du học, giao tiếp công việc thành thạo.' },
                            { name: 'HSK 5-6 Masterclass', price: '6.890.000 đ', tag: 'CAO CẤP', desc: 'Biên phiên dịch thương mại, đọc hiểu hợp đồng kinh tế và báo chí Trung Quốc.' },
                            { name: '1688 Trade & Sourcing', price: '3.490.000 đ', tag: 'ĐẶC BIỆT', desc: 'Bộ mẫu câu ép giá xưởng, khiếu nại hoàn tiền, thủ tục tìm nguồn hàng tận gốc.' },
                        ].map((c, i) => (
                            <div key={i} className="bg-red-950/20 rounded-2xl border border-red-900/40 p-5 flex flex-col justify-between hover:border-red-500 transition-all">
                                <div>
                                    <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">{c.tag}</span>
                                    <h3 className="font-bold text-sm text-white mt-2 mb-1">{c.name}</h3>
                                    <p className="text-xs text-slate-400 leading-relaxed mb-3">{c.desc}</p>
                                </div>
                                <div className="pt-3 border-t border-red-950 flex items-center justify-between">
                                    <div className="font-black text-amber-400 text-xs">{c.price}</div>
                                    <button onClick={onOpenContactModal} className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg cursor-pointer">
                                        Đăng ký
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 1688 Negotiation Chat Demo */}
                <section id="cn-chat" className="py-10 px-4 max-w-2xl mx-auto w-full">
                    <div className="bg-slate-950 border border-red-500/30 rounded-2xl p-6 shadow-xl text-left">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-white text-xs">1688</div>
                                <div>
                                    <div className="font-bold text-xs text-white">Xưởng May Quảng Châu (广州制衣厂)</div>
                                    <div className="text-[10px] text-emerald-400">Đang trực tuyến • AliWangWang</div>
                                </div>
                            </div>
                            <span className="text-[10px] text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded">MÔ PHỎNG CHAT</span>
                        </div>

                        <div className="space-y-3 text-xs mb-4">
                            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 max-w-[85%]">
                                <div className="text-slate-400 text-[10px]">Chủ xưởng Trung Quốc:</div>
                                <div className="text-white mt-0.5">您好！这款一件 35 元，起订量 100 件。(Chào bạn! Mẫu này 35 tệ/chiếc, số lượng tối thiểu 100 chiếc.)</div>
                            </div>

                            {chatStep >= 2 && (
                                <div className="bg-red-950/60 p-3 rounded-xl border border-red-800/60 max-w-[85%] ml-auto text-right">
                                    <div className="text-amber-300 text-[10px]">Bạn (Học viên Hoa Ngữ Tân Văn):</div>
                                    <div className="text-white mt-0.5">老板，我们长期合作，第一次拿500件，能不能给 28 元？(Chủ xưởng ơi, bên em hợp tác lâu dài, lấy 500 chiếc giá 28 tệ được không?)</div>
                                </div>
                            )}

                            {chatStep >= 3 && (
                                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 max-w-[85%]">
                                    <div className="text-slate-400 text-[10px]">Chủ xưởng Trung Quốc:</div>
                                    <div className="text-emerald-400 font-bold mt-0.5">行！28元成交，今天给您安排包邮发货。(Được luôn! Chốt 28 tệ/chiếc, hôm nay đóng hàng bao ship cho bạn nhé!)</div>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => {
                                if (chatStep < 3) {
                                    setChatStep(s => s + 1)
                                    notify('💬 Đã gửi câu đàm phán ép giá xưởng thành công!')
                                } else {
                                    setChatStep(1)
                                    notify('🔄 Đã khởi động lại đoạn chat mô phỏng!')
                                }
                            }}
                            className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase rounded-xl cursor-pointer"
                        >
                            {chatStep === 1 ? 'BẤM ĐỂ GỬI CÂU ÉP GIÁ XƯỞNG (28 TỆ)' : chatStep === 2 ? 'XEM PHẢN HỒI TỪ CHỦ XƯỞNG' : 'THỰC HÀNH LẠI'}
                        </button>
                    </div>
                </section>

                <footer className="bg-[#0A0404] text-slate-500 text-xs py-8 text-center border-t border-red-950 mt-auto">
                    © 2026 HOA NGU TAN VAN (华语双魂). Bản quyền thiết kế bởi Nemark Digital.
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 6. WEBSITE MỸ PHẨM CAO CẤP (LUMIÈRE PARIS - FALLBACK)
    // =========================================================================
    if (slug.includes('lumiere')) {
        return (
            <div className="w-full min-h-full bg-[#FAF7F2] text-[#2C2220] flex flex-col relative font-serif">
                {showNotification && (
                    <div className="absolute top-16 right-4 z-50 bg-[#2C2220] text-[#FAF7F2] px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-sans animate-in slide-in-from-top duration-300">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                {/* Top Announcement Bar */}
                <div className="bg-[#221C1F] text-[#E5D7D0] text-[11px] font-sans py-2 px-4 flex justify-between items-center select-none shrink-0 tracking-wide">
                    <div className="truncate flex items-center gap-2">
                        <span>🌸</span>
                        <span>QUÀ TẶNG BỘ MINI TRIAL 450.000Đ CHO ĐƠN TỪ 990.000Đ</span>
                        <span className="hidden sm:inline">• MIỄN PHÍ VẬN CHUYỂN TOÀN QUỐC</span>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 text-slate-300">
                        <span>HOTLINE TƯ VẤN DA: <strong className="text-white font-mono">1800 6688</strong></span>
                    </div>
                </div>

                {/* Header Navbar */}
                <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EADFD5] px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shrink-0 shadow-sm font-sans">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-[#2C2220] hover:bg-[#EFE8DE] rounded-xl cursor-pointer"
                                title="Mở menu"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('cos-hero')} className="flex items-center gap-2 cursor-pointer">
                            <span className="font-serif font-black text-xl sm:text-2xl tracking-widest text-[#2C2220]">
                                LUMIÈRE
                            </span>
                            <span className="text-[11px] tracking-widest text-[#B0543D] font-bold border-l border-[#D5C2B4] pl-2 font-sans">
                                PARIS
                            </span>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#5A4D4A]">
                            <button onClick={() => scrollToSection('cos-hero')} className="text-[#B0543D] hover:underline cursor-pointer">
                                TRANG CHỦ
                            </button>
                            <button onClick={() => { setActiveTab('skincare'); scrollToSection('cos-catalog'); }} className="hover:text-[#B0543D] cursor-pointer">
                                CHĂM SÓC DA
                            </button>
                            <button onClick={() => { setActiveTab('serum'); scrollToSection('cos-catalog'); }} className="hover:text-[#B0543D] cursor-pointer">
                                SERUM & TINH CHẤT
                            </button>
                            <button onClick={() => { setActiveTab('sunscreen'); scrollToSection('cos-catalog'); }} className="hover:text-[#B0543D] cursor-pointer">
                                KEM CHỐNG NẮNG
                            </button>
                            <button onClick={() => scrollToSection('cos-routine')} className="hover:text-[#B0543D] cursor-pointer">
                                QUY TRÌNH 4 BƯỚC
                            </button>
                            <button onClick={() => scrollToSection('cos-ai')} className="text-[#B0543D] hover:opacity-80 flex items-center gap-1 cursor-pointer">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>SOI DA ONLINE AI</span>
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => notify(`Giỏ hàng: ${cartCount} sản phẩm mỹ phẩm`)}
                            className="relative p-2 text-[#2C2220] hover:bg-[#EFE8DE] rounded-xl transition-all cursor-pointer"
                            title="Giỏ hàng"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#B0543D] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={onOpenContactModal}
                            className="px-4 py-2 bg-[#B0543D] hover:bg-[#974531] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
                        >
                            TƯ VẤN DA
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'LUMIÈRE PARIS',
                    [
                        { label: 'Trang Chủ', sectionId: 'cos-hero', icon: '🌸' },
                        { label: 'Danh Mục Làm Đẹp', sectionId: 'cos-categories', icon: '🧴', badge: 'NEW' },
                        { label: 'Sản Phẩm Yêu Thích', sectionId: 'cos-catalog', icon: '✨', badge: 'SALE' },
                        { label: 'Quy Trình 4 Bước Chuẩn Y Khoa', sectionId: 'cos-routine', icon: '📋' },
                        { label: 'Soi Da Online Bằng AI', sectionId: 'cos-ai', icon: '🔬', badge: 'AI' },
                    ],
                    { bg: '#FAF7F2', text: '#2C2220', accent: '#B0543D', border: 'border-[#EADFD5]', btnBg: '#B0543D', btnText: '#FFFFFF' }
                )}

                {/* Hero Section */}
                <section id="cos-hero" className="px-4 sm:px-10 py-8 sm:py-16 relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F5ECE1] to-[#FAF7F2] border-b border-[#EADFD5]">
                    <div className={`max-w-5xl mx-auto ${isMobileView ? 'flex flex-col gap-6 text-center' : 'grid grid-cols-12 gap-8 items-center text-left'}`}>
                        <div className={`${isMobileView ? 'w-full' : 'col-span-7'} space-y-4`}>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#E0CEBE] rounded-full text-[11px] font-sans font-bold text-[#B0543D]">
                                <span>🌿</span>
                                <span>100% ORGANIC & DERMATOLOGIST TESTED</span>
                            </div>
                            <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-serif text-[#2C2220] leading-tight`}>
                                Đánh Thức Làn Da <br />
                                <span className="italic font-normal text-[#B0543D]">Căng Mướt Thuần Khiết</span>
                            </h1>
                            <p className="text-xs sm:text-sm font-sans text-[#6B5A56] leading-relaxed max-w-lg mx-auto">
                                Công thức tế bào gốc hoa hồng Damask kết hợp 5 loại Hyaluronic Acid và Peptide đa tầng, phục hồi sâu và tái sinh hàng rào bảo vệ da chuẩn y khoa.
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 font-sans">
                                <button
                                    onClick={() => { setCartCount(c => c + 1); notify('Đã thêm combo ưu đãi vào giỏ hàng!'); }}
                                    className="px-6 py-3.5 bg-[#B0543D] hover:bg-[#974531] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
                                >
                                    MUA NGAY NHẬN ƯU ĐÃI
                                </button>
                                <button
                                    onClick={() => scrollToSection('cos-ai')}
                                    className="px-5 py-3.5 bg-white border border-[#D9C4B5] hover:bg-[#F2E7DC] text-[#2C2220] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                                >
                                    <Sparkles className="w-3.5 h-3.5 text-[#B0543D]" />
                                    <span>SOI DA ONLINE AI</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-6 border-t border-[#E8DACD] font-sans text-center">
                                <div>
                                    <div className="text-lg sm:text-2xl font-bold text-[#B0543D]">98.6%</div>
                                    <div className="text-[10px] sm:text-[11px] text-[#7A6A66]">Cấp ẩm tức thì</div>
                                </div>
                                <div>
                                    <div className="text-lg sm:text-2xl font-bold text-[#B0543D]">14 Ngày</div>
                                    <div className="text-[10px] sm:text-[11px] text-[#7A6A66]">Mờ thâm sáng mịn</div>
                                </div>
                                <div>
                                    <div className="text-lg sm:text-2xl font-bold text-[#B0543D]">0%</div>
                                    <div className="text-[10px] sm:text-[11px] text-[#7A6A66]">Paraben & Cồn</div>
                                </div>
                            </div>
                        </div>

                        <div className={`${isMobileView ? 'w-full' : 'col-span-5'} flex justify-center`}>
                            <div className="relative w-full max-w-xs sm:max-w-sm bg-gradient-to-br from-[#F5ECE1] to-[#EDE0D1] p-5 sm:p-6 rounded-3xl border border-[#E0D0C0] shadow-xl text-center">
                                <span className="absolute top-4 right-4 px-2.5 py-1 bg-[#B0543D] text-white text-[10px] font-sans font-bold rounded-full">
                                    DAMASK ROSE
                                </span>
                                <div className="w-32 h-40 sm:w-40 sm:h-48 mx-auto bg-white/70 rounded-2xl shadow-inner flex items-center justify-center mb-4 border border-white/60 p-4">
                                    <div className="space-y-2">
                                        <div className="text-4xl">🧴</div>
                                        <div className="font-serif text-sm font-bold text-[#2C2220]">Curology Serum</div>
                                        <div className="text-[10px] text-[#8C7A75] font-sans">Damask Rose & Peptide</div>
                                    </div>
                                </div>
                                <div className="font-serif font-bold text-base text-[#2C2220]">
                                    Serum Tế Bào Gốc Hồi Sinh Da
                                </div>
                                <p className="text-xs font-sans text-[#7A6A66] mt-1">
                                    Tái tạo tế bào da tổn thương trong 14 ngày
                                </p>
                                <div className="mt-3 font-sans font-bold text-[#B0543D] text-base">
                                    920.000 đ <span className="text-xs text-[#9E8E89] line-through font-normal">1.150.000 đ</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories */}
                <section id="cos-categories" className="px-4 sm:px-8 py-10 max-w-5xl mx-auto w-full">
                    <div className="text-center mb-6">
                        <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#B0543D] block mb-1">
                            DANH MỤC LÀM ĐẸP
                        </span>
                        <h2 className="text-xl sm:text-2xl font-serif text-[#2C2220]">
                            Giải Pháp Cho Từng Vấn Đề Da
                        </h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-3 gap-2.5' : 'grid-cols-6 gap-4'} font-sans text-center`}>
                        {[
                            { name: 'Serum Tái Tạo', count: '42 Sản phẩm', icon: '💧', tab: 'serum' },
                            { name: 'Kem Dưỡng Ẩm', count: '35 Sản phẩm', icon: '🧴', tab: 'skincare' },
                            { name: 'Nước Hoa Hồng', count: '28 Sản phẩm', icon: '🌸', tab: 'skincare' },
                            { name: 'Chống Nắng', count: '19 Sản phẩm', icon: '☀️', tab: 'sunscreen' },
                            { name: 'Son Dưỡng Ẩm', count: '56 Sản phẩm', icon: '💄', tab: 'all' },
                            { name: 'Làm Sạch Da', count: '22 Sản phẩm', icon: '🧼', tab: 'skincare' },
                        ].map((cat, idx) => (
                            <button
                                key={idx}
                                onClick={() => { setActiveTab(cat.tab); scrollToSection('cos-catalog'); }}
                                className="p-3 sm:p-4 bg-white rounded-2xl border border-[#EFE5DC] hover:border-[#B0543D] hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="w-11 h-11 sm:w-14 sm:h-14 mx-auto bg-[#FAF5EF] rounded-full flex items-center justify-center text-xl sm:text-2xl mb-1.5 group-hover:scale-110 transition-transform">
                                    {cat.icon}
                                </div>
                                <div className="font-bold text-[11px] sm:text-xs text-[#2C2220] group-hover:text-[#B0543D]">
                                    {cat.name}
                                </div>
                                <div className="text-[9px] sm:text-[10px] text-[#8C7A75] mt-0.5">{cat.count}</div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Best Sellers */}
                <section id="cos-catalog" className="px-4 sm:px-8 py-10 bg-white border-y border-[#EADFD5]">
                    <div className="max-w-5xl mx-auto">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                            <div>
                                <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#B0543D] block mb-1">
                                    BEST SELLERS
                                </span>
                                <h2 className="text-xl sm:text-2xl font-serif text-[#2C2220]">
                                    Sản Phẩm Yêu Thích Nhất
                                </h2>
                            </div>

                            <div className="flex items-center gap-1.5 font-sans overflow-x-auto pb-1 no-scrollbar text-xs">
                                {[
                                    { id: 'all', label: 'Tất Cả' },
                                    { id: 'serum', label: 'Chống Lão Hóa' },
                                    { id: 'skincare', label: 'Dưỡng Trắng' },
                                    { id: 'sunscreen', label: 'Phục Hồi' },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap text-xs ${activeTab === tab.id
                                            ? 'bg-[#B0543D] text-white shadow-sm'
                                            : 'bg-[#FAF5EF] text-[#6B5A56] hover:bg-[#EFE5DC]'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={`grid ${isMobileView ? 'grid-cols-2 gap-3' : 'grid-cols-4 gap-5'} font-sans`}>
                            {[
                                {
                                    id: 'cos1',
                                    name: 'Serum Tế Bào Gốc Damask Rose Peptide',
                                    desc: 'Tái sinh độ đàn hồi, mờ nếp nhăn 30ml',
                                    price: '920.000 đ',
                                    oldPrice: '1.150.000 đ',
                                    tag: '-20% SALE',
                                    rating: '4.9',
                                    icon: '💧',
                                    cat: 'serum'
                                },
                                {
                                    id: 'cos2',
                                    name: 'Kem Dưỡng Ẩm Khóa Nước Hydro Cream',
                                    desc: 'Cấp ẩm đa tầng suốt 72h cho da 50ml',
                                    price: '750.000 đ',
                                    oldPrice: '890.000 đ',
                                    tag: 'HOT',
                                    rating: '4.9',
                                    icon: '🧴',
                                    cat: 'skincare'
                                },
                                {
                                    id: 'cos3',
                                    name: 'Toner Nước Cân Bằng Chiết Xuất Hoa Cúc',
                                    desc: 'Làm dịu da mụn, se khít lỗ chân lông 200ml',
                                    price: '527.000 đ',
                                    oldPrice: '620.000 đ',
                                    tag: '-15%',
                                    rating: '4.8',
                                    icon: '🌸',
                                    cat: 'skincare'
                                },
                                {
                                    id: 'cos4',
                                    name: 'Kem Chống Nắng Phổ Rộng SPF 50+ PA++++',
                                    desc: 'Nâng tông trắng hồng tự nhiên 50ml',
                                    price: '580.000 đ',
                                    oldPrice: '680.000 đ',
                                    tag: 'NEW',
                                    rating: '5.0',
                                    icon: '☀️',
                                    cat: 'sunscreen'
                                },
                            ].map(item => (
                                <div
                                    key={item.id}
                                    className="bg-[#FAF7F2] rounded-2xl border border-[#EFE5DC] p-3 sm:p-4 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
                                >
                                    <div>
                                        <div className="relative aspect-square bg-white rounded-xl mb-2.5 flex items-center justify-center p-3 border border-[#EAE0D5] overflow-hidden">
                                            <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-[#B0543D] text-white text-[9px] font-bold rounded">
                                                {item.tag}
                                            </span>
                                            <button
                                                onClick={() => toggleLike(item.id)}
                                                className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-red-500"
                                            >
                                                <Heart className={`w-3.5 h-3.5 ${likedItems[item.id] ? 'fill-red-500 text-red-500' : ''}`} />
                                            </button>
                                            <div className="text-4xl sm:text-5xl group-hover:scale-110 transition-transform">
                                                {item.icon}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-1 text-[10px] text-amber-500 font-semibold mb-0.5">
                                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                            <span>{item.rating}</span>
                                        </div>

                                        <h3 className="font-bold text-xs text-[#2C2220] group-hover:text-[#B0543D] transition-colors line-clamp-2">
                                            {item.name}
                                        </h3>
                                        <p className="text-[10px] text-[#7A6A66] mt-0.5 line-clamp-1">
                                            {item.desc}
                                        </p>
                                    </div>

                                    <div className="mt-3 pt-2 border-t border-[#EFE5DC]">
                                        <div className="text-[10px] text-[#9E8E89] line-through">{item.oldPrice}</div>
                                        <div className="flex items-center justify-between gap-1.5 mt-0.5">
                                            <div className="font-bold text-xs sm:text-sm text-[#B0543D]">{item.price}</div>
                                            <button
                                                onClick={() => {
                                                    setCartCount(c => c + 1)
                                                    notify(`Đã thêm "${item.name}" vào giỏ hàng!`)
                                                }}
                                                className="px-2 py-1 bg-[#B0543D] hover:bg-[#974531] text-white text-[10px] font-bold rounded-lg shadow-sm cursor-pointer"
                                            >
                                                Mua
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4-Step Routine */}
                <section id="cos-routine" className="px-4 sm:px-8 py-10 max-w-5xl mx-auto w-full">
                    <div className="text-center mb-6">
                        <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#B0543D] block mb-1">
                            QUY TRÌNH CHUẨN DA LIỄU
                        </span>
                        <h2 className="text-xl sm:text-2xl font-serif text-[#2C2220]">
                            4 Bước Nuôi Dưỡng Làn Da Không Tuổi
                        </h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2.5' : 'grid-cols-4 gap-4'} font-sans`}>
                        {[
                            { num: '1', title: 'Làm Sạch Sâu', desc: 'Tẩy trang & Sữa rửa mặt tạo bọt mịn loại bỏ 99% bụi mịn' },
                            { num: '2', title: 'Cân Bằng', desc: 'Khôi phục độ pH 5.5, mở đường cho dưỡng chất thẩm thấu' },
                            { num: '3', title: 'Tinh Chất Serum', desc: 'Bổ sung Peptide tế bào gốc hồi sinh hàng rào bảo vệ' },
                            { num: '4', title: 'Khóa Ẩm', desc: 'Khóa ẩm 72h và lớp màng bảo vệ chống nắng phổ rộng' },
                        ].map(step => (
                            <div key={step.num} className="bg-white rounded-2xl p-4 border border-[#EFE5DC] text-center shadow-sm">
                                <div className="w-8 h-8 mx-auto rounded-full bg-[#B0543D] text-white font-bold text-xs flex items-center justify-center mb-2">
                                    {step.num}
                                </div>
                                <h3 className="font-serif font-bold text-sm text-[#2C2220] mb-1">{step.title}</h3>
                                <p className="text-[11px] text-[#7A6A66] leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* AI Skin Analysis */}
                <section id="cos-ai" className="px-4 sm:px-8 py-10 bg-gradient-to-r from-[#F5ECE1] via-[#EFE5DC] to-[#F5ECE1] border-y border-[#E0D0C0] font-sans">
                    <div className="max-w-2xl mx-auto bg-white p-5 sm:p-7 rounded-3xl border border-[#E0D0C0] shadow-xl text-center">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF5EF] text-[#B0543D] text-xs font-bold rounded-full mb-2">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>BẢN DEMO TƯƠNG TÁC: SOI DA ONLINE AI</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-serif text-[#2C2220] mb-1.5">
                            Phân Tích Tình Trạng Da Cá Nhân Hóa
                        </h3>
                        <p className="text-xs text-[#7A6A66] mb-4">
                            Chọn loại da hiện tại để AI Lumière đề xuất phác đồ thích hợp:
                        </p>

                        <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                            {[
                                { id: 'dry', label: 'Da Khô' },
                                { id: 'oily', label: 'Da Dầu' },
                                { id: 'aging', label: 'Lão Hóa' },
                            ].map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setSelectedSkinType(item.id)}
                                    className={`py-2 px-1 rounded-xl border font-bold transition-all cursor-pointer ${selectedSkinType === item.id
                                        ? 'bg-[#B0543D] text-white border-[#B0543D]'
                                        : 'bg-[#FAF7F2] text-[#6B5A56] border-[#EAE0D5]'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>

                        <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#EADFD5] text-left text-xs text-[#6B5A56] leading-relaxed">
                            {selectedSkinType === 'dry' && 'Da thiếu ẩm cần tái tạo màng lipid: Dùng Serum Damask Rose + Hydro Cream 2 lần/ngày.'}
                            {selectedSkinType === 'oily' && 'Da tiết nhiều bã nhờn: Dùng Toner Hoa Cúc se khít chân lông và kem chống nắng SPF 50+.'}
                            {selectedSkinType === 'aging' && 'Cấu trúc Collagen suy giảm: Dùng Serum Peptide hồi sinh biểu bì và tinh chất chống oxy hóa.'}
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#221C1F] text-[#C4B6B0] text-xs py-8 px-4 sm:px-8 shrink-0 font-sans border-t border-[#332A2E]">
                    <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-center sm:text-left">
                        <div>
                            <div className="font-serif font-bold text-base text-white">LUMIÈRE BEAUTÉ PARIS</div>
                            <div className="text-[10px] text-[#A89892] mt-1">Showroom: 88 Hai Bà Trưng, Quận 1, TP.HCM • Hotline: 1800 6688</div>
                        </div>
                        <div className="text-[10px] text-[#8C7D78] self-center">
                            © 2026 Lumière Beauté. Thiết kế bởi Nemark Digital.
                        </div>
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 7. WEBSITE MÁY PHA CÀ PHÊ (ZENTRIX HPT COFFEE)
    // =========================================================================
    if (slug.includes('ca-phe') || slug.includes('coffee')) {
        const coffeeMachines = [
            {
                name: 'Máy Pha Espresso Winci EM68 Pro PID',
                oldPrice: '21.900.000 đ',
                price: '18.890.000 đ',
                tag: '-14% HOT',
                specs: 'Áp suất 20 Bar Ý • Dual Boiler • Màn hình cảm ứng PID',
                segment: 'shop',
                image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=800&auto=format&fit=crop'
            },
            {
                name: 'Máy Pha Tự Động Winci X8 Barista',
                oldPrice: '22.500.000 đ',
                price: '18.890.000 đ',
                tag: 'BEST SELLER',
                specs: 'Xay hạt tự động 15 cấp • Đánh bọt sữa tự động One-Touch',
                segment: 'shop',
                image: 'https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?q=80&w=800&auto=format&fit=crop'
            },
            {
                name: 'Máy Pha Văn Phòng Winci Office Pro',
                oldPrice: '14.500.000 đ',
                price: '12.450.000 đ',
                tag: 'BÁN CHẠY',
                specs: 'Công suất 80 ly/ngày • Khay hâm tách thép 304',
                segment: 'office',
                image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop'
            },
            {
                name: 'Máy Pha Espresso Gia Đình Winci EM5216',
                oldPrice: '11.400.000 đ',
                price: '9.250.000 đ',
                tag: '-19% HOME',
                specs: 'Nhỏ gọn cao cấp • Đồng hồ đo áp chuẩn Ý • Vòi đánh sữa Inox',
                segment: 'home',
                image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'
            },
        ]

        const visibleCoffee = coffeeType === 'all' ? coffeeMachines : coffeeMachines.filter((m) => m.segment === coffeeType || coffeeType === 'shop')

        return (
            <div className="w-full min-h-full bg-[#11161B] text-slate-100 flex flex-col relative font-sans">
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-medium border border-amber-500/40">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        <span>{showNotification}</span>
                    </div>
                )}

                <div className="bg-[#0B0F14] text-amber-200/90 text-[11px] py-1.5 px-4 text-center font-medium border-b border-slate-800">
                    ☕ PHÂN PHỐI ĐỘC QUYỀN MÁY PHA CÀ PHÊ Ý & WINCI CHÍNH HÃNG • BẢO HÀNH 24 THÁNG • LẮP ĐẶT TOÀN QUỐC
                </div>

                <header className="sticky top-0 z-40 bg-[#0F141A]/95 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-md">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300 hover:text-white cursor-pointer">
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('cf-hero')} className="flex items-center gap-2.5 cursor-pointer">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center font-black text-white text-sm shadow">
                                <Coffee className="w-4 h-4" />
                            </div>
                            <div>
                                <span className="font-black text-lg tracking-wider text-white block leading-none">ZENTRIX</span>
                                <span className="text-[9px] text-amber-400 font-bold tracking-widest">ESPRESSO SYSTEMS</span>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-300">
                            <button onClick={() => scrollToSection('cf-hero')} className="text-amber-400 cursor-pointer">TRANG CHỦ</button>
                            <button onClick={() => scrollToSection('cf-products')} className="hover:text-white cursor-pointer">DÒNG MÁY PHA</button>
                            <button onClick={() => scrollToSection('cf-award')} className="hover:text-white cursor-pointer">CHỨNG NHẬN BARISTA</button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button onClick={() => notify(`🛒 Đang có ${cartCount} thiết bị trong báo giá`)} className="relative p-2 rounded-xl text-slate-300 hover:bg-slate-800 cursor-pointer">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full flex items-center justify-center">{cartCount}</span>
                        </button>
                        <button onClick={onOpenContactModal} className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase rounded-xl cursor-pointer">
                            ĐẶT MẪU NÀY
                        </button>
                    </div>
                </header>

                {renderMobileDrawer(
                    'ZENTRIX COFFEE',
                    [
                        { label: 'Trang Chủ', sectionId: 'cf-hero', icon: '☕' },
                        { label: 'Máy Pha Bán Chạy', sectionId: 'cf-products', icon: '⚡', badge: 'HOT' },
                        { label: 'Chứng Nhận & Setup Quán', sectionId: 'cf-award', icon: '🏆' },
                    ],
                    { bg: '#0F141A', text: '#F1F5F9', accent: '#F59E0B', border: 'border-slate-800', btnBg: '#F59E0B', btnText: '#0F172A' }
                )}

                <section id="cf-hero" className="px-4 sm:px-10 py-10 sm:py-14 border-b border-slate-800 bg-gradient-to-br from-[#0F141A] via-[#1B1714] to-[#0F141A]">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-1 lg:grid-cols-12 gap-8'} items-center`}>
                        <div className={`${isMobileView ? '' : 'lg:col-span-7'} space-y-4 text-left`}>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/15 text-amber-300 border border-amber-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                                ☕ CÔNG NGHỆ CHIẾT XUẤT PID Ý 2026
                            </span>
                            <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                                Máy Pha Cà Phê <br />
                                <span className="text-amber-400">Chuẩn Barista Chuyên Nghiệp</span>
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                                Đồng hành cùng chuỗi quán cà phê, văn phòng doanh nghiệp và gia đình với dòng máy Espresso áp suất ổn định, chiết xuất Crema dày mịn chuẩn Ý.
                            </p>
                            <div className={`grid ${isMobileView ? 'grid-cols-2' : 'grid-cols-4'} gap-2.5 pt-2`}>
                                {[
                                    { k: '20 Bar', v: 'Áp suất chuẩn Ý' },
                                    { k: '24 Tháng', v: 'Bảo hành tận nơi' },
                                    { k: 'Free Setup', v: 'Đào tạo pha chế' },
                                    { k: '500+ Quán', v: 'Đối tác toàn quốc' },
                                ].map((s, idx) => (
                                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-slate-800">
                                        <div className="font-black text-amber-400 text-sm">{s.k}</div>
                                        <div className="text-[10px] text-slate-400 mt-0.5">{s.v}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-3 pt-2">
                                <button onClick={() => scrollToSection('cf-products')} className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase rounded-xl shadow-lg cursor-pointer">
                                    KHÁM PHÁ DÒNG MÁY
                                </button>
                                <button onClick={onOpenContactModal} className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-slate-700 font-bold text-xs uppercase rounded-xl cursor-pointer">
                                    TƯ VẤN SETUP QUÁN
                                </button>
                            </div>
                        </div>

                        <div className={`${isMobileView ? '' : 'lg:col-span-5'}`}>
                            <div className="bg-[#161C24] border border-amber-500/30 rounded-3xl p-4 shadow-2xl">
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3 bg-slate-950">
                                    <img
                                        src="https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?q=80&w=800&auto=format&fit=crop"
                                        alt="Espresso Winci Flagship"
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 text-slate-950 text-[10px] font-black rounded-full uppercase">
                                        FLAGSHIP 2026
                                    </span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <div className="font-bold text-white text-sm">Winci EM68 Pro Dual-Boiler</div>
                                        <div className="text-[11px] text-slate-400">Công suất 120–150 ly/giờ • Bơm ULKA Ý</div>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <div className="text-amber-400 font-black text-base">18.890.000 đ</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="cf-products" className="py-10 px-4 sm:px-8 max-w-6xl mx-auto w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                        <div>
                            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">DANH MỤC THIẾT BỊ</span>
                            <h2 className="text-xl sm:text-2xl font-black text-white">Máy Pha Cà Phê Bán Chạy</h2>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                            {[
                                { k: 'all', l: 'Tất cả' },
                                { k: 'shop', l: 'Quán Café' },
                                { k: 'office', l: 'Văn phòng' },
                                { k: 'home', l: 'Gia đình' },
                            ].map((tab) => (
                                <button
                                    key={tab.k}
                                    onClick={() => setCoffeeType(tab.k)}
                                    className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${coffeeType === tab.k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
                                >
                                    {tab.l}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-4 gap-4'}`}>
                        {visibleCoffee.map((item, idx) => (
                            <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-3.5 flex flex-col justify-between hover:border-amber-500/40 transition-all group">
                                <div>
                                    <div className="relative aspect-[4/3] bg-slate-950 rounded-xl mb-3 overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <span className="absolute top-2 left-2 bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">
                                            {item.tag}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-sm text-white line-clamp-2 mb-1">{item.name}</h3>
                                    <p className="text-[11px] text-slate-400 leading-relaxed mb-3">{item.specs}</p>
                                </div>
                                <div className="mt-2 pt-3 border-t border-slate-800 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-500 line-through">{item.oldPrice}</div>
                                        <div className="font-black text-amber-400 text-sm">{item.price}</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setCartCount((c) => c + 1)
                                            notify(`Đã thêm ${item.name} vào danh sách báo giá!`)
                                        }}
                                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-lg cursor-pointer"
                                    >
                                        Chọn Mua
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="cf-award" className="py-10 px-4 sm:px-8 max-w-6xl mx-auto w-full border-t border-slate-800/80">
                    <div className={`grid ${isMobileView ? 'grid-cols-1 gap-4' : 'grid-cols-3 gap-5'}`}>
                        {[
                            { title: 'Chính Hãng Winci & Ý', desc: 'Đầy đủ CO/CQ nhập khẩu nguyên chiếc, linh kiện bơm ULKA & boiler đồng bền bỉ.' },
                            { title: 'Bảo Trì & Thay Thế 24H', desc: 'Đội ngũ kỹ thuật viên có mặt tận quán trong 24h tại Hà Nội, TP.HCM & Đà Nẵng.' },
                            { title: 'Tặng Khóa Đào Tạo Barista', desc: 'Hướng dẫn căn chỉnh độ mịn xay, đánh sữa Latte Art & công thức menu kinh doanh.' },
                        ].map((b, i) => (
                            <div key={i} className="p-5 rounded-2xl bg-[#161C24] border border-slate-800">
                                <div className="font-bold text-amber-400 text-sm mb-1.5">{b.title}</div>
                                <p className="text-xs text-slate-400 leading-relaxed">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="bg-slate-950 text-slate-500 text-xs py-6 text-center border-t border-slate-800 mt-auto">
                    © 2026 Zentrix Espresso Systems Vietnam. Thiết kế bởi Nemark Digital.
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 8. WEBSITE HỌC TIẾNG HÀN TOPIK & DU HỌC (KR SEOUL K-ACADEMY - EXACT TIENG-HAN-TOPIK.PNG)
    // =========================================================================
    if (slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')) {
        const quizQuestions = [
            {
                q: "Phụ âm tiếng Hàn nào dưới đây tương ứng với âm 'S' / 's'?",
                options: ["ㄱ (g/k)", "ㄴ (n)", "ㅅ (s)", "ㅁ (m)"],
                correct: 2,
                explanation: "Chính xác! 'ㅅ' (siot) là phụ âm phát âm là 's' trong hệ thống bảng chữ cái Hangeul chuẩn SNU."
            },
            {
                q: "Từ '안녕하세요' (Annyeonghaseyo) trong tiếng Hàn có nghĩa là gì?",
                options: ["Cảm ơn", "Xin chào", "Tạm biệt", "Chúc ngủ ngon"],
                correct: 1,
                explanation: "Chính xác! '안녕하세요' là câu chào chuẩn mực, lịch sự và phổ biến nhất của người Hàn Quốc."
            },
            {
                q: "Đuôi câu nào sau đây dùng để biểu thị thì QUÁ KHỨ trong tiếng Hàn?",
                options: ["-아요 / -어요", "-았어요 / -었어요", "-(으)ㄹ 거예요", "-고 싶어요"],
                correct: 1,
                explanation: "Chính xác! Đuôi '-았어요 / -었어요' là thì quá khứ chuẩn trong giáo trình Đại học Quốc gia Seoul."
            },
            {
                q: "Để đạt chứng chỉ TOPIK II (Cấp 3), thí sinh cần đạt tối thiểu bao nhiêu điểm?",
                options: ["80 điểm", "120 điểm", "150 điểm", "190 điểm"],
                correct: 1,
                explanation: "Chính xác! TOPIK 3 yêu cầu tối thiểu 120/300 điểm, là mốc vàng để du học chuyển tiếp và đi làm doanh nghiệp Hàn."
            }
        ]

        const answeredQuestionsCount = Object.keys(koreanQuizAnswers).length
        const correctAnswersCount = quizQuestions.reduce((acc, q, idx) => koreanQuizAnswers[idx] === q.correct ? acc + 1 : acc, 0)
        const isQuizFinished = answeredQuestionsCount === quizQuestions.length

        return (
            <div className="w-full min-h-full bg-slate-50 text-slate-800 flex flex-col relative font-sans">
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-blue-500/40 animate-in fade-in slide-in-from-top-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                {/* Topbar tiện ích */}
                <div className="bg-[#080E1A] text-slate-300 text-[11px] py-2 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 border-b border-blue-950/60 shrink-0">
                    <div className="flex items-center gap-2 truncate">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="font-extrabold text-blue-400 tracking-wider">KR SEOUL K-ACADEMY</span>
                        {!isMobileView && (
                            <>
                                <span className="hidden md:inline text-slate-500">•</span>
                                <span className="hidden md:inline font-medium text-slate-300">GIÁO TRÌNH SNU CHUẨN ĐẠI HỌC QUỐC GIA SEOUL</span>
                                <span className="hidden lg:inline text-slate-500">•</span>
                                <span className="hidden lg:inline text-emerald-400 font-semibold">CAM KẾT ĐẦU RA TOPIK 3–4</span>
                            </>
                        )}
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold shrink-0 ml-auto">
                        <a href="tel:0968222999" className="hover:text-white flex items-center gap-1.5 transition-colors">
                            <Phone className="w-3 h-3 text-blue-400" />
                            <span>Hotline: <strong className="text-white">0968 222 999</strong></span>
                        </a>
                        {!isMobileView && (
                            <>
                                <span className="text-slate-600 hidden sm:inline">|</span>
                                <span className="text-slate-400 hidden sm:inline">
                                    📍 Hà Nội – TP.HCM – Seoul (Gangnam)
                                </span>
                            </>
                        )}
                    </div>
                </div>

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shrink-0 shadow-sm">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                                title="Mở menu tiếng Hàn"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('kr-hero')} className="flex items-center gap-2.5 cursor-pointer select-none">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-md shadow-blue-500/20">
                                KR
                            </div>
                            <div>
                                <div className="font-black text-base sm:text-lg tracking-tight leading-none">
                                    <span className="text-slate-900">KR SEOUL </span>
                                    <span className="text-blue-600">K-ACADEMY</span>
                                </div>
                                <div className="text-[9px] font-bold text-slate-400 tracking-wider mt-0.5">
                                    SEOUL NATIONAL UNIV. CURRICULUM
                                </div>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-600">
                            <button onClick={() => scrollToSection('kr-hero')} className="text-blue-600 border-b-2 border-blue-600 pb-1 cursor-pointer">
                                Trang Chủ
                            </button>
                            <button onClick={() => scrollToSection('kr-courses')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Khóa Học SNU
                            </button>
                            <button onClick={() => scrollToSection('kr-topik')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Luyện Thi TOPIK I & II
                            </button>
                            <button onClick={() => scrollToSection('kr-duhoc')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Du Học Hàn Quốc 1–1
                            </button>
                            <button onClick={() => scrollToSection('kr-schedule')} className="hover:text-blue-600 transition-colors cursor-pointer">
                                Lịch Khai Giảng
                            </button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => scrollToSection('kr-quiz')}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-full shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>TEST TRÌNH ĐỘ 0Đ</span>
                        </button>
                        <button
                            onClick={onOpenContactModal}
                            className="hidden sm:inline-flex px-3.5 py-2 border border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-bold text-xs uppercase rounded-full transition-all cursor-pointer"
                        >
                            ĐẶT MẪU NÀY
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'KR SEOUL K-ACADEMY',
                    [
                        { label: 'Trang Chủ', sectionId: 'kr-hero', icon: '🇰🇷' },
                        { label: 'Khóa Học SNU Tiêu Biểu', sectionId: 'kr-courses', icon: '📚', badge: 'SNU' },
                        { label: 'Luyện Thi TOPIK Cấp Tốc', sectionId: 'kr-topik', icon: '🎯', badge: 'CAM KẾT' },
                        { label: 'Trắc Nghiệm Hangeul 0Đ', sectionId: 'kr-quiz', icon: '✍️', badge: 'AI TEST' },
                        { label: 'Du Học Hàn Quốc 1–1', sectionId: 'kr-duhoc', icon: '✈️', badge: 'VISA 99%' },
                        { label: 'Lịch Khai Giảng Mới Nhất', sectionId: 'kr-schedule', icon: '📅' },
                    ],
                    {
                        bg: '#0A0F1D',
                        text: '#F8FAFC',
                        accent: '#2563EB',
                        border: 'border-slate-800',
                        btnBg: '#2563EB',
                        btnText: '#FFFFFF'
                    }
                )}

                {/* Hero Section */}
                <section
                    id="kr-hero"
                    style={{
                        backgroundColor: '#070D1E',
                        background: 'linear-gradient(135deg, #070D1E 0%, #111B38 50%, #070D1E 100%)',
                    }}
                    className="relative px-4 sm:px-10 py-12 sm:py-16 text-white border-b border-blue-950 overflow-hidden"
                >
                    {!isMobileView && (
                        <>
                            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
                        </>
                    )}

                    <div className={`relative max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-12 gap-8'} items-center`}>
                        {/* Left Column */}
                        <div className={`${isMobileView ? 'w-full' : 'lg:col-span-7'} space-y-4 text-left`}>
                            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-300 ${isMobileView ? 'text-[10px]' : 'text-xs'} font-bold uppercase tracking-wider shadow-sm flex-wrap max-w-full text-center`}>
                                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                                <span>PHƯƠNG PHÁP PHẢN XẠ K-WAVE CHUẨN GIỌNG SEOUL</span>
                            </div>

                            <h1 className={`${isMobileView ? 'text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                                Chinh Phục TOPIK <span className="text-sky-400">Chắp Cánh</span> <br />
                                <span className="text-sky-400">Ước Mơ</span> Hàn Quốc
                            </h1>

                            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                                Lộ trình đào tạo tiếng Hàn toàn diện từ cơ bản đến cao cấp. Đội ngũ giảng viên bản xứ SNU kèm sát, cam kết đỗ TOPIK 3 - 4 chỉ sau 4 tháng.
                            </p>

                            {/* Statistics Row */}
                            <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'}`}>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-sky-400">98.6%</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Đỗ TOPIK 3-4-5</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-amber-400">100%</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Giảng viên SNU</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-emerald-400">4.800+</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Đỗ Visa Du Học</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <div className="text-xl font-black text-indigo-400">Top 1</div>
                                    <div className="text-[10px] text-slate-300 font-medium">Giáo Trình SNU</div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-3 pt-3">
                                <button
                                    onClick={() => {
                                        notify('🎉 Đã ghi nhận đăng ký học thử! Chuyên viên KR SEOUL sẽ liên hệ tư vấn lộ trình.')
                                        if (onOpenContactModal) onOpenContactModal()
                                    }}
                                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase rounded-full shadow-lg shadow-blue-600/30 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
                                >
                                    <span>ĐĂNG KÝ HỌC THỬ</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('kr-courses')}
                                    className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs uppercase rounded-full backdrop-blur-sm transition-all cursor-pointer"
                                >
                                    LỘ TRÌNH CHI TIẾT
                                </button>
                            </div>
                        </div>

                        {/* Right Feature Card (Hero Highlight Card - Exact to tieng-han-topik.png) */}
                        <div className={`${isMobileView ? 'w-full' : 'lg:col-span-5'} flex justify-center`}>
                            <div className="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border border-white/40 max-w-md w-full relative">
                                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 border border-slate-200">
                                    <img
                                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop"
                                        alt="Lớp TOPIK II Cấp Tốc"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-2.5 left-2.5 bg-blue-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                        Khóa T9 Tuyển Sinh
                                    </div>
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900 leading-snug">
                                    Lớp TOPIK II Cấp Tốc (Khóa T9)
                                </h3>
                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                    Kèm 1–1 chiến thuật viết câu 51–54, luyện đề thi thật các năm và mô phỏng phòng thi chuẩn IBT.
                                </p>
                                <div className="my-3 space-y-1 text-xs font-semibold text-slate-700">
                                    <div className="flex items-center gap-1.5 text-emerald-600">
                                        <Check className="w-4 h-4 shrink-0" />
                                        <span>Cam kết hoàn 100% học phí nếu không đạt điểm</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-blue-600">
                                        <Check className="w-4 h-4 shrink-0" />
                                        <span>Tặng trọn bộ giáo trình SNU trị giá 1.200.000 đ</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        notify('🎁 Đã áp dụng mã học bổng 30% cho Khóa TOPIK T9!')
                                        if (onOpenContactModal) onOpenContactModal()
                                    }}
                                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                                >
                                    NHẬN HỌC BỔNG 30%
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Ribbon Strip (Inspired by GC Nature's trust badges) */}
                <div style={{ backgroundColor: '#0A1124' }} className="bg-[#0A1124] text-slate-200 py-3.5 px-4 sm:px-8 border-b border-blue-900/60 flex flex-wrap items-center justify-around gap-4 text-xs font-semibold">
                    <div className="flex items-center gap-2">
                        <span className="text-base">🇰🇷</span>
                        <span>100% Giảng Viên Bản Xứ ĐH Quốc Gia Seoul & Yonsei</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-base">📜</span>
                        <span>Cam Kết Đầu Ra TOPIK 3–4 Bằng Hợp Đồng Pháp Lý</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-base">💻</span>
                        <span>Phòng Máy Thi Thử AI Chuẩn Đề NIIED 0đ</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-base">✈️</span>
                        <span>Tỷ Lệ Đỗ Visa Du Học Hàn Quốc 99.8%</span>
                    </div>
                </div>

                {/* Flash Sale / Học Bổng K-Wave Countdown Ribbon */}
                <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-600 text-white py-2.5 px-4 text-center text-xs font-bold flex flex-wrap items-center justify-center gap-3 shadow-inner">
                    <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 rounded-full text-[10px] font-black uppercase tracking-wider shadow-xs">
                        ƯU ĐÃI TUYỂN SINH T9
                    </span>
                    <span>Học Bổng Chào Thu 2026: Giảm 30% Học Phí + Tặng Bộ Giáo Trình SNU 6 Tập (Trị giá 1.200.000 đ)</span>
                    <button
                        onClick={onOpenContactModal}
                        className="px-3 py-1 bg-white text-blue-700 hover:bg-amber-300 hover:text-slate-950 rounded-lg text-xs font-black uppercase transition-all shadow-xs cursor-pointer active:scale-95"
                    >
                        Nhận Ngay
                    </button>
                </div>

                {/* Các Khóa Học Tiêu Biểu */}
                <section id="kr-courses" className="py-14 px-4 sm:px-8 bg-slate-50 border-b border-slate-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-1">
                                CHƯƠNG TRÌNH ĐÀO TẠO CHUẨN QUỐC TẾ
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Các Khóa Học Tiêu Biểu
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl mx-auto leading-relaxed">
                                Giáo trình chuẩn Đại học Quốc gia Seoul, thực hành hội thoại trực tiếp cùng giảng viên người Hàn.
                            </p>
                        </div>

                        {/* 3 Thẻ Khóa Học Khớp 100% Bản Vẽ Full */}
                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-5' : 'grid-cols-3 gap-6'}`}>
                            {/* Khóa 1: Tiếng Hàn Nhập Môn */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
                                <div>
                                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                        <img
                                            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop"
                                            alt="Tiếng Hàn Nhập Môn"
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-2.5 left-2.5 bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                                            TOPIK I (CẤP 1 - 2)
                                        </span>
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                                        Tiếng Hàn Nhập Môn & Sơ Cấp
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Bảng chữ cái Hangeul trong 3 ngày, giao tiếp hàng ngày tự tin, 1,200 từ vựng cốt lõi.
                                    </p>
                                    <ul className="text-xs text-slate-600 space-y-1 mb-4">
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>32 buổi hội thoại phản xạ trực tiếp</span>
                                        </li>
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Luyện phát âm chuẩn Seoul cùng giáo viên bản xứ</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">3.200.000 đ</div>
                                        <div className="font-black text-lg text-slate-900">2.490.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('Đã chọn khóa Sơ Cấp! Đang kết nối tư vấn.')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>

                            {/* Khóa 2: Luyện Thi TOPIK Trung Cấp (Thẻ Nổi Bật) */}
                            <div className="bg-white rounded-3xl p-5 border-2 border-blue-600 shadow-2xl relative flex flex-col justify-between transform -translate-y-1">
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase shadow-md">
                                    TOPIK II (CẤP 3 - 4) • HOT
                                </div>
                                <div>
                                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100 mt-1">
                                        <img
                                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
                                            alt="Luyện Thi TOPIK Trung Cấp"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                                        Luyện Thi TOPIK Trung Cấp
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Chiến thuật làm bài Nghe – Đọc – Viết, luyện đề thi thật và thi thử phòng máy AI độc quyền.
                                    </p>
                                    <ul className="text-xs text-slate-600 space-y-1 mb-4">
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Kèm viết luận câu 53-54 sửa chi tiết từng câu chữ</span>
                                        </li>
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Thi thử 10 bộ đề TOPIK chuẩn IBT mới nhất</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">4.900.000 đ</div>
                                        <div className="font-black text-lg text-blue-600">3.890.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('Đã chọn khóa TOPIK II! Đang kết nối tư vấn.')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer shadow-md shadow-blue-500/20"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>

                            {/* Khóa 3: Tiếng Hàn Doanh Nghiệp & Du Học */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
                                <div>
                                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                        <img
                                            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop"
                                            alt="Tiếng Hàn Doanh Nghiệp & Du Học"
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-2.5 left-2.5 bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                                            DU HỌC & K-BUSINESS
                                        </span>
                                    </div>
                                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                                        Tiếng Hàn Doanh Nghiệp & Du Học
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                                        Viết CV tiếng Hàn, phỏng vấn xin visa Đại sứ quán, giao tiếp thương mại và dịch thuật chuyên sâu.
                                    </p>
                                    <ul className="text-xs text-slate-600 space-y-1 mb-4">
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Luyện mock interview 1–1 với cựu du học sinh SNU</span>
                                        </li>
                                        <li className="flex items-center gap-1.5">
                                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                            <span>Hỗ trợ hồ sơ xin học bổng chính phủ GKS</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">5.800.000 đ</div>
                                        <div className="font-black text-lg text-slate-900">4.690.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('Đã chọn khóa Du Học & Doanh Nghiệp!')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer"
                                    >
                                        Đăng ký
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Luyện Thi TOPIK Cấp Tốc & Cam Kết Đầu Ra */}
                <section id="kr-topik" className="py-14 px-4 sm:px-8 bg-white border-b border-slate-200">
                    <div className="max-w-6xl mx-auto">
                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-2 gap-10'} items-center`}>
                            <div>
                                <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-2">
                                    HỆ THỐNG CAM KẾT CHẤT LƯỢNG
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                                    Cam Kết Đậu TOPIK 3–4 <br />
                                    <span className="text-blue-600">Bằng Hợp Đồng Đào Tạo</span>
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                                    Mọi học viên tại KR SEOUL K-ACADEMY đều được ký hợp đồng bảo đảm đầu ra. Nếu không đạt chứng chỉ mong muốn sau kỳ thi chính thức, học viên được học lại hoàn toàn miễn phí 100%.
                                </p>

                                <div className="mt-6 space-y-4">
                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                                            1
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Giảng Viên 100% ĐH Quốc Gia Seoul & SKY</h4>
                                            <p className="text-xs text-slate-600 mt-0.5">Đội ngũ giảng viên bản ngữ có bằng thạc sĩ giáo dục tiếng Hàn, kèm cặp phát âm chuẩn giọng thủ đô.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                                            2
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Ngân Hàng 50+ Bộ Đề TOPIK Chuẩn Thi Thử</h4>
                                            <p className="text-xs text-slate-600 mt-0.5">Phần mềm thi thử trên máy tính độc quyền mô phỏng chuẩn định dạng thi TOPIK IBT mới nhất của NIIED.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 mt-0.5">
                                            3
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-900">Hỗ Trợ Học Bổng Du Học Hàn Quốc Trọn Gói</h4>
                                            <p className="text-xs text-slate-600 mt-0.5">Hướng dẫn viết kế hoạch học tập, luyện phỏng vấn visa với Đại sứ quán và xin học bổng từ 30% đến 100%.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
                                <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                                    <div className="flex items-center gap-2.5">
                                        <Award className="w-6 h-6 text-amber-400" />
                                        <div>
                                            <div className="font-bold text-sm text-white">LỘ TRÌNH CHUẨN SNU</div>
                                            <div className="text-[10px] text-slate-400">Từ mất gốc đến TOPIK 4</div>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-amber-400/10 text-amber-400 border border-amber-400/30 rounded-full text-[10px] font-bold uppercase">
                                        CAM KẾT 4 THÁNG
                                    </span>
                                </div>

                                <div className="space-y-4 text-xs">
                                    <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
                                        <div className="flex justify-between font-bold text-blue-400 mb-1">
                                            <span>Giai đoạn 1: Hangeul & Phát Âm Chuẩn</span>
                                            <span>Tháng 1</span>
                                        </div>
                                        <p className="text-slate-300 text-[11px]">Làm chủ bảng chữ cái, phát âm nối âm, biến âm và 300 câu giao tiếp căn bản.</p>
                                    </div>

                                    <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
                                        <div className="flex justify-between font-bold text-sky-400 mb-1">
                                            <span>Giai đoạn 2: Sơ Cấp 1 & 2 (TOPIK I)</span>
                                            <span>Tháng 2</span>
                                        </div>
                                        <p className="text-slate-300 text-[11px]">800 từ vựng và 40 ngữ pháp căn bản, đạt mốc 140+ điểm TOPIK Cấp 2.</p>
                                    </div>

                                    <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700">
                                        <div className="flex justify-between font-bold text-amber-400 mb-1">
                                            <span>Giai đoạn 3: Bứt Phá TOPIK II (Cấp 3–4)</span>
                                            <span>Tháng 3–4</span>
                                        </div>
                                        <p className="text-slate-300 text-[11px]">Chiến thuật viết luận câu 53 biểu đồ & câu 54 nghị luận xã hội, luyện đề thật chuyên sâu.</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        notify('🎉 Đã nhận yêu cầu tư vấn lộ trình TOPIK 4 tháng!')
                                        if (onOpenContactModal) onOpenContactModal()
                                    }}
                                    className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer"
                                >
                                    ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Đội Ngũ Giảng Viên SNU & Yonsei (Faculty of Excellence) */}
                <section id="kr-faculty" className="py-14 px-4 sm:px-8 bg-slate-50 border-b border-slate-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-1">
                                ĐỘI NGŨ GIẢNG VIÊN TOP 1
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Học Cùng Giảng Viên Bản Xứ ĐH Seoul & Yonsei
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl mx-auto leading-relaxed">
                                100% giảng viên sở hữu bằng Thạc sĩ Sư phạm Ngôn ngữ, tối thiểu 7 năm kinh nghiệm luyện thi TOPIK và phỏng vấn visa du học.
                            </p>
                        </div>

                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-4' : 'grid-cols-4 gap-6'}`}>
                            {/* Giảng viên 1 */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md hover:shadow-xl transition-all text-center flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden border-3 border-blue-600 mb-3 shadow-md">
                                    <img
                                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
                                        alt="Thầy Park Sung-Min"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900">Thầy Park Sung-Min</h3>
                                <div className="text-xs font-bold text-blue-600 mb-2">Trưởng Khoa Đào Tạo</div>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                    12 năm giảng dạy tại Viện Ngôn ngữ ĐH Quốc gia Seoul (SNU). Chuyên gia nắn âm chuẩn giọng thủ đô cho người Việt.
                                </p>
                                <div className="mt-3 pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-1 text-amber-500 text-xs font-bold">
                                    <Star className="w-3.5 h-3.5 fill-current" />
                                    <span>5.0 / 5.0 (920 đánh giá)</span>
                                </div>
                            </div>

                            {/* Giảng viên 2 */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md hover:shadow-xl transition-all text-center flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden border-3 border-indigo-600 mb-3 shadow-md">
                                    <img
                                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
                                        alt="Cô Kim Min-Ji"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900">Cô Kim Min-Ji</h3>
                                <div className="text-xs font-bold text-indigo-600 mb-2">Thạc Sĩ ĐH Yonsei</div>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                    Cựu Giám khảo chấm thi TOPIK Viện NIIED. Chuyên gia huấn luyện chiến thuật viết luận câu 51-54 bứt phá điểm số.
                                </p>
                                <div className="mt-3 pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-1 text-amber-500 text-xs font-bold">
                                    <Star className="w-3.5 h-3.5 fill-current" />
                                    <span>4.9 / 5.0 (1.140 đánh giá)</span>
                                </div>
                            </div>

                            {/* Giảng viên 3 */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md hover:shadow-xl transition-all text-center flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden border-3 border-sky-600 mb-3 shadow-md">
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
                                        alt="Thầy Lee Dong-Wook"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900">Thầy Lee Dong-Wook</h3>
                                <div className="text-xs font-bold text-sky-600 mb-2">Cố Vấn Tuyển Sinh SKY</div>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                    Thạc sĩ Quan hệ Quốc tế Korea University. Đã hỗ trợ hơn 850 học viên xin thành công học bổng toàn phần chính phủ GKS.
                                </p>
                                <div className="mt-3 pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-1 text-amber-500 text-xs font-bold">
                                    <Star className="w-3.5 h-3.5 fill-current" />
                                    <span>5.0 / 5.0 (680 đánh giá)</span>
                                </div>
                            </div>

                            {/* Giảng viên 4 */}
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md hover:shadow-xl transition-all text-center flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden border-3 border-emerald-600 mb-3 shadow-md">
                                    <img
                                        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop"
                                        alt="Cô Lê Thu Trang"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900">Cô Lê Thu Trang</h3>
                                <div className="text-xs font-bold text-emerald-600 mb-2">TOPIK 6 (292/300)</div>
                                <p className="text-[11px] text-slate-500 leading-relaxed">
                                    Tốt nghiệp loại Xuất sắc khoa Ngôn ngữ Hàn ĐHQGHN, 8 năm kèm cặp học viên mất gốc đạt TOPIK 3-4 chỉ sau 1 khóa.
                                </p>
                                <div className="mt-3 pt-3 border-t border-slate-100 w-full flex items-center justify-center gap-1 text-amber-500 text-xs font-bold">
                                    <Star className="w-3.5 h-3.5 fill-current" />
                                    <span>4.9 / 5.0 (850 đánh giá)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Bảng Vàng Học Viên & Chứng Chỉ Thật (Student Hall of Fame) */}
                <section id="kr-halloffame" className="py-14 px-4 sm:px-8 bg-slate-900 text-white border-b border-blue-950">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest block mb-1">
                                KẾT QUẢ THỰC TẾ CỦA HỌC VIÊN
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white">
                                Bảng Vàng Điểm Thi TOPIK & Học Bổng Du Học
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto leading-relaxed">
                                Hơn 4.800+ học viên đã bứt phá mục tiêu chứng chỉ tiếng Hàn và nhập học các trường đại học hàng đầu Seoul.
                            </p>
                        </div>

                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-5' : 'grid-cols-3 gap-6'}`}>
                            {/* Học viên 1 */}
                            <div className="bg-slate-800/90 rounded-3xl p-6 border border-slate-700 shadow-xl flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700 shrink-0 border border-slate-600">
                                            <img
                                                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop"
                                                alt="Nguyễn Thu Hà"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-sm text-white">Nguyễn Thu Hà</h4>
                                            <div className="text-[11px] text-slate-400">Khóa TOPIK II Cấp Tốc T5/2026</div>
                                        </div>
                                    </div>
                                    <div className="p-3 bg-blue-950/60 rounded-xl border border-blue-800/60 mb-3 flex items-center justify-between">
                                        <span className="text-xs font-bold text-sky-300">Chứng chỉ đạt được:</span>
                                        <span className="px-2 py-0.5 bg-blue-600 text-white font-black text-xs rounded-md">
                                            TOPIK 4 (198/300)
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-300 leading-relaxed italic">
                                        "Mình từng mất gốc tiếng Hàn và sợ câu 54 nghị luận vô cùng. Nhờ thầy Park và cô Min-Ji sửa từng câu chữ, mình đã đạt mốc 198 điểm chỉ sau 4 tháng!"
                                    </p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-700 text-[11px] text-slate-400">
                                    Trúng tuyển: <strong>Đại học Nữ sinh Ewha</strong>
                                </div>
                            </div>

                            {/* Học viên 2 */}
                            <div className="bg-slate-800/90 rounded-3xl p-6 border border-amber-500/40 shadow-xl flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700 shrink-0 border border-slate-600">
                                            <img
                                                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop"
                                                alt="Trần Đăng Khoa"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-sm text-white">Trần Đăng Khoa</h4>
                                            <div className="text-[11px] text-slate-400">Khóa Luyện Thi Du Học Top 1</div>
                                        </div>
                                    </div>
                                    <div className="p-3 bg-amber-950/40 rounded-xl border border-amber-500/40 mb-3 flex items-center justify-between">
                                        <span className="text-xs font-bold text-amber-300">Học bổng đạt được:</span>
                                        <span className="px-2 py-0.5 bg-amber-500 text-slate-950 font-black text-xs rounded-md">
                                            HỌC BỔNG 70% SNU
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-300 leading-relaxed italic">
                                        "Bộ tài liệu phỏng vấn visa và hồ sơ kế hoạch học tập của KR SEOUL giúp mình tự tin 100% trước Đại sứ quán. Giờ mình đã đặt chân đến Seoul!"
                                    </p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-700 text-[11px] text-slate-400">
                                    Trúng tuyển: <strong>Đại học Quốc gia Seoul (SNU)</strong>
                                </div>
                            </div>

                            {/* Học viên 3 */}
                            <div className="bg-slate-800/90 rounded-3xl p-6 border border-slate-700 shadow-xl flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-700 shrink-0 border border-slate-600">
                                            <img
                                                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
                                                alt="Phạm Phương Linh"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-sm text-white">Phạm Phương Linh</h4>
                                            <div className="text-[11px] text-slate-400">Khóa Tiếng Hàn Thương Mại 1-1</div>
                                        </div>
                                    </div>
                                    <div className="p-3 bg-emerald-950/50 rounded-xl border border-emerald-700/50 mb-3 flex items-center justify-between">
                                        <span className="text-xs font-bold text-emerald-300">Chứng chỉ đạt được:</span>
                                        <span className="px-2 py-0.5 bg-emerald-600 text-white font-black text-xs rounded-md">
                                            TOPIK 6 (284/300)
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-300 leading-relaxed italic">
                                        "Lớp tiếng Hàn doanh nghiệp thực chiến giúp mình trúng tuyển vị trí Trợ lý Giám đốc tại Tập đoàn CJ với mức lương khởi điểm hơn 35 triệu/tháng."
                                    </p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-700 text-[11px] text-slate-400">
                                    Hiện tại: <strong>Chuyên viên Đối ngoại CJ Group</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section Interactive Hangeul & TOPIK Placement Test */}
                <section id="kr-quiz" className="py-14 px-4 sm:px-8 bg-slate-100/80 border-b border-slate-200">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-600/10 text-blue-700 rounded-full text-xs font-extrabold uppercase mb-2">
                                <Sparkles className="w-3.5 h-3.5" />
                                HỆ THỐNG ĐÁNH GIÁ NĂNG LỰC TƯƠNG TÁC
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Trắc Nghiệm Trình Độ Tiếng Hàn (0đ)
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2">
                                Kiểm tra nhanh phản xạ bảng chữ cái, từ vựng và ngữ pháp SNU để nhận ngay kết quả và voucher học bổng.
                            </p>
                        </div>

                        {/* Quiz Widget Card */}
                        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200">
                            {/* Quiz Header & Progress */}
                            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-100 mb-6 gap-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xs">
                                        SNU
                                    </div>
                                    <div>
                                        <div className="font-bold text-xs text-slate-900">Bài Test Trình Độ Sơ Cấp – Trung Cấp</div>
                                        <div className="text-[10px] text-slate-400">4 câu hỏi trắc nghiệm tương tác chuẩn NIIED</div>
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-2">
                                    {isQuizFinished ? (
                                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold rounded-lg">
                                            HOÀN THÀNH ({correctAnswersCount}/{quizQuestions.length} ĐÚNG)
                                        </span>
                                    ) : answeredQuestionsCount > 0 ? (
                                        <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-extrabold rounded-lg">
                                            ĐANG LÀM ({answeredQuestionsCount}/{quizQuestions.length} CÂU)
                                        </span>
                                    ) : (
                                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-extrabold rounded-lg">
                                            CHƯA LÀM (0/4)
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Quiz Questions List */}
                            <div className="space-y-6">
                                {quizQuestions.map((qItem, qIdx) => {
                                    const userChosenOpt = koreanQuizAnswers[qIdx]
                                    const isQuestionAnswered = userChosenOpt !== undefined

                                    return (
                                        <div key={qIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                                            <div className="flex items-start gap-2.5 mb-3">
                                                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                    {qIdx + 1}
                                                </span>
                                                <h4 className="font-bold text-xs sm:text-sm text-slate-800 leading-snug">
                                                    {qItem.q}
                                                </h4>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                                                {qItem.options.map((opt, optIdx) => {
                                                    const isSelected = userChosenOpt === optIdx
                                                    const isCorrectOption = optIdx === qItem.correct

                                                    let btnStyle = "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                                                    if (isQuestionAnswered) {
                                                        if (isSelected && isCorrectOption) {
                                                            btnStyle = "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                                                        } else if (isSelected && !isCorrectOption) {
                                                            btnStyle = "bg-rose-600 text-white border-rose-600 shadow-sm"
                                                        } else if (!isSelected && isCorrectOption) {
                                                            btnStyle = "bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold"
                                                        } else {
                                                            btnStyle = "bg-white text-slate-400 border-slate-200 opacity-60"
                                                        }
                                                    }

                                                    return (
                                                        <button
                                                            key={optIdx}
                                                            onClick={() => {
                                                                setKoreanQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }))
                                                                setSelectedKoreanQuiz(qIdx)
                                                                if (optIdx === qItem.correct) {
                                                                    setKoreanQuizResult(`Chính xác! ${qItem.explanation}`)
                                                                    notify(`🎉 Câu ${qIdx + 1}: Đúng rồi!`)
                                                                } else {
                                                                    setKoreanQuizResult(`Gợi ý: Bạn đã chọn "${opt}". Đáp án chính xác là "${qItem.options[qItem.correct]}". ${qItem.explanation}`)
                                                                    notify(`💡 Câu ${qIdx + 1}: Hãy xem giải thích chi tiết bên dưới!`)
                                                                }
                                                            }}
                                                            className={`p-2.5 text-xs rounded-xl font-medium text-left border transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                                                        >
                                                            <span>{opt}</span>
                                                            {isQuestionAnswered && isSelected && (
                                                                <Check className="w-3.5 h-3.5 text-white shrink-0" />
                                                            )}
                                                            {isQuestionAnswered && !isSelected && isCorrectOption && (
                                                                <span className="text-[10px] text-emerald-600 font-bold shrink-0">Đúng</span>
                                                            )}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Instant Feedback Banner */}
                            {koreanQuizResult && (
                                <div className="mt-6 p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs animate-in fade-in">
                                    <div className="flex items-center gap-2 font-bold text-blue-900 mb-1">
                                        <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
                                        <span>Phân Tích Chi Tiết Từ Giảng Viên SNU:</span>
                                    </div>
                                    <p className="text-slate-700 leading-relaxed">{koreanQuizResult}</p>
                                </div>
                            )}

                            {/* Comprehensive Score Assessment Card upon Quiz Completion */}
                            {isQuizFinished && (
                                <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 text-white border border-blue-800/80 shadow-xl animate-in fade-in">
                                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-900/60 mb-3">
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-blue-300">
                                                KẾT QUẢ ĐÁNH GIÁ NĂNG LỰC
                                            </div>
                                            <div className="font-extrabold text-base sm:text-lg text-white mt-0.5">
                                                {correctAnswersCount === 4
                                                    ? '🏆 XUẤT SẮC - ĐẠT CHUẨN TOPIK II (CẤP 3–4)'
                                                    : correctAnswersCount >= 2
                                                        ? '⭐ TIỀM NĂNG - ĐẠT CHUẨN TOPIK I (CẤP 2)'
                                                        : '📘 KHỞI ĐẦU - PHÙ HỢP LỚP SƠ CẤP 1A (SNU)'}
                                            </div>
                                        </div>
                                        <div className="text-right bg-blue-900/50 px-3 py-1.5 rounded-xl border border-blue-700/50">
                                            <div className="text-xl font-black text-amber-400">{correctAnswersCount}/4</div>
                                            <div className="text-[10px] text-slate-300">Điểm: {Math.round((correctAnswersCount / 4) * 100)}%</div>
                                        </div>
                                    </div>

                                    <p className="text-xs text-slate-300 leading-relaxed">
                                        {correctAnswersCount === 4
                                            ? 'Chúc mừng bạn! Phản xạ bảng chữ cái, ngữ pháp và hiểu biết TOPIK của bạn rất vững. Bạn đủ điều kiện nhận học bổng VIP 30% và rút ngắn lộ trình ôn thi chỉ còn 2 tháng!'
                                            : correctAnswersCount >= 2
                                                ? 'Khá tốt! Bạn đã nắm chắc nền tảng cơ bản, cần tăng tốc luyện phản xạ giao tiếp và ngữ pháp nối câu để bứt phá TOPIK 3.'
                                                : 'Đừng lo lắng! Giáo trình SNU được thiết kế từ con số 0 cho người mới bắt đầu. Giảng viên bản xứ sẽ kèm cặp bạn phát âm chuẩn ngay từ ngày đầu.'}
                                    </p>

                                    <div className="mt-4 pt-3 border-t border-blue-900/60 flex flex-wrap items-center justify-between gap-3">
                                        <div className="text-[11px] text-slate-300">
                                            Mã học bổng kích hoạt: <strong className="text-amber-300 font-mono font-bold bg-white/10 px-2 py-0.5 rounded border border-white/20">
                                                {correctAnswersCount === 4 ? 'KOREA-VIP30' : correctAnswersCount >= 2 ? 'KOREA-TOP20' : 'KOREA-STARTER'}
                                            </strong> {correctAnswersCount === 4 ? '(-30% học phí)' : correctAnswersCount >= 2 ? '(-500.000 đ)' : '(Tặng giáo trình SNU)'}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => {
                                                    setKoreanQuizAnswers({})
                                                    setSelectedKoreanQuiz(null)
                                                    setKoreanQuizResult(null)
                                                    notify('Đã đặt lại bài trắc nghiệm. Bạn có thể làm lại ngay!')
                                                }}
                                                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white font-semibold text-xs rounded-lg cursor-pointer transition-colors border border-white/10"
                                            >
                                                Làm lại
                                            </button>
                                            <button
                                                onClick={() => {
                                                    notify('🎁 Đã áp dụng mã học bổng và kết nối tư vấn viên!')
                                                    if (onOpenContactModal) onOpenContactModal()
                                                }}
                                                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg cursor-pointer transition-all shadow-md shadow-blue-600/30 active:scale-95"
                                            >
                                                Nhận Lộ Trình & Ưu Đãi Ngay
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Section Lịch Khai Giảng & Chi Nhánh */}
                <section id="kr-schedule" className="py-14 px-4 sm:px-8 bg-white border-b border-slate-200">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest block mb-1">
                                LỊCH HỌC LINH HOẠT
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Lịch Khai Giảng Các Lớp Gần Nhất
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 mt-2">
                                Các lớp học trực tiếp và trực tuyến tương tác 2 chiều qua nền tảng phòng học thông minh.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                            <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                    <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase text-[10px] tracking-wider">
                                        <th className="p-3.5">Khóa Học</th>
                                        <th className="p-3.5">Thời Gian</th>
                                        <th className="p-3.5">Hình Thức</th>
                                        <th className="p-3.5">Tình Trạng</th>
                                        <th className="p-3.5 text-right">Đăng Ký</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                                    <tr className="hover:bg-slate-50">
                                        <td className="p-3.5 font-bold text-slate-900">Tiếng Hàn Sơ Cấp 1 (SNU 1A)</td>
                                        <td className="p-3.5">Tối 2 - 4 - 6 (19:00 - 21:00)</td>
                                        <td className="p-3.5">Trực tiếp / Online</td>
                                        <td className="p-3.5 text-emerald-600 font-semibold">Còn 3 chỗ</td>
                                        <td className="p-3.5 text-right">
                                            <button onClick={onOpenContactModal} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer">
                                                Giữ chỗ
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="p-3.5 font-bold text-slate-900">Luyện Thi TOPIK II Cấp Tốc (T9)</td>
                                        <td className="p-3.5">Tối 3 - 5 - 7 (19:30 - 21:30)</td>
                                        <td className="p-3.5">Hybrid tương tác</td>
                                        <td className="p-3.5 text-amber-600 font-semibold">Còn 2 chỗ</td>
                                        <td className="p-3.5 text-right">
                                            <button onClick={onOpenContactModal} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer">
                                                Giữ chỗ
                                            </button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="p-3.5 font-bold text-slate-900">Tiếng Hàn Du Học Phỏng Vấn Visa</td>
                                        <td className="p-3.5">Sáng 2 - 4 - 6 (09:00 - 11:30)</td>
                                        <td className="p-3.5">Trực tiếp tại cơ sở</td>
                                        <td className="p-3.5 text-emerald-600 font-semibold">Còn 4 chỗ</td>
                                        <td className="p-3.5 text-right">
                                            <button onClick={onOpenContactModal} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] rounded-lg cursor-pointer">
                                                Giữ chỗ
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Section Du Học Hàn Quốc 1-1 */}
                <section id="kr-duhoc" className="py-12 px-4 sm:px-8 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white border-b border-blue-950">
                    <div className={`max-w-5xl mx-auto flex ${isMobileView ? 'flex-col items-start' : 'flex-col md:flex-row items-center'} justify-between gap-6`}>
                        <div>
                            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 text-xs font-bold border border-blue-400/30">
                                HỌC BỔNG DU HỌC HÀN QUỐC 2026
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black mt-2">
                                Bạn Muốn Du Học Tại Đại Học Quốc Gia Seoul, Yonsei hay Korea University?
                            </h3>
                            <p className="text-xs text-slate-300 mt-1 max-w-xl">
                                Nhận tư vấn chọn trường, thẩm định hồ sơ visa và định hướng học bổng 1–1 từ chuyên gia cựu du học sinh SKY.
                            </p>
                        </div>
                        <button
                            onClick={() => {
                                notify('✈️ Đã đăng ký tư vấn du học Hàn Quốc 1-1 thành công!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-6 py-3.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-xs uppercase rounded-full shadow-lg shadow-sky-400/20 shrink-0 transition-transform active:scale-95 cursor-pointer"
                        >
                            TƯ VẤN DU HỌC MIỄN PHÍ
                        </button>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#080E1A] text-slate-400 text-xs py-10 px-4 sm:px-8 border-t border-blue-950 mt-auto">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
                        <div>
                            <div className="font-black text-base text-white mb-2">KR SEOUL K-ACADEMY</div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                Trung tâm đào tạo tiếng Hàn chuẩn giáo trình Đại học Quốc gia Seoul (SNU) và luyện thi TOPIK hàng đầu Việt Nam.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Hệ Thống Cơ Sở</div>
                            <div className="text-[11px] space-y-1.5 text-slate-400">
                                <div>• Hà Nội: Sky City Tower, 88 Láng Hạ, Đống Đa</div>
                                <div>• TP.HCM: 180 Nguyễn Thị Minh Khai, Quận 3</div>
                                <div>• Seoul: 12 Teheran-ro, Gangnam-gu, Seoul, Korea</div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Liên Hệ & Đặt Cọc Mẫu</div>
                            <div className="text-[11px] text-slate-400 mb-3">
                                Hotline 24/7: <strong className="text-white">0968 222 999</strong>
                            </div>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-slate-800/80 text-center text-[11px] text-slate-500">
                        © 2026 Seoul K-Language Academy • Chuẩn Giáo Trình Seoul National University. Bản quyền thiết kế bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 9. MẪU THỜI TRANG NỮ CAO CẤP: MAISON DE ROSE
    // =========================================================================
    if (slug.includes('thoi-trang') || slug.includes('fashion')) {
        const fashionProducts = [
            {
                id: 'f-1',
                name: 'Đầm Maxi Hoa Nhí Xuân Hè 2026',
                category: 'dress',
                originalPrice: '1.250.000 đ',
                price: '937.000 đ',
                discount: '-25%',
                tag: 'BEST-SELLER',
                desc: 'Chất liệu lụa Chiffon 2 lớp mềm rủ, phom may chiết eo tôn dáng tự nhiên, họa tiết hoa nhí phong cách Pháp.',
                image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'f-2',
                name: 'Áo Khoác Blazer Dạ Tweed Pháp',
                category: 'office',
                originalPrice: '1.890.000 đ',
                price: '1.550.000 đ',
                discount: '-18%',
                tag: 'BST XUÂN HÈ',
                desc: 'Dạ tweed dệt kim tuyến tinh tế, cúc kim loại mạ vàng sang trọng, phom đứng chuẩn quý cô văn phòng thành đạt.',
                image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'f-3',
                name: 'Áo Sơ Mi Lụa Satin Cổ V Phối Nơ',
                category: 'office',
                originalPrice: '850.000 đ',
                price: '680.000 đ',
                discount: '-20%',
                tag: 'NEW ARRIVAL',
                desc: '100% lụa Mulberry tự nhiên bóng nhẹ, cổ V thanh thoát đính nơ điệu đà, dễ phối cùng chân váy hoặc quần âu.',
                image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'f-4',
                name: 'Chân Váy Xếp Ly Dáng Dài Midi',
                category: 'dress',
                originalPrice: '790.000 đ',
                price: '553.000 đ',
                discount: '-30%',
                tag: 'FLASH SALE',
                desc: 'Dập ly nhiệt 3D công nghệ Nhật Bản không xẹp sau nhiều lần giặt, cạp cao ôm eo thon gọn, tôn chiều cao vượt trội.',
                image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop'
            }
        ]

        const filteredFashionProducts = fashionProducts.filter(p => {
            if (fashionTab === 'dress') return p.category === 'dress'
            if (fashionTab === 'office') return p.category === 'office'
            return true
        })

        // Smart Size Advisor calculation
        const getRecommendedSize = (h: number, w: number) => {
            if (w <= 47 && h <= 158) {
                return {
                    size: 'S',
                    note: 'Vòng eo 60–64cm. Tôn dáng thanh thoát, chuẩn phom ôm nhẹ quý phái.',
                    tag: 'Phù hợp người mảnh mai'
                }
            } else if (w <= 54 && h <= 165) {
                return {
                    size: 'M',
                    note: 'Vòng eo 65–70cm. Vừa vặn thoải mái, tôn chuẩn tỉ lệ vàng vòng 2 và vòng 3.',
                    tag: 'Phom chuẩn Á Đông'
                }
            } else if (w <= 62 && h <= 170) {
                return {
                    size: 'L',
                    note: 'Vòng eo 71–76cm. Phom che khuyết điểm bụng dưới, thoải mái cử động cả ngày.',
                    tag: 'Thoải mái & Thanh lịch'
                }
            } else {
                return {
                    size: 'XL',
                    note: 'Vòng eo 77–84cm. Phom suông đứng tạo cảm giác cao ráo, sang trọng và quý phái.',
                    tag: 'Phom dáng che khuyết điểm'
                }
            }
        }

        const sizeAdvice = getRecommendedSize(fashionHeight, fashionWeight)

        return (
            <div className="w-full min-h-full bg-[#FAF7F2] text-[#2C2220] flex flex-col relative font-sans selection:bg-[#B85943]/20">
                {/* Toast Notification */}
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-[#221C1F] text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-[#B85943]/40 animate-in fade-in slide-in-from-top-2 duration-200">
                        <CheckCircle className="w-4 h-4 text-[#B85943]" />
                        <span className="font-medium">{showNotification}</span>
                    </div>
                )}

                {/* Announcement Topbar */}
                <div className="bg-[#221C1F] text-[#FAF7F2] text-[11px] py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-[#352D32]">
                    <Sparkles className="w-3.5 h-3.5 text-[#EADFD5] shrink-0" />
                    <span>🌸 BST XUÂN HÈ 2026: GIẢM 20% TẤT CẢ ĐẦM THIẾT KẾ MỚI • FREESHIP ĐƠN TỪ 500K • HOTLINE: 1900 6868</span>
                </div>

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EADFD5] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-xs">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-[#2C2220] hover:bg-[#EADFD5]/50 rounded-lg cursor-pointer transition-colors"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('fashion-hero')} className="cursor-pointer text-left">
                            <div className="font-serif tracking-[0.2em] uppercase font-black text-base sm:text-lg text-[#2C2220]">
                                MAISON DE ROSE
                            </div>
                            <div className="text-[9px] uppercase tracking-widest text-[#B85943] font-semibold -mt-1">
                                Haute Couture & Prêt-à-Porter
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#685854]">
                            <button onClick={() => scrollToSection('fashion-hero')} className="text-[#B85943] hover:text-[#9E4532] cursor-pointer">Trang Chủ</button>
                            <button onClick={() => scrollToSection('fashion-categories')} className="hover:text-[#2C2220] cursor-pointer">Danh Mục</button>
                            <button onClick={() => scrollToSection('fashion-bestsellers')} className="hover:text-[#2C2220] cursor-pointer">Bán Chạy</button>
                            <button onClick={() => scrollToSection('fashion-size-advisor')} className="hover:text-[#2C2220] cursor-pointer">Tư Vấn Size</button>
                            <button onClick={() => scrollToSection('fashion-boutiques')} className="hover:text-[#2C2220] cursor-pointer">Boutique</button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => notify(`Giỏ hàng hiện có ${cartCount} sản phẩm!`)}
                            className="relative p-2 text-[#2C2220] hover:bg-[#EADFD5]/50 rounded-xl cursor-pointer transition-colors"
                            title="Giỏ hàng"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute top-0.5 right-0.5 bg-[#B85943] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => {
                                notify('✨ Đã mở lịch hẹn may đo thiết kế riêng!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-3.5 sm:px-4 py-2 bg-[#B85943] hover:bg-[#9E4532] text-white font-bold text-xs uppercase rounded-xl cursor-pointer transition-all shadow-md shadow-[#B85943]/20 active:scale-95"
                        >
                            ĐẶT MẪU NÀY
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'MAISON DE ROSE',
                    [
                        { label: 'Trang Chủ', sectionId: 'fashion-hero', icon: '🌸' },
                        { label: 'Danh Mục Sản Phẩm', sectionId: 'fashion-categories', icon: '👗' },
                        { label: 'Sản Phẩm Bán Chạy', sectionId: 'fashion-bestsellers', icon: '✨', badge: 'HOT' },
                        { label: 'Tư Vấn Chọn Size Thông Minh', sectionId: 'fashion-size-advisor', icon: '📏' },
                        { label: 'Hệ Thống Boutique', sectionId: 'fashion-boutiques', icon: '📍' },
                    ],
                    { bg: '#221C1F', text: '#FAF7F2', accent: '#B85943', border: 'border-[#352D32]', btnBg: '#B85943', btnText: '#FFFFFF' }
                )}

                {/* Hero Section */}
                <section id="fashion-hero" className="py-12 sm:py-16 px-4 sm:px-8 border-b border-[#EADFD5] bg-gradient-to-b from-[#FAF7F2] via-[#F4EFEA] to-[#FAF7F2]">
                    <div className={`max-w-6xl mx-auto flex ${isMobileView ? 'flex-col' : 'flex-col lg:flex-row items-center'} gap-8`}>
                        <div className="flex-1 space-y-4 text-left">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B85943]/10 text-[#B85943] text-xs font-bold border border-[#B85943]/20">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>SPRING / SUMMER COLLECTION 2026</span>
                            </div>

                            <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-serif font-black text-[#2C2220] leading-tight`}>
                                Nàng Thơ Thanh Lịch <br />
                                <span className="italic text-[#B85943] font-normal">Vẻ Đẹp Vượt Thời Gian</span>
                            </h1>

                            <p className="text-xs sm:text-sm text-[#685854] max-w-xl leading-relaxed">
                                Chất liệu tơ tằm thượng hạng kết hợp phom dáng may đo chuẩn tỉ lệ vàng, tôn vinh nét quyến rũ và khí chất sang trọng của quý cô hiện đại trong từng khoảnh khắc.
                            </p>

                            <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'}`}>
                                <div className="p-3 bg-white/80 rounded-2xl border border-[#EADFD5] shadow-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-[#B85943]">50.000+</div>
                                    <div className="text-[10px] text-[#685854] font-medium">Quý cô yêu thích</div>
                                </div>
                                <div className="p-3 bg-white/80 rounded-2xl border border-[#EADFD5] shadow-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-[#2C2220]">100%</div>
                                    <div className="text-[10px] text-[#685854] font-medium">Lụa tự nhiên</div>
                                </div>
                                <div className="p-3 bg-white/80 rounded-2xl border border-[#EADFD5] shadow-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-[#B85943]">7 Ngày</div>
                                    <div className="text-[10px] text-[#685854] font-medium">Đổi size tận nhà</div>
                                </div>
                                <div className="p-3 bg-white/80 rounded-2xl border border-[#EADFD5] shadow-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-[#2C2220]">Trọn Đời</div>
                                    <div className="text-[10px] text-[#685854] font-medium">Bảo hành đường may</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-3">
                                <button
                                    onClick={() => scrollToSection('fashion-bestsellers')}
                                    className="px-6 py-3.5 bg-[#B85943] hover:bg-[#9E4532] text-white font-bold text-xs uppercase rounded-full shadow-lg shadow-[#B85943]/25 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
                                >
                                    <span>KHÁM PHÁ BST MỚI</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('fashion-size-advisor')}
                                    className="px-6 py-3.5 bg-white hover:bg-[#EADFD5]/50 text-[#2C2220] border border-[#EADFD5] font-bold text-xs uppercase rounded-full transition-all cursor-pointer"
                                >
                                    TƯ VẤN CHỌN SIZE
                                </button>
                            </div>
                        </div>

                        {/* Right Featured Product Card */}
                        <div className={`${isMobileView ? 'w-full' : 'lg:w-96'} shrink-0`}>
                            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#EADFD5] shadow-xl text-left relative overflow-hidden">
                                <div className="relative aspect-4/3 rounded-2xl overflow-hidden mb-4 bg-[#F4EFEA]">
                                    <img
                                        src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop"
                                        alt="Đầm Dạ Hội Lụa Satin Pháp"
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute top-2.5 left-2.5 bg-[#B85943] text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                        BST XUÂN HÈ 2026
                                    </span>
                                    <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#B85943] font-bold px-2 py-0.5 rounded-full text-[10px]">
                                        GIẢM 20%
                                    </span>
                                </div>
                                <h3 className="font-serif font-black text-base text-[#2C2220]">
                                    Đầm Dạ Hội Lụa Satin Pháp
                                </h3>
                                <p className="text-xs text-[#685854] mt-1 leading-relaxed">
                                    Thiết kế chiết eo tôn dáng thanh mảnh, đính hoa thủ công tinh xảo từng đường kim mũi chỉ.
                                </p>
                                <div className="mt-3 pt-3 border-t border-[#EADFD5] flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-[#A89894] line-through">2.300.000 đ</div>
                                        <div className="font-serif font-black text-lg text-[#B85943]">1.850.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setCartCount(c => c + 1)
                                            notify('🌸 Đã thêm Đầm Dạ Hội Lụa Satin Pháp vào giỏ hàng!')
                                        }}
                                        className="px-4 py-2 bg-[#2C2220] hover:bg-[#B85943] text-white font-bold text-xs rounded-xl cursor-pointer transition-colors"
                                    >
                                        Mua Ngay
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5 Categories Showcase */}
                <section id="fashion-categories" className="py-12 sm:py-14 px-4 sm:px-8 border-b border-[#EADFD5]">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#B85943] uppercase tracking-widest block mb-1">
                                DANH MỤC THIẾT KẾ
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#2C2220]">
                                Phong Cách Tinh Tế Chuẩn Quý Cô
                            </h2>
                        </div>

                        <div className={`grid ${isMobileView ? 'grid-cols-2 gap-3' : 'grid-cols-5 gap-4'}`}>
                            {[
                                { title: 'Đầm Xòe Thiết Kế', count: '86 Mẫu', icon: '👗', desc: 'Maxi lụa & dạo phố' },
                                { title: 'Áo Khoác Blazer VIP', count: '42 Mẫu', icon: '🧥', desc: 'Dạ tweed & phom đứng' },
                                { title: 'Áo Sơ Mi Lụa', count: '65 Mẫu', icon: '👚', desc: 'Tơ tằm Mulberry mềm mát' },
                                { title: 'Chân Váy Xếp Ly', count: '54 Mẫu', icon: '✨', desc: 'Dáng midi dập ly 3D' },
                                { title: 'Túi Xách & Phụ Kiện', count: '38 Mẫu', icon: '👜', desc: 'Da thủ công & khăn lụa' },
                            ].map((cat, i) => (
                                <div
                                    key={i}
                                    onClick={() => {
                                        scrollToSection('fashion-bestsellers')
                                        notify(`Đang xem danh mục: ${cat.title}`)
                                    }}
                                    className="bg-white p-4 rounded-2xl border border-[#EADFD5] hover:border-[#B85943] hover:shadow-md transition-all cursor-pointer text-center group"
                                >
                                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
                                    <h3 className="font-serif font-bold text-xs sm:text-sm text-[#2C2220] group-hover:text-[#B85943] transition-colors">
                                        {cat.title}
                                    </h3>
                                    <div className="text-[10px] text-[#B85943] font-semibold mt-0.5">{cat.count}</div>
                                    <div className="text-[10px] text-[#8C7A76] mt-1">{cat.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Best Sellers Filterable Catalog */}
                <section id="fashion-bestsellers" className="py-14 px-4 sm:px-8 border-b border-[#EADFD5] bg-white">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                            <div>
                                <span className="text-xs font-bold text-[#B85943] uppercase tracking-widest block mb-1">
                                    SẢN PHẨM TIÊU BIỂU
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#2C2220]">
                                    Best-Sellers Được Săn Đón Nhất
                                </h2>
                            </div>

                            {/* Filter Tabs */}
                            <div className="flex items-center gap-2 bg-[#FAF7F2] p-1 rounded-xl border border-[#EADFD5] self-start">
                                {[
                                    { id: 'all', label: 'Tất Cả' },
                                    { id: 'dress', label: 'Đầm Dạ Hội' },
                                    { id: 'office', label: 'Công Sở VIP' },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setFashionTab(tab.id as 'all' | 'dress' | 'office')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                            fashionTab === tab.id
                                                ? 'bg-[#B85943] text-white shadow-xs'
                                                : 'text-[#685854] hover:text-[#2C2220]'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 4 Cards Grid */}
                        <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-4 gap-5'}`}>
                            {filteredFashionProducts.map(product => (
                                <div
                                    key={product.id}
                                    className="bg-[#FAF7F2] rounded-2xl border border-[#EADFD5] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all group"
                                >
                                    <div>
                                        <div className="relative aspect-3/4 overflow-hidden bg-[#EADFD5]/30">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                            <span className="absolute top-2.5 left-2.5 bg-[#B85943] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                                                {product.tag}
                                            </span>
                                            <button
                                                onClick={() => toggleLike(product.id)}
                                                className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-xs cursor-pointer transition-colors ${
                                                    likedItems[product.id] ? 'bg-rose-50 text-rose-600' : 'bg-white/80 text-[#685854] hover:text-rose-500'
                                                }`}
                                            >
                                                <Heart className="w-3.5 h-3.5 fill-current" />
                                            </button>
                                        </div>

                                        <div className="p-4 text-left">
                                            <h3 className="font-serif font-bold text-sm text-[#2C2220] group-hover:text-[#B85943] transition-colors line-clamp-1">
                                                {product.name}
                                            </h3>
                                            <p className="text-[11px] text-[#685854] mt-1 line-clamp-2 leading-relaxed">
                                                {product.desc}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 pt-0 text-left">
                                        <div className="pt-3 border-t border-[#EADFD5] flex items-center justify-between gap-2">
                                            <div>
                                                <div className="text-[10px] text-[#A89894] line-through">{product.originalPrice}</div>
                                                <div className="font-serif font-black text-sm text-[#B85943]">{product.price}</div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setCartCount(c => c + 1)
                                                    notify(`Đã thêm "${product.name}" vào giỏ hàng!`)
                                                    if (onOpenContactModal) onOpenContactModal()
                                                }}
                                                className="px-3 py-1.5 bg-[#2C2220] hover:bg-[#B85943] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-xs"
                                            >
                                                Mua Ngay
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Smart Size & Silhouette Advisor */}
                <section id="fashion-size-advisor" className="py-14 px-4 sm:px-8 border-b border-[#EADFD5] bg-gradient-to-b from-[#FAF7F2] to-[#F4EFEA]">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#B85943] uppercase tracking-widest block mb-1">
                                CÔNG NGHỆ MAY ĐO CHÍNH XÁC
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#2C2220]">
                                Smart Size & Silhouette Advisor
                            </h2>
                            <p className="text-xs sm:text-sm text-[#685854] mt-1 max-w-xl mx-auto">
                                Tự động tính toán phom dáng và kích thước may đo chuẩn xác dựa trên chiều cao & cân nặng của bạn.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EADFD5] shadow-xl text-left">
                            <div className={`grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-2 gap-8'} items-center`}>
                                {/* Controls */}
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-xs font-bold text-[#2C2220] mb-2">
                                            <span>Chiều cao của bạn:</span>
                                            <span className="text-[#B85943] font-mono text-sm">{fashionHeight} cm</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="150"
                                            max="175"
                                            value={fashionHeight}
                                            onChange={e => setFashionHeight(Number(e.target.value))}
                                            className="w-full accent-[#B85943] cursor-pointer"
                                        />
                                        <div className="flex justify-between text-[10px] text-[#A89894] mt-1">
                                            <span>150 cm</span>
                                            <span>162 cm</span>
                                            <span>175 cm</span>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-xs font-bold text-[#2C2220] mb-2">
                                            <span>Cân nặng hiện tại:</span>
                                            <span className="text-[#B85943] font-mono text-sm">{fashionWeight} kg</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="42"
                                            max="68"
                                            value={fashionWeight}
                                            onChange={e => setFashionWeight(Number(e.target.value))}
                                            className="w-full accent-[#B85943] cursor-pointer"
                                        />
                                        <div className="flex justify-between text-[10px] text-[#A89894] mt-1">
                                            <span>42 kg</span>
                                            <span>50 kg</span>
                                            <span>68 kg</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Dynamic Advice Result Card */}
                                <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#B85943]/30 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className="text-[11px] uppercase tracking-wider font-bold text-[#685854]">
                                                KẾT QUẢ KHUYẾN NGHỊ
                                            </span>
                                            <span className="px-2.5 py-0.5 bg-[#B85943]/15 text-[#B85943] text-[10px] font-bold rounded-full">
                                                {sizeAdvice.tag}
                                            </span>
                                        </div>

                                        <div className="flex items-baseline gap-2 my-2">
                                            <span className="text-3xl font-serif font-black text-[#B85943]">
                                                SIZE {sizeAdvice.size}
                                            </span>
                                            <span className="text-xs text-[#685854]">({fashionHeight}cm / {fashionWeight}kg)</span>
                                        </div>

                                        <p className="text-xs text-[#685854] leading-relaxed mt-2">
                                            {sizeAdvice.note}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[#EADFD5] flex flex-wrap gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedFashionSize(sizeAdvice.size)
                                                notify(`✨ Đã chọn Size ${sizeAdvice.size}! Tư vấn viên sẽ liên hệ xác nhận số đo.`)
                                                if (onOpenContactModal) onOpenContactModal()
                                            }}
                                            className="w-full py-3 bg-[#B85943] hover:bg-[#9E4532] text-white font-bold text-xs uppercase rounded-xl cursor-pointer transition-all shadow-md shadow-[#B85943]/20 active:scale-95"
                                        >
                                            CHỌN SIZE NÀY ĐỂ MUA SẮM
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Guarantees */}
                <section className="py-10 px-4 sm:px-8 border-b border-[#EADFD5] bg-white">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-2 gap-4' : 'grid-cols-4 gap-6'} text-left`}>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-[#FAF7F2] text-[#B85943] shrink-0 border border-[#EADFD5]">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-[#2C2220]">100% Lụa Tự Nhiên</h4>
                                <p className="text-[11px] text-[#685854] mt-0.5">Chứng nhận an toàn dệt may chuẩn quốc tế</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-[#FAF7F2] text-[#B85943] shrink-0 border border-[#EADFD5]">
                                <RotateCcw className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-[#2C2220]">Đổi Size 7 Ngày</h4>
                                <p className="text-[11px] text-[#685854] mt-0.5">Hỗ trợ đổi tận nhà nhanh chóng không mất phí</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-[#FAF7F2] text-[#B85943] shrink-0 border border-[#EADFD5]">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-[#2C2220]">Bảo Hành Trọn Đời</h4>
                                <p className="text-[11px] text-[#685854] mt-0.5">Sửa gấu, bóp eo trọn đời miễn phí tại boutique</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-[#FAF7F2] text-[#B85943] shrink-0 border border-[#EADFD5]">
                                <Truck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-[#2C2220]">Đồng Kiểm Tận Nơi</h4>
                                <p className="text-[11px] text-[#685854] mt-0.5">Được thử đồ và kiểm tra trước khi thanh toán</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer & Boutiques */}
                <footer id="fashion-boutiques" className="bg-[#221C1F] text-[#FAF7F2] py-12 px-4 sm:px-8 border-t border-[#352D32] mt-auto">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
                        <div>
                            <div className="font-serif tracking-[0.2em] font-black text-lg text-[#FAF7F2] mb-2">MAISON DE ROSE</div>
                            <p className="text-xs text-[#A89894] leading-relaxed">
                                Thương hiệu thời trang thiết kế cao cấp dành riêng cho quý cô hiện đại. Tinh tế, thanh lịch và trường tồn cùng thời gian.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Hệ Thống Boutique</div>
                            <div className="text-xs space-y-1.5 text-[#A89894]">
                                <div>• TP.HCM: 45 Lý Tự Trọng, Bến Nghé, Quận 1</div>
                                <div>• Hà Nội: 18 Phố Huế, Hàng Bài, Hoàn Kiếm</div>
                                <div>• Hotline: <strong className="text-white">1900 6868</strong> (08:00 - 22:00)</div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Đặt Mua Mẫu Này</div>
                            <p className="text-xs text-[#A89894] mb-3">
                                Sở hữu ngay giao diện thời trang chuẩn E-Commerce với giá ưu đãi khởi điểm.
                            </p>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2.5 bg-[#B85943] hover:bg-[#9E4532] text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-white/10 text-center text-xs text-[#8C7A76]">
                        © 2026 MAISON DE ROSE Haute Couture. Thiết kế bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 10. MẪU TRANG SỨC KIM CƯƠNG CAO CẤP: AURUM HAUTE JOAILLERIE
    // =========================================================================
    if (slug.includes('trang-suc') || slug.includes('jewelry')) {
        const jewelryProducts = [
            {
                id: 'j-1',
                name: 'Nhẫn Kim Cương Royal Solitaire',
                category: 'rings',
                originalPrice: '42.500.000 đ',
                price: '36.800.000 đ',
                specs: 'GIA 1.0CT • Nước D • Độ sạch VVS1 • Vàng Trắng 18K',
                tag: 'GIA CERTIFIED',
                image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'j-2',
                name: 'Dây Chuyền Eternal Halo Drop',
                category: 'necklaces',
                originalPrice: '29.000.000 đ',
                price: '24.650.000 đ',
                specs: 'Kim cương tự nhiên 0.7CT • Nước E • Vàng Hồng 18K Ý',
                tag: '-15% HOT',
                image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'j-3',
                name: 'Lắc Tay Tennis Diamond Pure',
                category: 'bracelets',
                originalPrice: '85.000.000 đ',
                price: '78.500.000 đ',
                specs: 'Bạch Kim Platinum 950 • 45 viên kim cương tinh khiết',
                tag: 'EXCLUSIVE',
                image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'j-4',
                name: 'Bông Tai Hoàng Gia Princess Drop',
                category: 'bracelets',
                originalPrice: '38.000.000 đ',
                price: '32.900.000 đ',
                specs: 'Vàng 18K • Giác cắt Hearts & Arrows • Sapphire tự nhiên',
                tag: 'LIMITED',
                image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop'
            }
        ]

        const filteredJewelry = jewelryProducts.filter(p => {
            if (jewelryTab === 'rings') return p.category === 'rings'
            if (jewelryTab === 'necklaces') return p.category === 'necklaces'
            if (jewelryTab === 'bracelets') return p.category === 'bracelets'
            return true
        })

        // GIA Valuation Dynamic Calculation
        const getGiaEstimate = () => {
            const caratBase: Record<string, number> = {
                '0.5': 35000000,
                '1.0': 95000000,
                '1.5': 195000000,
                '2.0': 380000000
            }
            const colorMult: Record<string, number> = {
                'D': 1.15,
                'E': 1.08,
                'F': 1.00
            }
            const clarityMult: Record<string, number> = {
                'VVS1': 1.20,
                'VS1': 1.10,
                'SI1': 1.00
            }

            const base = caratBase[jewelryCarat] || 95000000
            const cM = colorMult[jewelryColor] || 1.15
            const clM = clarityMult[jewelryClarity] || 1.20
            return Math.round((base * cM * clM) / 100000) * 100000
        }

        const giaPrice = getGiaEstimate()
        const giaCode = `GIA #2489${jewelryCarat.replace('.', '')}${jewelryClarity.length}${jewelryColor.charCodeAt(0)}`

        return (
            <div className="w-full min-h-full bg-[#07080A] text-white flex flex-col relative font-sans selection:bg-[#D4AF37]/30">
                {/* Toast Notification */}
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-[#131720] text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-[#D4AF37]/50 animate-in fade-in slide-in-from-top-2 duration-200">
                        <Gem className="w-4 h-4 text-[#D4AF37]" />
                        <span className="font-medium">{showNotification}</span>
                    </div>
                )}

                {/* Topbar VIP Hotline */}
                <div className="bg-[#0C0E13] text-[#D4AF37] text-[11px] py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-[#2E2516]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E5C06E] shrink-0" />
                    <span>✨ TẶNG BỘ GIÁM ĐỊNH GIA QUỐC TẾ & HỘP ĐỰNG NHUNG CAO CẤP • BẢO HIỂM VẬN CHUYỂN 100% • HOTLINE VIP: 1900 8899</span>
                </div>

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 bg-[#07080A]/95 backdrop-blur-md border-b border-[#2E2516] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-lg">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-[#E5C06E] hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('jewelry-hero')} className="cursor-pointer flex items-center gap-2.5 text-left">
                            <div className="w-8 h-8 rounded-full border border-[#D4AF37] flex items-center justify-center font-serif font-black text-[#D4AF37] text-sm shadow-xs shadow-[#D4AF37]/30">
                                A
                            </div>
                            <div>
                                <div className="font-serif tracking-[0.25em] uppercase font-black text-sm sm:text-base text-[#D4AF37]">
                                    AURUM
                                </div>
                                <div className="text-[8px] uppercase tracking-[0.3em] text-[#94A3B8] -mt-1 font-sans">
                                    Haute Joaillerie
                                </div>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-slate-300">
                            <button onClick={() => scrollToSection('jewelry-hero')} className="text-[#D4AF37] hover:text-[#E5C06E] cursor-pointer">Trang Chủ</button>
                            <button onClick={() => scrollToSection('jewelry-categories')} className="hover:text-white cursor-pointer">Danh Mục</button>
                            <button onClick={() => scrollToSection('jewelry-flagship')} className="hover:text-white cursor-pointer">Tuyệt Tác</button>
                            <button onClick={() => scrollToSection('jewelry-gia-lab')} className="hover:text-white cursor-pointer">Định Giá GIA</button>
                            <button onClick={() => scrollToSection('jewelry-bridal')} className="hover:text-white cursor-pointer">BST Cưới</button>
                            <button onClick={() => scrollToSection('jewelry-boutiques')} className="hover:text-white cursor-pointer">Showroom</button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => {
                                notify('👑 Đã kết nối chuyên viên giám định kim hoàn VIP!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5C06E] hover:to-[#D4AF37] text-[#07080A] font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-md shadow-[#D4AF37]/20 active:scale-95 flex items-center gap-1.5"
                        >
                            <Crown className="w-3.5 h-3.5" />
                            <span>ĐẶT LỊCH VIP</span>
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'AURUM JEWELRY',
                    [
                        { label: 'Trang Chủ', sectionId: 'jewelry-hero', icon: '👑' },
                        { label: 'Danh Mục Trang Sức', sectionId: 'jewelry-categories', icon: '💍' },
                        { label: 'Tuyệt Tác Kim Cương', sectionId: 'jewelry-flagship', icon: '✨', badge: 'VIP' },
                        { label: 'Định Giá GIA 4Cs', sectionId: 'jewelry-gia-lab', icon: '💎' },
                        { label: 'Bộ Sưu Tập Cưới 2026', sectionId: 'jewelry-bridal', icon: '🌹' },
                        { label: 'Flagship Showroom', sectionId: 'jewelry-boutiques', icon: '🏛️' },
                    ],
                    { bg: '#0A0C10', text: '#FFFFFF', accent: '#D4AF37', border: 'border-[#2E2516]', btnBg: '#D4AF37', btnText: '#07080A' }
                )}

                {/* Hero Section */}
                <section id="jewelry-hero" className="py-14 sm:py-20 px-4 sm:px-8 border-b border-[#2E2516] bg-gradient-to-b from-[#07080A] via-[#0D1017] to-[#07080A] relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.08),transparent_50%)] pointer-events-none" />

                    <div className={`max-w-6xl mx-auto flex ${isMobileView ? 'flex-col' : 'flex-col lg:flex-row items-center'} gap-10 relative z-10`}>
                        <div className="flex-1 space-y-4 text-left">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#E5C06E] text-xs font-bold border border-[#D4AF37]/30">
                                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                                <span>BỘ SƯU TẬP HOÀNG GIA ROYAL COLLECTION 2026</span>
                            </div>

                            <h1 className={`${isMobileView ? 'text-3xl sm:text-4xl' : 'text-5xl sm:text-6xl'} font-serif font-black text-white leading-tight`}>
                                Vẻ Đẹp Vĩnh Cửu <br />
                                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3D78A] to-[#C5A059]">
                                    Đẳng Cấp Thượng Lưu
                                </span>
                            </h1>

                            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                                Tuyệt tác trang sức kim cương tự nhiên chuẩn GIA quốc tế, chế tác thủ công tinh xảo bởi các nghệ nhân kim hoàn hàng đầu với hơn 25 năm kinh nghiệm.
                            </p>

                            <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'}`}>
                                <div className="p-3 bg-white/5 rounded-2xl border border-[#2E2516] backdrop-blur-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-[#D4AF37]">100%</div>
                                    <div className="text-[10px] text-slate-400 font-medium">Kim Cương GIA</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-[#2E2516] backdrop-blur-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-white">25+ Năm</div>
                                    <div className="text-[10px] text-slate-400 font-medium">Chế tác thủ công</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-[#2E2516] backdrop-blur-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-[#D4AF37]">10.000+</div>
                                    <div className="text-[10px] text-slate-400 font-medium">Khách hàng VIP</div>
                                </div>
                                <div className="p-3 bg-white/5 rounded-2xl border border-[#2E2516] backdrop-blur-xs">
                                    <div className="text-lg sm:text-xl font-serif font-black text-white">Trọn Đời</div>
                                    <div className="text-[10px] text-slate-400 font-medium">Siêu âm làm mới</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-3">
                                <button
                                    onClick={() => scrollToSection('jewelry-flagship')}
                                    className="px-6 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5C06E] hover:to-[#D4AF37] text-[#07080A] font-black text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#D4AF37]/20 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
                                >
                                    <span>KHÁM PHÁ BỘ SƯU TẬP</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('jewelry-gia-lab')}
                                    className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-[#D4AF37] border border-[#D4AF37]/40 font-bold text-xs uppercase tracking-wider rounded-full transition-all cursor-pointer flex items-center gap-2"
                                >
                                    <Gem className="w-3.5 h-3.5" />
                                    <span>TƯ VẤN GIÁM ĐỊNH VIP</span>
                                </button>
                            </div>
                        </div>

                        {/* Right Featured Masterpiece Card */}
                        <div className={`${isMobileView ? 'w-full' : 'lg:w-96'} shrink-0`}>
                            <div className="bg-[#0D1017] rounded-3xl p-5 border border-[#47381F] shadow-2xl text-left relative overflow-hidden group">
                                <div className="relative aspect-4/3 rounded-2xl overflow-hidden mb-4 bg-black/40 border border-[#2E2516]">
                                    <img
                                        src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
                                        alt="Nhẫn Kim Cương Hoàng Gia The Grand Solitaire"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <span className="absolute top-2.5 left-2.5 bg-[#D4AF37] text-[#07080A] px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                                        MASTERPIECE 2026
                                    </span>
                                </div>
                                <h3 className="font-serif font-black text-base text-white">
                                    The Grand Solitaire 2.05 CT
                                </h3>
                                <p className="text-xs text-[#E5C06E] mt-0.5 font-medium">
                                    Viên chủ GIA 2.05 Carat • Nước D • VVS1 • Vàng Trắng 18K
                                </p>
                                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                                    Giác cắt Hearts & Arrows phản chiếu 100% ánh lửa rực rỡ, độc bản số seri khắc laser vi mô.
                                </p>
                                <div className="mt-4 pt-3 border-t border-[#2E2516] flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-500 line-through">168.000.000 đ</div>
                                        <div className="font-serif font-black text-lg text-[#D4AF37]">145.000.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            notify('👑 Đã đặt lịch thử The Grand Solitaire tại VIP Lounge!')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-3.5 py-2 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5C06E] hover:to-[#D4AF37] text-[#07080A] font-bold text-xs rounded-xl cursor-pointer transition-all shadow-xs"
                                    >
                                        Đặt Lịch Thử
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6 Categories Showcases */}
                <section id="jewelry-categories" className="py-14 px-4 sm:px-8 border-b border-[#2E2516] bg-[#0A0C10]">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                                KIỆT TÁC CHẾ TÁC
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
                                Bộ Sưu Tập Trang Sức Thượng Lưu
                            </h2>
                        </div>

                        <div className={`grid ${isMobileView ? 'grid-cols-2 gap-3' : 'grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4'}`}>
                            {[
                                { title: 'Nhẫn Kim Cương', count: '128 Mẫu', icon: '💍', desc: 'Viên chủ GIA 1.0–5.0 CT' },
                                { title: 'Dây Chuyền & Mặt', count: '95 Mẫu', icon: '✨', desc: 'Vàng Ý 750 nạm đá' },
                                { title: 'Bông Tai Đính Đá', count: '84 Mẫu', icon: '💎', desc: 'Giọt lệ hoàng gia' },
                                { title: 'Vòng Tay & Lắc', count: '62 Mẫu', icon: '👑', desc: 'Tennis bracelet bạch kim' },
                                { title: 'Nhẫn Cưới Couple', count: '110 Mẫu', icon: '🌹', desc: 'Khắc laser lời thề' },
                                { title: 'Đá Quý Phong Thủy', count: '54 Mẫu', icon: '🔮', desc: 'Ruby huyết & Sapphire' },
                            ].map((cat, i) => (
                                <div
                                    key={i}
                                    onClick={() => {
                                        scrollToSection('jewelry-flagship')
                                        notify(`Đang xem danh mục: ${cat.title}`)
                                    }}
                                    className="bg-[#0E1219] p-4 rounded-2xl border border-[#2E2516] hover:border-[#D4AF37] hover:shadow-lg hover:shadow-[#D4AF37]/10 transition-all cursor-pointer text-center group"
                                >
                                    <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
                                    <h3 className="font-serif font-bold text-xs sm:text-sm text-white group-hover:text-[#D4AF37] transition-colors">
                                        {cat.title}
                                    </h3>
                                    <div className="text-[10px] text-[#D4AF37] font-semibold mt-0.5">{cat.count}</div>
                                    <div className="text-[10px] text-slate-400 mt-1">{cat.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4 Flagship Items Showcase */}
                <section id="jewelry-flagship" className="py-14 px-4 sm:px-8 border-b border-[#2E2516] bg-[#07080A]">
                    <div className="max-w-6xl mx-auto">
                        <div className={`flex ${isMobileView ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-end'} justify-between gap-4 mb-8`}>
                            <div>
                                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                                    TUYỆT TÁC FLAGSHIP
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
                                    Trang Sức Kim Cương Tiêu Biểu
                                </h2>
                            </div>

                            {/* Filter Tabs */}
                            <div className="flex flex-wrap max-w-full items-center gap-1.5 bg-[#0E1219] p-1 rounded-xl border border-[#2E2516] self-start">
                                {[
                                    { id: 'all', label: 'Tất Cả' },
                                    { id: 'rings', label: 'Nhẫn Nữ' },
                                    { id: 'necklaces', label: 'Dây Chuyền' },
                                    { id: 'bracelets', label: 'Lắc Tay & Bông Tai' },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setJewelryTab(tab.id as 'all' | 'rings' | 'necklaces' | 'bracelets')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                            jewelryTab === tab.id
                                                ? 'bg-[#D4AF37] text-[#07080A] font-black shadow-xs'
                                                : 'text-slate-400 hover:text-white'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 4 Cards Grid */}
                        <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-4 gap-5'}`}>
                            {filteredJewelry.map(item => (
                                <div
                                    key={item.id}
                                    className="bg-[#0D1017] rounded-2xl border border-[#2E2516] overflow-hidden flex flex-col justify-between hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/10 transition-all group"
                                >
                                    <div>
                                        <div className="relative aspect-square overflow-hidden bg-black/50">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <span className="absolute top-2.5 left-2.5 bg-[#D4AF37] text-[#07080A] text-[10px] font-black px-2 py-0.5 rounded-md">
                                                {item.tag}
                                            </span>
                                            <button
                                                onClick={() => toggleLike(item.id)}
                                                className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-xs cursor-pointer transition-colors ${
                                                    likedItems[item.id] ? 'bg-rose-500 text-white' : 'bg-black/60 text-slate-300 hover:text-white'
                                                }`}
                                            >
                                                <Heart className="w-3.5 h-3.5 fill-current" />
                                            </button>
                                        </div>

                                        <div className="p-4 text-left">
                                            <h3 className="font-serif font-bold text-sm text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                                                {item.name}
                                            </h3>
                                            <p className="text-[11px] text-[#E5C06E] mt-1 line-clamp-1 font-medium">
                                                {item.specs}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 pt-0 text-left">
                                        <div className="pt-3 border-t border-[#2E2516] flex items-center justify-between gap-2">
                                            <div>
                                                <div className="text-[10px] text-slate-500 line-through">{item.originalPrice}</div>
                                                <div className="font-serif font-black text-sm text-[#D4AF37]">{item.price}</div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    notify(`👑 Đã thêm "${item.name}" vào lịch tư vấn VIP!`)
                                                    if (onOpenContactModal) onOpenContactModal()
                                                }}
                                                className="px-3 py-1.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#07080A] text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-xs"
                                            >
                                                Tư Vấn
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive GIA Diamond Valuation Lab & Laser Inscription Simulator */}
                <section id="jewelry-gia-lab" className="py-14 px-4 sm:px-8 border-b border-[#2E2516] bg-gradient-to-b from-[#07080A] via-[#0E1219] to-[#07080A]">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-1">
                                PHÒNG THẨM ĐỊNH KIM HÒAN
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
                                GIA 4Cs Valuation Lab & Laser Inscription
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl mx-auto">
                                Tự động mô phỏng định giá kim cương tự nhiên theo chuẩn Viện Đá Quý Hoa Kỳ (GIA) và xác thực mã khắc vi mô trên cạnh viên chủ.
                            </p>
                        </div>

                        <div className="bg-[#0D1017] rounded-3xl p-6 sm:p-8 border border-[#47381F] shadow-2xl text-left">
                            <div className={`grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-2 gap-8'} items-center`}>
                                {/* Selectors */}
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-300 block mb-2">
                                            1. Trọng lượng (Carat Weight):
                                        </label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {['0.5', '1.0', '1.5', '2.0'].map(c => (
                                                <button
                                                    key={c}
                                                    onClick={() => {
                                                        setJewelryCarat(c)
                                                        setGiaVerified(false)
                                                    }}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                                        jewelryCarat === c
                                                            ? 'bg-[#D4AF37] text-[#07080A] border-[#D4AF37]'
                                                            : 'bg-white/5 text-slate-300 border-[#2E2516] hover:border-slate-500'
                                                    }`}
                                                >
                                                    {c} CT
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-slate-300 block mb-2">
                                            2. Độ tinh khiết (Clarity Grade):
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['VVS1', 'VS1', 'SI1'].map(cl => (
                                                <button
                                                    key={cl}
                                                    onClick={() => {
                                                        setJewelryClarity(cl)
                                                        setGiaVerified(false)
                                                    }}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                                        jewelryClarity === cl
                                                            ? 'bg-[#D4AF37] text-[#07080A] border-[#D4AF37]'
                                                            : 'bg-white/5 text-slate-300 border-[#2E2516] hover:border-slate-500'
                                                    }`}
                                                >
                                                    {cl}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-slate-300 block mb-2">
                                            3. Cấp độ màu (Color Grade):
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['D', 'E', 'F'].map(col => (
                                                <button
                                                    key={col}
                                                    onClick={() => {
                                                        setJewelryColor(col)
                                                        setGiaVerified(false)
                                                    }}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                                        jewelryColor === col
                                                            ? 'bg-[#D4AF37] text-[#07080A] border-[#D4AF37]'
                                                            : 'bg-white/5 text-slate-300 border-[#2E2516] hover:border-slate-500'
                                                    }`}
                                                >
                                                    Nước {col}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-3 bg-white/5 rounded-xl border border-[#2E2516] flex items-center justify-between text-xs">
                                        <span className="text-slate-400">Giác cắt (Cut Grade):</span>
                                        <span className="text-[#D4AF37] font-bold">3X Excellent (Hearts & Arrows)</span>
                                    </div>
                                </div>

                                {/* Dynamic Valuation & Laser Simulation Result */}
                                <div className="p-6 bg-[#07080A] rounded-2xl border border-[#D4AF37]/40 flex flex-col justify-between relative overflow-hidden">
                                    {isGiaVerifying && (
                                        <div className="absolute inset-0 bg-[#07080A]/90 backdrop-blur-xs flex flex-col items-center justify-center gap-3 z-20">
                                            <div className="w-10 h-10 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                                            <div className="text-xs font-mono text-[#D4AF37] tracking-wider animate-pulse">
                                                ĐANG QUÉT MÃ KHẮC LASER VI MÔ...
                                            </div>
                                        </div>
                                    )}

                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <div className="flex items-center gap-1.5 text-xs font-mono text-[#D4AF37]">
                                                <Gem className="w-3.5 h-3.5" />
                                                <span>GIA DOSSIER REPORT</span>
                                            </div>
                                            <span className="font-mono text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                                                {giaCode}
                                            </span>
                                        </div>

                                        <div className="my-2">
                                            <div className="text-[10px] uppercase tracking-wider text-slate-400">Ước Tính Giá Trị Quốc Tế</div>
                                            <div className="text-3xl font-serif font-black text-[#D4AF37] mt-1">
                                                {giaPrice.toLocaleString('vi-VN')} đ
                                            </div>
                                            <div className="text-[11px] text-slate-300 mt-1">
                                                Viên chủ {jewelryCarat} Carat • Nước {jewelryColor} • Độ sạch {jewelryClarity} • 3X EX
                                            </div>
                                        </div>

                                        {/* Micro Laser Verification Box */}
                                        <div className="mt-4 p-3 rounded-xl bg-white/5 border border-[#2E2516]">
                                            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                                                <span>Khắc vi mô cạnh kim cương:</span>
                                                <span className="font-mono text-[#D4AF37] font-bold">{giaCode}</span>
                                            </div>
                                            {giaVerified ? (
                                                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold bg-emerald-950/40 p-2 rounded-lg border border-emerald-800/50">
                                                    <CheckCircle className="w-4 h-4 shrink-0" />
                                                    <span>Xác thực khớp 100% cơ sở dữ liệu GIA toàn cầu</span>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        setIsGiaVerifying(true)
                                                        setTimeout(() => {
                                                            setIsGiaVerifying(false)
                                                            setGiaVerified(true)
                                                            notify('✨ Đã xác thực thành công mã khắc laser vi mô GIA!')
                                                        }, 900)
                                                    }}
                                                    className="w-full py-2 bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white font-semibold text-xs rounded-lg cursor-pointer transition-colors border border-white/10 flex items-center justify-center gap-2"
                                                >
                                                    <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
                                                    <span>Xác Thực Mã Khắc Laser Cạnh Kim Cương</span>
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[#2E2516]">
                                        <button
                                            onClick={() => {
                                                notify(`👑 Đã đăng ký giữ viên kim cương ${jewelryCarat}CT (${giaPrice.toLocaleString('vi-VN')} đ)!`)
                                                if (onOpenContactModal) onOpenContactModal()
                                            }}
                                            className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5C06E] hover:to-[#D4AF37] text-[#07080A] font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-md shadow-[#D4AF37]/20 active:scale-95"
                                        >
                                            ĐẶT GIỮ VIÊN KIM CƯƠNG NÀY
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bridal Collection Section */}
                <section id="jewelry-bridal" className="py-14 px-4 sm:px-8 border-b border-[#2E2516] bg-[#0A0C10]">
                    <div className={`max-w-5xl mx-auto flex ${isMobileView ? 'flex-col items-start' : 'flex-col md:flex-row items-center'} justify-between gap-6 text-left`}>
                        <div>
                            <span className="px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#E5C06E] text-xs font-bold border border-[#D4AF37]/30">
                                BRIDAL COLLECTION 2026
                            </span>
                            <h3 className="text-xl sm:text-2xl font-serif font-black text-white mt-2">
                                Nhẫn Cưới & Đính Hôn — Ghi Dấu Lời Thề Tình Yêu
                            </h3>
                            <p className="text-xs text-slate-400 mt-1 max-w-xl leading-relaxed">
                                Miễn phí khắc laser vi mô Thụy Sĩ dấu vân tay cặp đôi hoặc ngày kỷ niệm bên trong lòng nhẫn. Bảo dưỡng đánh bóng trọn đời.
                            </p>
                        </div>
                        <button
                            onClick={() => {
                                notify('🌹 Đã đặt lịch đo size nhẫn cưới tại tư gia hoặc showroom!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-6 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] hover:from-[#E5C06E] hover:to-[#D4AF37] text-[#07080A] font-black text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#D4AF37]/20 shrink-0 transition-transform active:scale-95 cursor-pointer"
                        >
                            ĐẶT LỊCH ĐO SIZE NHẪN
                        </button>
                    </div>
                </section>

                {/* Trust Guarantees */}
                <section className="py-10 px-4 sm:px-8 border-b border-[#2E2516] bg-[#07080A]">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-2 gap-4' : 'grid-cols-4 gap-6'} text-left`}>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#D4AF37] shrink-0 border border-[#2E2516]">
                                <Award className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-white">Kiểm Định GIA Quốc Tế</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Chứng thư giám định độc lập giá trị toàn cầu</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#D4AF37] shrink-0 border border-[#2E2516]">
                                <Crown className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-white">Chế Tác Thủ Công</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">25 năm kinh nghiệm nghệ nhân kim hoàn bậc thầy</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#D4AF37] shrink-0 border border-[#2E2516]">
                                <Shield className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-white">Bảo Hành & Siêu Âm</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Làm mới, gắn đá phụ trọn đời hoàn toàn miễn phí</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#D4AF37] shrink-0 border border-[#2E2516]">
                                <Truck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-xs sm:text-sm text-white">Bảo Hiểm Vận Chuyển</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Vận chuyển chuyên dụng bảo hiểm 100% giá trị</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer & Flagship Boutiques */}
                <footer id="jewelry-boutiques" className="bg-[#050608] text-slate-400 py-12 px-4 sm:px-8 border-t border-[#2E2516] mt-auto">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
                        <div>
                            <div className="font-serif tracking-[0.25em] font-black text-lg text-[#D4AF37] mb-2">
                                AURUM HAUTE JOAILLERIE
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Đỉnh cao chế tác trang sức kim cương và đá quý tự nhiên. Tôn vinh đẳng cấp quyền quý và giá trị vĩnh cửu qua từng thế hệ.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Hệ Thống Flagship Boutique</div>
                            <div className="text-xs space-y-1.5 text-slate-400">
                                <div>• Hà Nội: 68 Tràng Tiền, Quận Hoàn Kiếm</div>
                                <div>• TP.HCM: 120 Đồng Khởi, Bến Nghé, Quận 1</div>
                                <div>• Hotline VIP: <strong className="text-white">1900 8899</strong> (24/7 Concierge)</div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Đặt Cọc Mẫu Website Này</div>
                            <p className="text-xs text-slate-400 mb-3">
                                Sở hữu ngay giao diện website trang sức kim cương đẳng cấp quốc tế chuẩn SEO.
                            </p>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#07080A] font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-white/5 text-center text-xs text-slate-600">
                        © 2026 Aurum Haute Joaillerie Genève • Paris • Hà Nội. Thiết kế bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 11. MẪU SIM SỐ ĐẸP ĐẲNG CẤP DOANH NHÂN: NEMARK SIM VIP
    // =========================================================================
    if (slug.includes('sim')) {
        const rawSimList = [
            {
                number: '0988.888.888',
                cleanNumber: '0988888888',
                carrier: 'Viettel',
                prefix: '098',
                type: 'luc-quy',
                typeLabel: 'Bát Quý 8 Đỉnh Cao Vượng Khí',
                sum: 72,
                price: 1850000000,
                destiny: 'Mệnh Thổ / Kim',
                tag: 'ULTRA-RARE',
                status: 'SẴN SÀNG SANG TÊN'
            },
            {
                number: '091.888.9999',
                cleanNumber: '0918889999',
                carrier: 'Vinaphone',
                prefix: '091',
                type: 'tu-quy',
                typeLabel: 'Tứ Quý 9 Phát Cửu Doanh Nhân',
                sum: 68,
                price: 450000000,
                destiny: 'Mệnh Hỏa / Mộc',
                tag: 'ULTRA-RARE',
                status: 'GIAO TẬN NƠI 24H'
            },
            {
                number: '0968.68.68.68',
                cleanNumber: '0968686868',
                carrier: 'Viettel',
                prefix: '096',
                type: 'loc-phat',
                typeLabel: 'Tứ Phát Lộc Song Hành Đại Cát',
                sum: 64,
                price: 680000000,
                destiny: 'Mệnh Kim / Thủy',
                tag: 'ULTRA-RARE',
                status: 'CHÍNH CHỦ 100%'
            },
            {
                number: '0909.999.888',
                cleanNumber: '0909999888',
                carrier: 'Mobifone',
                prefix: '090',
                type: 'tam-hoa',
                typeLabel: 'Tam Hoa Kép Phú Quý Vinh Hoa',
                sum: 60,
                price: 280000000,
                destiny: 'Mệnh Thủy / Kim',
                tag: 'EXCLUSIVE',
                status: 'ĐÃ KIỂM ĐỊNH'
            },
            {
                number: '0989.79.79.79',
                cleanNumber: '0989797979',
                carrier: 'Viettel',
                prefix: '098',
                type: 'than-tai',
                typeLabel: 'Thần Tài Đại Lộc Kinh Doanh',
                sum: 70,
                price: 295000000,
                destiny: 'Mệnh Thổ / Hỏa',
                tag: 'FORTUNE',
                status: 'CÓ SẴN'
            },
            {
                number: '0903.68.68.68',
                cleanNumber: '0903686868',
                carrier: 'Mobifone',
                prefix: '090',
                type: 'loc-phat',
                typeLabel: 'Lộc Phát Doanh Nhân Đỉnh Cao',
                sum: 58,
                price: 320000000,
                destiny: 'Mệnh Thổ / Kim',
                tag: 'HOT VIP',
                status: 'CÓ SẴN'
            },
            {
                number: '0918.666.888',
                cleanNumber: '0918666888',
                carrier: 'Vinaphone',
                prefix: '091',
                type: 'tam-hoa',
                typeLabel: 'Tam Hoa Phát Lộc Vững Bền',
                sum: 62,
                price: 195000000,
                destiny: 'Mệnh Kim / Thủy',
                tag: 'POPULAR',
                status: 'CÓ SẴN'
            },
            {
                number: '0977.88.99.00',
                cleanNumber: '0977889900',
                carrier: 'Viettel',
                prefix: '097',
                type: 'tien-don',
                typeLabel: 'Sảnh Tiến Doanh Nhân Đại Cát',
                sum: 58,
                price: 145000000,
                destiny: 'Mệnh Mộc / Hỏa',
                tag: 'VIP ASSET',
                status: 'CÓ SẴN'
            }
        ]

        const filteredSims = rawSimList.filter(sim => {
            if (simSearch.trim()) {
                const term = simSearch.trim().replace(/[^0-9]/g, '')
                if (term && !sim.cleanNumber.includes(term)) return false
                if (!term && !sim.number.toLowerCase().includes(simSearch.trim().toLowerCase())) return false
            }
            if (simCarrier !== 'all' && sim.carrier.toLowerCase() !== simCarrier.toLowerCase()) return false
            if (simPrefix !== 'all' && !sim.cleanNumber.startsWith(simPrefix)) return false
            if (simType !== 'all') {
                if (simType === 'menh-kim' && !sim.destiny.includes('Kim')) return false
                if (simType === 'menh-tho' && !sim.destiny.includes('Thổ')) return false
                if (simType === 'menh-thuy' && !sim.destiny.includes('Thủy')) return false
                if (['luc-quy', 'tu-quy', 'loc-phat', 'than-tai'].includes(simType) && sim.type !== simType) return false
            }
            return true
        })

        // Installment calculation
        const prepayAmount = Math.round((selectedSimPrice * simPrepayPercent) / 100)
        const remainingLoan = selectedSimPrice - prepayAmount
        const monthlyInstallment = Math.round(remainingLoan / simInstallmentMonths)

        return (
            <div className="w-full min-h-full bg-[#07080B] text-white flex flex-col relative font-sans selection:bg-[#E2C285]/30">
                {/* Toast Notification */}
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-[#131722] text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-[#C5A059]/50 animate-in fade-in slide-in-from-top-2 duration-200">
                        <CheckCircle className="w-4 h-4 text-[#E2C285]" />
                        <span className="font-medium">{showNotification}</span>
                    </div>
                )}

                {/* Concierge Topbar */}
                <div className="bg-[#0C0E14] text-[#E2C285] text-[11px] py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-[#2A2315]">
                    <Sparkles className="w-3.5 h-3.5 text-[#E2C285] shrink-0" />
                    <span>GLOBAL CONCIERGE: 0988.888.888 • TƯ VẤN PHONG THỦY 24/7 • TRẢ GÓP 0% • HOTLINE: 1900 6868</span>
                </div>

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 bg-[#07080B]/95 backdrop-blur-md border-b border-[#2A2315] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-lg">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-[#E2C285] hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('sim-hero')} className="cursor-pointer flex items-center gap-2.5 text-left">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#E2C285] to-[#C5A059] flex items-center justify-center text-[#07080B] font-black text-xs shadow-xs shadow-[#E2C285]/30">
                                💎
                            </div>
                            <div>
                                <div className="font-black tracking-widest uppercase text-sm sm:text-base text-[#E2C285]">
                                    NEMARK SIM VIP
                                </div>
                                <div className="text-[8px] uppercase tracking-widest text-slate-400 -mt-1 font-semibold">
                                    Prestige & Digital Status Assets
                                </div>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                            <button onClick={() => scrollToSection('sim-hero')} className="text-[#E2C285] hover:text-white cursor-pointer">Trang Chủ</button>
                            <button onClick={() => scrollToSection('sim-search-engine')} className="hover:text-white cursor-pointer">Bộ Lọc SIM</button>
                            <button onClick={() => scrollToSection('sim-showcase')} className="hover:text-white cursor-pointer">SIM Đẳng Cấp</button>
                            <button onClick={() => scrollToSection('sim-installment')} className="hover:text-white cursor-pointer">Dự Toán 0%</button>
                            <button onClick={() => scrollToSection('sim-perks')} className="hover:text-white cursor-pointer">Đặc Quyền</button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => {
                                notify('💎 Đang kết nối tổng đài định danh SIM VIP chính chủ!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-4 py-2 bg-gradient-to-r from-[#E2C285] to-[#C5A059] hover:from-[#F3D78A] hover:to-[#E2C285] text-[#07080B] font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-md shadow-[#E2C285]/20 active:scale-95 flex items-center gap-1.5"
                        >
                            <Crown className="w-3.5 h-3.5" />
                            <span>GIỮ SỐ NGAY</span>
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'NEMARK SIM VIP',
                    [
                        { label: 'Trang Chủ', sectionId: 'sim-hero', icon: '👑' },
                        { label: 'Bộ Lọc & Tìm SIM', sectionId: 'sim-search-engine', icon: '🔍', badge: 'LIVE' },
                        { label: 'SIM Đẳng Cấp Doanh Nhân', sectionId: 'sim-showcase', icon: '💎' },
                        { label: 'Dự Toán Trả Góp 0%', sectionId: 'sim-installment', icon: '💳' },
                        { label: 'Đặc Quyền Hội Viên VIP', sectionId: 'sim-perks', icon: '🛡️' },
                    ],
                    { bg: '#07080B', text: '#F8FAFC', accent: '#E2C285', border: 'border-[#2A2315]', btnBg: '#E2C285', btnText: '#07080B' }
                )}

                {/* Hero Section */}
                <section id="sim-hero" className="py-14 sm:py-20 px-4 sm:px-8 border-b border-[#2A2315] bg-gradient-to-b from-[#07080B] via-[#0E1018] to-[#07080B] relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(226,194,133,0.1),transparent_60%)] pointer-events-none" />

                    <div className="max-w-4xl mx-auto space-y-4 relative z-10">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E2C285]/10 text-[#E2C285] text-xs font-bold border border-[#E2C285]/30">
                            <Crown className="w-3.5 h-3.5" />
                            <span>KHO TÀI SẢN SỐ ĐỈNH CAO DÀNH CHO GIỚI TINH HOA</span>
                        </div>

                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight tracking-tight`}>
                            KHO SIM SỐ ĐẸP VIP <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E2C285] via-[#FFF3D6] to-[#C5A059]">
                                & TÀI SẢN ĐẲNG CẤP DOANH NHÂN
                            </span>
                        </h1>

                        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            Sở hữu biểu tượng vị thế độc tôn. Khẳng định đẳng cấp doanh nhân, tích tài vượng khí theo phong thủy ngũ hành và sang tên chính chủ toàn quốc.
                        </p>

                        <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'} max-w-3xl mx-auto text-left`}>
                            <div className="p-3 bg-white/5 rounded-2xl border border-[#2A2315]">
                                <div className="text-lg sm:text-xl font-black text-[#E2C285]">100%</div>
                                <div className="text-[10px] text-slate-400 font-medium">Sang tên chính chủ</div>
                            </div>
                            <div className="p-3 bg-white/5 rounded-2xl border border-[#2A2315]">
                                <div className="text-lg sm:text-xl font-black text-white">0% Lãi Suất</div>
                                <div className="text-[10px] text-slate-400 font-medium">Trả góp linh hoạt</div>
                            </div>
                            <div className="p-3 bg-white/5 rounded-2xl border border-[#2A2315]">
                                <div className="text-lg sm:text-xl font-black text-[#E2C285]">5.000+</div>
                                <div className="text-[10px] text-slate-400 font-medium">Sim VIP đã bàn giao</div>
                            </div>
                            <div className="p-3 bg-white/5 rounded-2xl border border-[#2A2315]">
                                <div className="text-lg sm:text-xl font-black text-white">24H</div>
                                <div className="text-[10px] text-slate-400 font-medium">Giao sim toàn quốc</div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                            <button
                                onClick={() => scrollToSection('sim-showcase')}
                                className="px-6 py-3.5 bg-gradient-to-r from-[#E2C285] to-[#C5A059] hover:from-[#F3D78A] hover:to-[#E2C285] text-[#07080B] font-black text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#E2C285]/20 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
                            >
                                <span>BỘ SƯU TẬP SIM ĐỈNH CAO</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => scrollToSection('sim-search-engine')}
                                className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-[#E2C285] border border-[#E2C285]/40 font-bold text-xs uppercase tracking-wider rounded-full transition-all cursor-pointer flex items-center gap-2"
                            >
                                <Search className="w-3.5 h-3.5" />
                                <span>BỘ LỌC TÌM SIM LIVE</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Central Live Search & Multi-Filter Engine */}
                <section id="sim-search-engine" className="py-12 px-4 sm:px-8 border-b border-[#2A2315] bg-[#0A0C12]">
                    <div className="max-w-5xl mx-auto space-y-5">
                        <div className="text-center">
                            <span className="text-xs font-bold text-[#E2C285] uppercase tracking-widest block mb-1">
                                CÔNG CỤ TÌM KIẾM THÔNG MINH
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white">
                                Central Live Search & Multi-Filter Engine
                            </h2>
                        </div>

                        {/* Search Input */}
                        <div className="relative max-w-2xl mx-auto">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#E2C285]">
                                <Search className="w-5 h-5" />
                            </div>
                            <input
                                type="text"
                                value={simSearch}
                                onChange={e => setSimSearch(e.target.value)}
                                placeholder="Nhập đuôi số bạn tìm kiếm (vd: 8888, 6868, 9999, 7979)..."
                                className="w-full pl-12 pr-12 py-3.5 bg-[#131722] text-white placeholder-slate-500 rounded-2xl border border-[#C5A059]/40 focus:border-[#E2C285] focus:outline-hidden text-sm font-medium shadow-lg"
                            />
                            {simSearch && (
                                <button
                                    onClick={() => setSimSearch('')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Filters Row */}
                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-3' : 'grid-cols-3 gap-4'} max-w-3xl mx-auto text-xs`}>
                            {/* Carrier Filter */}
                            <div>
                                <label className="text-[11px] text-slate-400 block mb-1.5 font-semibold text-left">Nhà mạng:</label>
                                <select
                                    value={simCarrier}
                                    onChange={e => setSimCarrier(e.target.value)}
                                    className="w-full bg-[#131722] text-white border border-[#2A2315] rounded-xl px-3 py-2.5 focus:border-[#E2C285] focus:outline-hidden cursor-pointer"
                                >
                                    <option value="all">Tất Cả Nhà Mạng</option>
                                    <option value="viettel">Viettel</option>
                                    <option value="vinaphone">Vinaphone</option>
                                    <option value="mobifone">Mobifone</option>
                                </select>
                            </div>

                            {/* Prefix Filter */}
                            <div>
                                <label className="text-[11px] text-slate-400 block mb-1.5 font-semibold text-left">Đầu số:</label>
                                <select
                                    value={simPrefix}
                                    onChange={e => setSimPrefix(e.target.value)}
                                    className="w-full bg-[#131722] text-white border border-[#2A2315] rounded-xl px-3 py-2.5 focus:border-[#E2C285] focus:outline-hidden cursor-pointer"
                                >
                                    <option value="all">Tất cả đầu số cổ</option>
                                    <option value="098">Đầu 098 (Viettel Cổ)</option>
                                    <option value="091">Đầu 091 (Vina Đại Gia)</option>
                                    <option value="090">Đầu 090 (Mobi Tiên Phong)</option>
                                    <option value="096">Đầu 096 (Viettel Tài Lộc)</option>
                                </select>
                            </div>

                            {/* Feng-Shui / Type Filter */}
                            <div>
                                <label className="text-[11px] text-slate-400 block mb-1.5 font-semibold text-left">Dòng SIM / Phong Thủy:</label>
                                <select
                                    value={simType}
                                    onChange={e => setSimType(e.target.value)}
                                    className="w-full bg-[#131722] text-white border border-[#2A2315] rounded-xl px-3 py-2.5 focus:border-[#E2C285] focus:outline-hidden cursor-pointer"
                                >
                                    <option value="all">Tất cả thế số</option>
                                    <option value="luc-quy">Lục Quý / Bát Quý</option>
                                    <option value="tu-quy">Tứ Quý Doanh Nhân</option>
                                    <option value="loc-phat">Lộc Phát (6868)</option>
                                    <option value="than-tai">Thần Tài (7979)</option>
                                    <option value="menh-kim">Hợp Mệnh Kim</option>
                                    <option value="menh-tho">Hợp Mệnh Thổ</option>
                                    <option value="menh-thuy">Hợp Mệnh Thủy</option>
                                </select>
                            </div>
                        </div>

                        {/* Result summary */}
                        <div className="flex items-center justify-between text-xs text-slate-400 max-w-3xl mx-auto pt-2 border-t border-[#2A2315]">
                            <div>
                                Tìm thấy: <strong className="text-[#E2C285]">{filteredSims.length}</strong> sim VIP phù hợp
                            </div>
                            {(simSearch || simCarrier !== 'all' || simPrefix !== 'all' || simType !== 'all') && (
                                <button
                                    onClick={() => {
                                        setSimSearch('')
                                        setSimCarrier('all')
                                        setSimPrefix('all')
                                        setSimType('all')
                                        notify('Đã làm mới bộ lọc tìm kiếm SIM!')
                                    }}
                                    className="text-xs text-slate-300 hover:text-white underline cursor-pointer"
                                >
                                    Đặt lại bộ lọc
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                {/* Glowing Gold Showcase Grid */}
                <section id="sim-showcase" className="py-14 px-4 sm:px-8 border-b border-[#2A2315] bg-[#07080B]">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#E2C285] uppercase tracking-widest block mb-1">
                                DANH MỤC SIM ĐỘC BẢN
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white">
                                Bộ Sưu Tập Sim Số Đẹp Doanh Nhân
                            </h2>
                        </div>

                        {filteredSims.length === 0 ? (
                            <div className="py-16 text-center text-slate-400 bg-white/5 rounded-3xl border border-[#2A2315]">
                                <div className="text-3xl mb-2">🔍</div>
                                <div className="font-bold text-sm text-white">Không tìm thấy sim nào khớp với tiêu chí lọc</div>
                                <p className="text-xs text-slate-400 mt-1">Hãy thử tìm đuôi số khác hoặc nhấn &quot;Đặt lại bộ lọc&quot;</p>
                            </div>
                        ) : (
                            <div className={`grid ${isMobileView ? 'grid-cols-1 gap-4' : 'grid-cols-2 gap-5'}`}>
                                {filteredSims.map((sim, i) => (
                                    <div
                                        key={i}
                                        className="bg-[#0D1017] rounded-2xl border border-[#C5A059]/40 hover:border-[#E2C285] p-5 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#E2C285]/10 flex flex-col justify-between text-left group relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_100%_0%,rgba(226,194,133,0.08),transparent_70%)] pointer-events-none" />

                                        <div>
                                            {/* Badges Row */}
                                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                                <span className="px-2.5 py-0.5 rounded-full bg-[#E2C285]/15 text-[#E2C285] text-[10px] font-black uppercase border border-[#E2C285]/30">
                                                    {sim.tag}
                                                </span>
                                                <span className="px-2 py-0.5 rounded-full bg-white/5 text-slate-300 text-[10px] font-semibold border border-white/10">
                                                    {sim.carrier}
                                                </span>
                                                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-[10px] font-bold border border-amber-500/20">
                                                    SUM {sim.sum}
                                                </span>
                                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">
                                                    {sim.destiny}
                                                </span>
                                            </div>

                                            {/* Glowing Phone Number */}
                                            <div className="font-mono font-black text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FFF3D6] to-[#E2C285] tracking-wider my-2 group-hover:scale-[1.01] transition-transform">
                                                {sim.number}
                                            </div>

                                            <p className="text-xs text-[#E2C285] font-semibold">
                                                {sim.typeLabel}
                                            </p>
                                            <p className="text-[11px] text-slate-400 mt-1">
                                                Tình trạng: <span className="text-emerald-400 font-semibold">{sim.status}</span> • Hỗ trợ sang tên tận nơi toàn quốc
                                            </p>
                                        </div>

                                        <div className="mt-5 pt-4 border-t border-[#2A2315] flex items-center justify-between gap-3">
                                            <div>
                                                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Giá Niêm Yết</div>
                                                <div className="font-mono font-black text-lg sm:text-xl text-[#E2C285]">
                                                    {sim.price.toLocaleString('vi-VN')} đ
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => {
                                                        setSelectedSimNumber(sim.number)
                                                        setSelectedSimPrice(sim.price)
                                                        scrollToSection('sim-installment')
                                                        notify(`Đã chọn SIM ${sim.number} cho bảng dự toán trả góp 0%!`)
                                                    }}
                                                    className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-bold rounded-xl cursor-pointer border border-[#2A2315] transition-colors"
                                                >
                                                    Tính Trả Góp
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        notify(`💎 Đã đặt lịch giữ SIM VIP ${sim.number}! Chuyên viên sẽ gọi trong 5 phút.`)
                                                        if (onOpenContactModal) onOpenContactModal()
                                                    }}
                                                    className="px-3.5 py-2 bg-gradient-to-r from-[#E2C285] to-[#C5A059] hover:from-[#F3D78A] hover:to-[#E2C285] text-[#07080B] text-xs font-black uppercase rounded-xl cursor-pointer transition-all shadow-md shadow-[#E2C285]/20 active:scale-95"
                                                >
                                                    Giữ Số Ngay
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Interactive 0% Installment Estimator */}
                <section id="sim-installment" className="py-14 px-4 sm:px-8 border-b border-[#2A2315] bg-[#0A0C12]">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#E2C285] uppercase tracking-widest block mb-1">
                                CHÍNH SÁCH TÀI CHÍNH VIP
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white">
                                Dự Toán Trả Góp 0% Lãi Suất
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-400 mt-1">
                                Nhận SIM dùng ngay chỉ sau 15 phút làm thủ tục. Duyệt hồ sơ bảo mật 100%, không giữ giấy tờ.
                            </p>
                        </div>

                        <div className="bg-[#0D1017] rounded-3xl p-6 sm:p-8 border border-[#C5A059]/40 shadow-2xl text-left">
                            <div className={`grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-2 gap-8'} items-center`}>
                                {/* Controls */}
                                <div className="space-y-5">
                                    <div className="p-3 bg-white/5 rounded-2xl border border-[#2A2315]">
                                        <div className="text-[10px] text-slate-400 uppercase tracking-wider">SIM đang dự toán:</div>
                                        <div className="font-mono font-black text-xl text-[#E2C285] mt-0.5">{selectedSimNumber}</div>
                                        <div className="text-xs text-slate-300">Giá: {selectedSimPrice.toLocaleString('vi-VN')} đ</div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-slate-300 block mb-2">
                                            1. Tỷ lệ trả trước:
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {[20, 30, 50].map(pct => (
                                                <button
                                                    key={pct}
                                                    onClick={() => setSimPrepayPercent(pct)}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                                        simPrepayPercent === pct
                                                            ? 'bg-[#E2C285] text-[#07080B] border-[#E2C285]'
                                                            : 'bg-white/5 text-slate-300 border-[#2A2315] hover:border-slate-500'
                                                    }`}
                                                >
                                                    {pct}%
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-bold text-slate-300 block mb-2">
                                            2. Kỳ hạn vay trả góp:
                                        </label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {[6, 12, 24, 36].map(m => (
                                                <button
                                                    key={m}
                                                    onClick={() => setSimInstallmentMonths(m)}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                                        simInstallmentMonths === m
                                                            ? 'bg-[#E2C285] text-[#07080B] border-[#E2C285]'
                                                            : 'bg-white/5 text-slate-300 border-[#2A2315] hover:border-slate-500'
                                                    }`}
                                                >
                                                    {m} tháng
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Calculation Result Display */}
                                <div className="p-6 bg-[#07080B] rounded-2xl border border-[#E2C285]/40 flex flex-col justify-between">
                                    <div>
                                        <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                                            KẾT QUẢ DỰ TOÁN TRẢ GÓP 0%
                                        </div>

                                        <div className="mt-4 space-y-3 text-xs">
                                            <div className="flex justify-between py-1.5 border-b border-[#2A2315]">
                                                <span className="text-slate-400">Số tiền trả trước ({simPrepayPercent}%):</span>
                                                <span className="font-mono font-bold text-white">{prepayAmount.toLocaleString('vi-VN')} đ</span>
                                            </div>
                                            <div className="flex justify-between py-1.5 border-b border-[#2A2315]">
                                                <span className="text-slate-400">Khoản vay trả góp:</span>
                                                <span className="font-mono font-bold text-white">{remainingLoan.toLocaleString('vi-VN')} đ</span>
                                            </div>
                                            <div className="flex justify-between py-1.5 border-b border-[#2A2315]">
                                                <span className="text-slate-400">Lãi suất hàng tháng:</span>
                                                <span className="font-bold text-emerald-400">0% (CỐ ĐỊNH)</span>
                                            </div>
                                        </div>

                                        <div className="mt-4 p-4 rounded-xl bg-[#E2C285]/10 border border-[#E2C285]/30">
                                            <div className="text-[10px] uppercase tracking-wider text-[#E2C285] font-bold">
                                                MỖI THÁNG CHỈ CẦN THANH TOÁN:
                                            </div>
                                            <div className="font-mono font-black text-2xl sm:text-3xl text-white mt-1">
                                                {monthlyInstallment.toLocaleString('vi-VN')} đ <span className="text-xs font-sans text-slate-400 font-normal">/ tháng</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[#2A2315]">
                                        <button
                                            onClick={() => {
                                                notify(`💎 Đã gửi yêu cầu duyệt trả góp 0% cho SIM ${selectedSimNumber}!`)
                                                if (onOpenContactModal) onOpenContactModal()
                                            }}
                                            className="w-full py-3 bg-gradient-to-r from-[#E2C285] to-[#C5A059] hover:from-[#F3D78A] hover:to-[#E2C285] text-[#07080B] font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-md shadow-[#E2C285]/20 active:scale-95"
                                        >
                                            ĐĂNG KÝ TRẢ GÓP 0% NGAY
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Perks & Guarantees */}
                <section id="sim-perks" className="py-10 px-4 sm:px-8 border-b border-[#2A2315] bg-[#07080B]">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-2 gap-4' : 'grid-cols-4 gap-6'} text-left`}>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#E2C285] shrink-0 border border-[#2A2315]">
                                <Shield className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-white">Chính Chủ 100%</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Vào tên tại nhà mạng trước khi thanh toán</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#E2C285] shrink-0 border border-[#2A2315]">
                                <Percent className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-white">Trả Góp 0% Lãi Suất</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Hồ sơ 15 phút, giải ngân online bảo mật</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#E2C285] shrink-0 border border-[#2A2315]">
                                <Truck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-white">White-Glove Delivery</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Chuyên viên giao tận tay trên toàn quốc</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-white/5 text-[#E2C285] shrink-0 border border-[#2A2315]">
                                <Crown className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-white">Concierge Phong Thủy</h4>
                                <p className="text-[11px] text-slate-400 mt-0.5">Tư vấn chọn số hợp bát tự và ngũ hành</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-[#050608] text-slate-400 py-12 px-4 sm:px-8 border-t border-[#2A2315] mt-auto">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
                        <div>
                            <div className="font-black text-lg text-[#E2C285] mb-2 tracking-wider">
                                NEMARK SIM VIP
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Sàn giao dịch sim số đẹp và tài sản số cao cấp hàng đầu Việt Nam. Cam kết pháp lý minh bạch và giá trị thanh khoản vững bền.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Hệ Thống Giao Dịch</div>
                            <div className="text-xs space-y-1.5 text-slate-400">
                                <div>• Trụ sở: Tòa nhà Keangnam Landmark 72, Hà Nội</div>
                                <div>• Chi nhánh: Bitexco Financial Tower, Quận 1, TP.HCM</div>
                                <div>• Hotline Concierge: <strong className="text-white">0988.888.888</strong></div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Đặt Mua Mẫu Website Này</div>
                            <p className="text-xs text-slate-400 mb-3">
                                Triển khai ngay nền tảng kinh doanh sim số đẹp chuyên nghiệp, tích hợp trả góp 0% và bộ lọc realtime.
                            </p>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2.5 bg-gradient-to-r from-[#E2C285] to-[#C5A059] text-[#07080B] font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-white/5 text-center text-xs text-slate-600">
                        © 2026 Nemark SIM VIP. Sàn Giao Dịch Sim Doanh Nhân. Bản quyền thiết kế bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 12. MẪU BÓNG THỂ THAO CAO CẤP: MOLTEN SPORT VN
    // =========================================================================
    if (slug.includes('bong') || slug.includes('the-thao') || slug.includes('sport')) {
        const ballProducts = [
            {
                id: 'b-1',
                name: 'Bóng Đá Molten Vantaggio 5000',
                category: 'football',
                standard: 'FIFA QUALITY PRO',
                originalPrice: '2.200.000 đ',
                price: '1.890.000 đ',
                tag: 'AFC OFFICIAL',
                desc: 'Bóng thi đấu chính thức AFC Champions League & Asian Cup. Công nghệ dán nhiệt ACENTEC không ngấm nước, quỹ đạo bay chính xác tuyệt đối.',
                image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'b-2',
                name: 'Bóng Rổ Molten BG4500 Da Thật',
                category: 'basketball',
                standard: 'FIBA APPROVED • HOT',
                originalPrice: '1.750.000 đ',
                price: '1.450.000 đ',
                tag: 'WORLD CUP',
                desc: 'Bóng thi đấu FIBA World Cup. Da hạt gai nổi tăng 35% độ bám tay, ruột butyl giữ hơi gấp 3 lần bóng thông thường.',
                image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'b-3',
                name: 'Bóng Chuyền Mikasa V200W',
                category: 'volleyball',
                standard: 'OLYMPIC TOKYO 2020',
                originalPrice: '1.990.000 đ',
                price: '1.680.000 đ',
                tag: 'FIVB CHÍNH THỨC',
                desc: 'Bóng thi đấu chính thức Olympic và giải FIVB thế giới. 18 múi khí động học cân bằng lực cản không khí, da sợi vi mảnh siêu mềm mại.',
                image: 'https://images.unsplash.com/photo-1592656094267-764a45160876?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'b-4',
                name: 'Bóng Đá Molten F5V4800 Sân Cỏ Nhân Tạo',
                category: 'football',
                standard: 'FIFA BASIC',
                originalPrice: '1.100.000 đ',
                price: '890.000 đ',
                tag: 'BEST-SELLER VN',
                desc: 'Thiết kế chuyên biệt cho sân cỏ nhân tạo 7 người tại Việt Nam, vỏ PU chống mài mòn cực tốt, cảm giác bóng đầm và êm chân.',
                image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'b-5',
                name: 'Bóng Rổ Molten B7G3800 Da PU',
                category: 'basketball',
                standard: 'TRAINING PRO',
                originalPrice: '950.000 đ',
                price: '790.000 đ',
                tag: 'OUTDOOR & INDOOR',
                desc: 'Dòng bóng tập luyện đỉnh cao phù hợp cả sân trong nhà lẫn sân xi măng ngoài trời, rãnh sâu dễ kiểm soát bóng.',
                image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop'
            },
            {
                id: 'b-6',
                name: 'Bóng Chuyền Molten V5M5000 FLISTATEC',
                category: 'volleyball',
                standard: 'FIVB APPROVED',
                originalPrice: '1.800.000 đ',
                price: '1.550.000 đ',
                tag: 'FLISTATEC 3D',
                desc: 'Công nghệ kiểm soát xoáy khí FLISTATEC tạo đường bóng ổn định, cấu trúc tổ ong bám tay tối ưu cho vận động viên chuyên nghiệp.',
                image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=800&auto=format&fit=crop'
            }
        ]

        const filteredBalls = ballProducts.filter(p => {
            if (ballTab === 'football') return p.category === 'football'
            if (ballTab === 'basketball') return p.category === 'basketball'
            if (ballTab === 'volleyball') return p.category === 'volleyball'
            return true
        })

        // Ball bounce & pressure evaluation
        const calculateBounce = (cat: 'football' | 'basketball' | 'volleyball', p: number) => {
            let height = 0
            let status = ''
            let type: 'success' | 'warning' | 'danger' = 'success'

            if (cat === 'football') {
                // Drop from 2.0m: FIFA standard 135-155 cm (0.8 bar nominal)
                height = Math.round(p * 175)
                if (p < 0.68) {
                    status = `⚠️ ÁP SUẤT QUÁ MỀM (${height}cm) — Bóng thiếu hơi, đường bóng lạng, cần bơm thêm lên 0.8 bar!`
                    type = 'warning'
                } else if (p <= 0.92) {
                    status = `✅ ĐẠT TIÊU CHUẨN FIFA QUALITY PRO (${height}cm) — Áp suất lý tưởng, độ nảy và quán tính chuẩn xác cho thi đấu chuyên nghiệp!`
                    type = 'success'
                } else {
                    status = `⚠️ ÁP SUẤT QUÁ CĂNG (${height}cm) — Nguy cơ tổn hại van hơi và rách đường dán nhiệt!`
                    type = 'danger'
                }
            } else if (cat === 'basketball') {
                // Drop from 1.8m: FIBA standard 120-140 cm (0.62 bar nominal)
                height = Math.round(p * 205)
                if (p < 0.55) {
                    status = `⚠️ ÁP SUẤT QUÁ MỀM (${height}cm) — Bóng bì, không tạo phản xạ rê bóng tốt!`
                    type = 'warning'
                } else if (p <= 0.72) {
                    status = `✅ ĐẠT TIÊU CHUẨN FIBA APPROVED (${height}cm) — Độ nảy hoàn hảo, độ bám da hạt nổi cực kỳ nhạy bén!`
                    type = 'success'
                } else {
                    status = `⚠️ ÁP SUẤT QUÁ CĂNG (${height}cm) — Nguy cơ chấn thương khớp ngón tay khi nhận bóng tốc độ cao!`
                    type = 'danger'
                }
            } else {
                // Volleyball: FIVB standard 105-125 cm (0.32 bar nominal)
                height = Math.round(p * 210)
                if (p < 0.58) {
                    status = `⚠️ ÁP SUẤT QUÁ MỀM (${height}cm) — Bóng thiếu đầm tay khi đập và chuyền 2!`
                    type = 'warning'
                } else if (p <= 0.80) {
                    status = `✅ ĐẠT TIÊU CHUẨN FIVB / OLYMPIC (${height}cm) — 18 múi khí động học giữ xoáy bóng chuẩn xác tuyệt đối!`
                    type = 'success'
                } else {
                    status = `⚠️ ÁP SUẤT QUÁ CĂNG (${height}cm) — Bóng quá cứng gây rát cổ tay khi đỡ bước một!`
                    type = 'danger'
                }
            }

            return { height, status, type }
        }

        const currentEvaluation = calculateBounce(selectedBallCategory, ballPressure)

        return (
            <div className="w-full min-h-full bg-white text-slate-900 flex flex-col relative font-sans selection:bg-sky-500/20">
                {/* Toast Notification */}
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-[#0C4A6E] text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-sky-400/40 animate-in fade-in slide-in-from-top-2 duration-200">
                        <CheckCircle className="w-4 h-4 text-sky-400" />
                        <span className="font-medium">{showNotification}</span>
                    </div>
                )}

                {/* Topbar Announcement */}
                <div className="bg-[#0C4A6E] text-white text-[11px] py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-sky-900">
                    <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>⚽ PHÂN PHỐI BÓNG THỂ THAO CHÍNH HÃNG MOLTEN, MIKASA • CHUẨN FIFA QUALITY PRO • HOTLINE: 0938 111 222 • FREESHIP TOÀN QUỐC</span>
                </div>

                {/* Sticky Header */}
                <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0 shadow-xs">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('sport-hero')} className="cursor-pointer flex items-center gap-2.5 text-left">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#0369A1] flex items-center justify-center text-white font-black text-sm shadow-md shadow-sky-600/30">
                                ⚽
                            </div>
                            <div>
                                <div className="font-black text-base sm:text-lg text-slate-900 tracking-tight">
                                    MOLTEN SPORT VN
                                </div>
                                <div className="text-[9px] uppercase tracking-widest text-[#0284C7] font-bold -mt-1">
                                    Official Competition Balls
                                </div>
                            </div>
                        </div>
                    </div>

                    {!isMobileView && (
                        <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-slate-600">
                            <button onClick={() => scrollToSection('sport-hero')} className="text-[#0284C7] hover:text-[#0369A1] cursor-pointer">Trang Chủ</button>
                            <button onClick={() => scrollToSection('sport-products')} className="hover:text-slate-900 cursor-pointer">Bóng Thi Đấu</button>
                            <button onClick={() => scrollToSection('sport-pressure-lab')} className="hover:text-slate-900 cursor-pointer">Simulator Đo Áp Suất</button>
                            <button onClick={() => scrollToSection('sport-guarantees')} className="hover:text-slate-900 cursor-pointer">Tiêu Chuẩn FIFA</button>
                            <button onClick={() => scrollToSection('sport-footer')} className="hover:text-slate-900 cursor-pointer">Showroom</button>
                        </nav>
                    )}

                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => notify(`Giỏ hàng của bạn đang có ${cartCount} sản phẩm!`)}
                            className="relative p-2 text-slate-700 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                            title="Giỏ hàng"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute top-0.5 right-0.5 bg-[#0284C7] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            onClick={() => {
                                notify('⚽ Đã mở cổng đặt cọc mẫu website thể thao!')
                                if (onOpenContactModal) onOpenContactModal()
                            }}
                            className="px-3.5 sm:px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase rounded-xl cursor-pointer transition-all shadow-md shadow-sky-600/20 active:scale-95"
                        >
                            ĐẶT MẪU NÀY
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'MOLTEN SPORT VN',
                    [
                        { label: 'Trang Chủ', sectionId: 'sport-hero', icon: '⚽' },
                        { label: 'Bóng Thi Đấu Tiêu Biểu', sectionId: 'sport-products', icon: '🏆', badge: 'PRO' },
                        { label: 'Simulator Đo Áp Suất & Nảy', sectionId: 'sport-pressure-lab', icon: '⚡' },
                        { label: 'Cam Kết & Tiêu Chuẩn FIFA', sectionId: 'sport-guarantees', icon: '🛡️' },
                        { label: 'Hệ Thống Phân Phối', sectionId: 'sport-footer', icon: '📍' },
                    ],
                    { bg: '#082F49', text: '#FFFFFF', accent: '#0284C7', border: 'border-sky-800', btnBg: '#0284C7', btnText: '#FFFFFF' }
                )}

                {/* Hero Section */}
                <section id="sport-hero" className="py-12 sm:py-16 px-4 sm:px-8 border-b border-slate-200 bg-gradient-to-b from-[#F0F9FF] via-white to-[#F0F9FF]">
                    <div className={`max-w-6xl mx-auto flex ${isMobileView ? 'flex-col' : 'flex-col lg:flex-row items-center'} gap-8`}>
                        <div className="flex-1 space-y-4 text-left">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-[#0284C7] text-xs font-bold border border-sky-200">
                                <Trophy className="w-3.5 h-3.5" />
                                <span>TIÊU CHUẨN THI ĐẤU QUỐC TẾ FIFA & FIBA</span>
                            </div>

                            <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-slate-900 leading-tight`}>
                                Bóng Thể Thao Cao Cấp <br />
                                <span className="text-[#0284C7]">Chính Hãng 100%</span>
                            </h1>

                            <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
                                Chuyên cung cấp bóng đá, bóng rổ, bóng chuyền tiêu chuẩn thi đấu Olympic và V-League. Độ nảy chuẩn xác, vật liệu da PU chống mài mòn vượt trội.
                            </p>

                            <div className={`grid ${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'}`}>
                                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs">
                                    <div className="text-lg sm:text-xl font-black text-[#0284C7]">100%</div>
                                    <div className="text-[10px] text-slate-500 font-medium">Nhập khẩu chính ngạch</div>
                                </div>
                                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs">
                                    <div className="text-lg sm:text-xl font-black text-slate-900">FIFA Pro</div>
                                    <div className="text-[10px] text-slate-500 font-medium">Chuẩn quốc tế</div>
                                </div>
                                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs">
                                    <div className="text-lg sm:text-xl font-black text-[#0284C7]">30 Ngày</div>
                                    <div className="text-[10px] text-slate-500 font-medium">Đổi mới lỗi van xì</div>
                                </div>
                                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs">
                                    <div className="text-lg sm:text-xl font-black text-slate-900">2H</div>
                                    <div className="text-[10px] text-slate-500 font-medium">Hỏa tốc nội thành</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-3">
                                <button
                                    onClick={() => scrollToSection('sport-products')}
                                    className="px-6 py-3.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase rounded-full shadow-lg shadow-sky-600/25 transition-transform active:scale-95 cursor-pointer flex items-center gap-2"
                                >
                                    <span>KHÁM PHÁ BỘ SƯU TẬP</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('sport-pressure-lab')}
                                    className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-bold text-xs uppercase rounded-full transition-all cursor-pointer flex items-center gap-2"
                                >
                                    <Gauge className="w-3.5 h-3.5 text-[#0284C7]" />
                                    <span>TEST ĐỘ NẢY SIMULATOR</span>
                                </button>
                            </div>
                        </div>

                        {/* Right Featured Ball Card */}
                        <div className={`${isMobileView ? 'w-full' : 'lg:w-96'} shrink-0`}>
                            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xl text-left relative overflow-hidden group">
                                <div className="relative aspect-4/3 rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                    <img
                                        src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop"
                                        alt="Bóng Rổ Molten BG4500 Da Thật"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <span className="absolute top-2.5 left-2.5 bg-amber-500 text-white px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                                        FIBA APPROVED
                                    </span>
                                </div>
                                <h3 className="font-extrabold text-base text-slate-900">
                                    Bóng Rổ Molten BG4500 Da Thật
                                </h3>
                                <p className="text-xs text-[#0284C7] font-semibold mt-0.5">
                                    Bóng thi đấu chính thức giải bóng rổ FIBA World Cup.
                                </p>
                                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                                    Da hạt nổi tăng 35% độ bám tay, ruột butyl giữ áp suất hơi ổn định trong suốt trận đấu.
                                </p>
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                                    <div>
                                        <div className="text-[10px] text-slate-400 line-through">1.750.000 đ</div>
                                        <div className="font-black text-lg text-[#0284C7]">1.450.000 đ</div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setCartCount(c => c + 1)
                                            notify('🏀 Đã thêm Bóng Rổ Molten BG4500 vào giỏ hàng!')
                                            if (onOpenContactModal) onOpenContactModal()
                                        }}
                                        className="px-4 py-2 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs rounded-xl cursor-pointer transition-colors shadow-xs"
                                    >
                                        Mua Ngay
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filterable Products Showcase */}
                <section id="sport-products" className="py-14 px-4 sm:px-8 border-b border-slate-200 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <div className={`flex ${isMobileView ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-end'} justify-between gap-4 mb-8`}>
                            <div>
                                <span className="text-xs font-bold text-[#0284C7] uppercase tracking-widest block mb-1">
                                    DANH MỤC THI ĐẤU
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                    Bóng Thi Đấu Chuyên Nghiệp
                                </h2>
                            </div>

                            {/* Filter Tabs */}
                            <div className="flex flex-wrap max-w-full items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
                                {[
                                    { id: 'all', label: 'Tất Cả' },
                                    { id: 'football', label: 'Bóng Đá' },
                                    { id: 'basketball', label: 'Bóng Rổ' },
                                    { id: 'volleyball', label: 'Bóng Chuyền' },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setBallTab(tab.id as 'all' | 'football' | 'basketball' | 'volleyball')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                            ballTab === tab.id
                                                ? 'bg-[#0284C7] text-white shadow-xs'
                                                : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className={`grid ${isMobileView ? 'grid-cols-1 sm:grid-cols-2 gap-4' : 'grid-cols-3 gap-6'}`}>
                            {filteredBalls.map(ball => (
                                <div
                                    key={ball.id}
                                    className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-[#0284C7] hover:shadow-lg transition-all group"
                                >
                                    <div>
                                        <div className="relative aspect-4/3 overflow-hidden bg-slate-200">
                                            <img
                                                src={ball.image}
                                                alt={ball.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <span className="absolute top-2.5 left-2.5 bg-[#0284C7] text-white text-[10px] font-black px-2.5 py-0.5 rounded-md">
                                                {ball.standard}
                                            </span>
                                            <button
                                                onClick={() => toggleLike(ball.id)}
                                                className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-xs cursor-pointer transition-colors ${
                                                    likedItems[ball.id] ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-700 hover:text-rose-500'
                                                }`}
                                            >
                                                <Heart className="w-3.5 h-3.5 fill-current" />
                                            </button>
                                        </div>

                                        <div className="p-4 text-left">
                                            <div className="text-[10px] font-bold text-[#0284C7] uppercase">{ball.tag}</div>
                                            <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-[#0284C7] transition-colors line-clamp-1 mt-0.5">
                                                {ball.name}
                                            </h3>
                                            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                                                {ball.desc}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 pt-0 text-left">
                                        <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                                            <div>
                                                <div className="text-[10px] text-slate-400 line-through">{ball.originalPrice}</div>
                                                <div className="font-black text-sm sm:text-base text-[#0284C7]">{ball.price}</div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setCartCount(c => c + 1)
                                                    notify(`⚽ Đã thêm "${ball.name}" vào giỏ hàng!`)
                                                    if (onOpenContactModal) onOpenContactModal()
                                                }}
                                                className="px-3.5 py-1.5 bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-xs"
                                            >
                                                Thêm Giỏ Hàng
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Ball Pressure & Rebound Bounce Simulator */}
                <section id="sport-pressure-lab" className="py-14 px-4 sm:px-8 border-b border-slate-200 bg-gradient-to-b from-[#F0F9FF] to-white">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs font-bold text-[#0284C7] uppercase tracking-widest block mb-1">
                                PHÒNG THỬ NGHIỆM ĐỘ ĐÀN HỒI
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                Ball Pressure & Rebound Bounce Simulator
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl mx-auto">
                                Kiểm tra trực quan áp suất bơm (Bar / PSI) và đo lường độ nảy chuẩn quy chuẩn thi đấu quốc tế FIFA, FIBA, FIVB.
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-100 shadow-xl text-left">
                            <div className={`grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-2 gap-8'} items-center`}>
                                {/* Controls */}
                                <div className="space-y-5">
                                    <div>
                                        <label className="text-xs font-bold text-slate-800 block mb-2">
                                            1. Chọn loại bóng cần kiểm tra:
                                        </label>
                                        <div className="grid grid-cols-3 gap-2">
                                            {[
                                                { id: 'football', label: 'Bóng Đá Số 5', standardP: 0.8 },
                                                { id: 'basketball', label: 'Bóng Rổ Số 7', standardP: 0.62 },
                                                { id: 'volleyball', label: 'Bóng Chuyền Số 5', standardP: 0.32 },
                                            ].map(item => (
                                                <button
                                                    key={item.id}
                                                    onClick={() => {
                                                        setSelectedBallCategory(item.id as 'football' | 'basketball' | 'volleyball')
                                                        setBallPressure(item.standardP)
                                                        setBounceResult(null)
                                                    }}
                                                    className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                                        selectedBallCategory === item.id
                                                            ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-xs'
                                                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300'
                                                    }`}
                                                >
                                                    {item.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-xs font-bold text-slate-800 mb-2">
                                            <span>2. Áp suất bơm hơi:</span>
                                            <span className="text-[#0284C7] font-mono text-sm">
                                                {ballPressure.toFixed(2)} Bar ({Math.round(ballPressure * 14.5)} PSI)
                                            </span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0.4"
                                            max="1.2"
                                            step="0.02"
                                            value={ballPressure}
                                            onChange={e => {
                                                setBallPressure(Number(e.target.value))
                                                setBounceResult(null)
                                            }}
                                            className="w-full accent-[#0284C7] cursor-pointer"
                                        />
                                        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                                            <span>0.4 Bar (Mềm)</span>
                                            <span>0.8 Bar (Chuẩn)</span>
                                            <span>1.2 Bar (Căng)</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => {
                                            setIsTestingBounce(true)
                                            setBounceResult(null)
                                            setTimeout(() => {
                                                const res = calculateBounce(selectedBallCategory, ballPressure)
                                                setBounceResult(res)
                                                setIsTestingBounce(false)
                                                notify(`Thử độ nảy hoàn tất: ${res.height} cm!`)
                                            }, 800)
                                        }}
                                        disabled={isTestingBounce}
                                        className="w-full py-3 bg-[#0284C7] hover:bg-[#0369A1] disabled:bg-slate-300 text-white font-bold text-xs uppercase rounded-xl cursor-pointer transition-all shadow-md shadow-sky-600/20 active:scale-95 flex items-center justify-center gap-2"
                                    >
                                        <Gauge className="w-4 h-4" />
                                        <span>{isTestingBounce ? 'Đang Đo Độ Nảy...' : 'Thử Độ Nảy & Áp Suất'}</span>
                                    </button>
                                </div>

                                {/* Animated Bounce Chamber & Evaluation Result */}
                                <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800 flex flex-col justify-between relative overflow-hidden min-h-[260px]">
                                    <div>
                                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pb-2 border-b border-slate-800">
                                            <span>CHAMBER SENSOR SIMULATION</span>
                                            <span className="text-sky-400 font-bold">LIVE REBOUND</span>
                                        </div>

                                        {/* Bounce animation zone */}
                                        <div className="h-28 flex items-end justify-center py-2 relative border-b border-slate-800/80">
                                            {/* Height ruler indicators */}
                                            <div className="absolute left-2 inset-y-2 flex flex-col justify-between text-[9px] font-mono text-slate-500 pointer-events-none">
                                                <span>200cm</span>
                                                <span>150cm</span>
                                                <span>100cm</span>
                                                <span>0cm</span>
                                            </div>

                                            {/* Ball animated element */}
                                            <div
                                                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg shadow-sky-500/30 transition-all duration-500 ${
                                                    isTestingBounce
                                                        ? 'animate-bounce'
                                                        : 'translate-y-0'
                                                } ${
                                                    selectedBallCategory === 'football'
                                                        ? 'bg-gradient-to-tr from-slate-100 to-white text-slate-900'
                                                        : selectedBallCategory === 'basketball'
                                                            ? 'bg-gradient-to-tr from-amber-600 to-amber-500 text-white'
                                                            : 'bg-gradient-to-tr from-blue-600 via-amber-400 to-blue-500 text-white'
                                                }`}
                                            >
                                                {selectedBallCategory === 'football' ? '⚽' : selectedBallCategory === 'basketball' ? '🏀' : '🏐'}
                                            </div>
                                        </div>

                                        {/* Status Evaluation */}
                                        <div className="mt-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-slate-400 uppercase">Độ nảy đo được:</span>
                                                <span className="font-mono font-black text-lg text-sky-400">
                                                    {currentEvaluation.height} cm
                                                </span>
                                            </div>
                                            <p className={`text-xs mt-1.5 leading-relaxed font-medium ${
                                                currentEvaluation.type === 'success'
                                                    ? 'text-emerald-400'
                                                    : currentEvaluation.type === 'warning'
                                                        ? 'text-amber-400'
                                                        : 'text-rose-400'
                                            }`}>
                                                {currentEvaluation.status}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                                        <span className="text-[10px] text-slate-400">Chuẩn thi đấu áp dụng:</span>
                                        <span className="text-[11px] font-bold text-amber-300">
                                            {selectedBallCategory === 'football' ? 'FIFA QUALITY PRO' : selectedBallCategory === 'basketball' ? 'FIBA LEVEL 1' : 'FIVB APPROVED'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Guarantees */}
                <section id="sport-guarantees" className="py-10 px-4 sm:px-8 border-b border-slate-200 bg-white">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-2 gap-4' : 'grid-cols-4 gap-6'} text-left`}>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-sky-50 text-[#0284C7] shrink-0 border border-sky-100">
                                <Award className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-slate-900">100% Chính Hãng</h4>
                                <p className="text-[11px] text-slate-500 mt-0.5">Nhập khẩu nguyên hộp có tem kiểm định</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-sky-50 text-[#0284C7] shrink-0 border border-sky-100">
                                <RotateCcw className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-slate-900">Đổi Mới 30 Ngày</h4>
                                <p className="text-[11px] text-slate-500 mt-0.5">Đổi 1-1 miễn phí nếu xì van hoặc phồng rộp</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-sky-50 text-[#0284C7] shrink-0 border border-sky-100">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-slate-900">Tặng Phụ Kiện</h4>
                                <p className="text-[11px] text-slate-500 mt-0.5">Tặng kèm kim bơm inox & túi lưới đựng bóng</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-sky-50 text-[#0284C7] shrink-0 border border-sky-100">
                                <Truck className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-xs sm:text-sm text-slate-900">Hỏa Tốc 2H</h4>
                                <p className="text-[11px] text-slate-500 mt-0.5">Giao nhanh nội thành Hà Nội & TP.HCM</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer id="sport-footer" className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-8 border-t border-slate-800 mt-auto">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
                        <div>
                            <div className="font-black text-lg text-white mb-2 tracking-wider">
                                MOLTEN SPORT VIETNAM
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Đại lý phân phối độc quyền bóng thể thao Molten, Mikasa thi đấu chuyên nghiệp. Cam kết chuẩn chất lượng quốc tế và dịch vụ hậu mãi chu đáo.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Showroom & Kho Hàng</div>
                            <div className="text-xs space-y-1.5 text-slate-400">
                                <div>• Hà Nội: 105 Trần Phú, Hà Đông, Hà Nội</div>
                                <div>• TP.HCM: 230 Lê Văn Sỹ, Phường 14, Quận 3</div>
                                <div>• Hotline Đặt Hàng: <strong className="text-white">0938 111 222</strong></div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Đặt Mua Mẫu Website Này</div>
                            <p className="text-xs text-slate-400 mb-3">
                                Sở hữu ngay giao diện website bán đồ thể thao năng động, chuẩn SEO, tích hợp simulator áp suất độc quyền.
                            </p>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
                        © 2026 Molten Sport Vietnam. Thiết kế và phát triển bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 13. MẪU WEBSITE MỸ PHẨM THIÊN NHIÊN NHẬP KHẨU HÀN QUỐC: GC NATURE (gcnature.com.vn)
    // =========================================================================
    if (slug.includes('my-pham') || slug.includes('gcnature') || slug.includes('cosmetics')) {
        const gcProducts = [
            {
                id: 'gc-1',
                name: 'Tinh Chất Dưỡng Trắng Mịn Da SPI-PDRN AMPOULE GC NATURE',
                koreanDesc: 'Tăng Cường Độ Đàn Hồi Cho Làn Da Chuẩn Hàn Quốc',
                category: 'face',
                categoryLabel: 'Dưỡng Da Mặt',
                price: 380000,
                originalPrice: 490000,
                rating: 5.0,
                sold: 1420,
                badge: 'BÁN CHẠY #1',
                image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'gc-2',
                name: 'Serum Rau Má Phục Hồi Da CICA COMPLEX SERUM GC NATURE',
                koreanDesc: 'Chiết Xuất Rau Má Centella Asiatica Giảm Kích Ứng Cho Da Nhạy Cảm',
                category: 'face',
                categoryLabel: 'Dưỡng Da Mặt',
                price: 290000,
                originalPrice: 375000,
                rating: 4.9,
                sold: 980,
                badge: 'GIẢM 23%',
                image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'gc-3',
                name: 'Serum Cấp Ẩm Chuyên Sâu SKIN BALANCING HYALURONIC',
                koreanDesc: 'Cấp Nước Đa Tầng Căng Bóng Da Ngậm Nước Chuẩn Glass-skin',
                category: 'face',
                categoryLabel: 'Dưỡng Da Mặt',
                price: 320000,
                originalPrice: 415000,
                rating: 4.9,
                sold: 860,
                badge: 'CẤP NƯỚC',
                image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'gc-4',
                name: 'Kem Dưỡng Nâng Tone MOISTURE TONE UP CREAM GC NATURE',
                koreanDesc: 'Bật Tông Trắng Hồng Tự Nhiên Thay Thế Lớp Kem Lót Trang Điểm',
                category: 'makeup',
                categoryLabel: 'Trang Điểm',
                price: 350000,
                originalPrice: 455000,
                rating: 4.8,
                sold: 640,
                badge: 'TONE UP',
                image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'gc-5',
                name: 'Gel Body Săn Chắc & Định Hình Vóc Dáng Balance Active PPC',
                koreanDesc: 'Đốt Mỡ Thon Gọn Bắp Tay, Đùi & Bụng Công Nghệ Hàn Quốc',
                category: 'body',
                categoryLabel: 'Chăm Sóc Cơ Thể',
                price: 450000,
                originalPrice: 585000,
                rating: 4.9,
                sold: 520,
                badge: 'SLIM BODY',
                image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop'
            },
            {
                id: 'gc-6',
                name: 'Kit SPA Tinh Chất Vi Kim Tái Tạo SPI-MEDI PDRN MINI KIT',
                koreanDesc: 'Se Khít Lỗ Chân Lông, Tái Tạo Biểu Bì Trẻ Hóa Làn Da Toàn Diện',
                category: 'gift',
                categoryLabel: 'Bộ Quà Tặng VIP',
                price: 580000,
                originalPrice: 750000,
                rating: 5.0,
                sold: 390,
                badge: 'VIP SPA',
                image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop'
            }
        ]

        const filteredGcProducts = gcCategory === 'all'
            ? gcProducts
            : gcProducts.filter(p => p.category === gcCategory)

        return (
            <div className="w-full min-h-full bg-[#F4FBF9] text-slate-800 flex flex-col relative font-sans">
                {showNotification && (
                    <div className="fixed top-16 right-4 z-50 bg-[#0E7066] text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-teal-300/40 animate-in fade-in">
                        <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
                        <span>{showNotification}</span>
                    </div>
                )}

                {/* Topbar tiện ích GC Nature */}
                <div className="bg-[#0D5C54] text-teal-100 text-[11px] py-1.5 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 shrink-0 border-b border-teal-800/60">
                    <div className="flex items-center gap-3 truncate">
                        <span className="flex items-center gap-1 font-bold text-amber-300">
                            <Zap className="w-3 h-3 fill-current" />
                            <span>FLASHSALE HÈ 2026</span>
                        </span>
                        <span className="hidden sm:inline text-teal-300">|</span>
                        <span className="hidden sm:inline">🇰🇷 Nhập Khẩu Hàn Quốc Chính Hãng</span>
                        <span className="hidden md:inline text-teal-300">|</span>
                        <span className="hidden md:inline">🛡️ Đã Kiểm Định Tại Việt Nam</span>
                        <span className="hidden lg:inline text-teal-300">|</span>
                        <span className="hidden lg:inline">🌿 100% Tự Nhiên An Toàn Lành Tính</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold shrink-0 ml-auto">
                        <span className="hidden sm:inline cursor-pointer hover:text-white" onClick={() => notify('🎁 Voucher giảm 23%: GCNATURE23')}>
                            🎟️ Săn Voucher
                        </span>
                        <span className="text-teal-300 hidden sm:inline">|</span>
                        <a href="tel:0566229321" className="hover:text-white flex items-center gap-1">
                            <Phone className="w-3 h-3 text-amber-300" />
                            <span>Hotline: <strong className="text-white">0566.229.321</strong></span>
                        </a>
                    </div>
                </div>

                {/* Main Header GC Nature */}
                <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-teal-100 px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shrink-0 shadow-xs">
                    <div className="flex items-center gap-3">
                        {isMobileView && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="p-2 text-teal-800 hover:bg-teal-50 rounded-lg cursor-pointer"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div onClick={() => scrollToSection('gc-hero')} className="flex items-center gap-2 cursor-pointer select-none">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#139789] to-[#20B2AA] flex items-center justify-center text-white font-black text-xs shadow-md shadow-teal-600/20">
                                GC
                            </div>
                            <div>
                                <div className="font-black text-lg sm:text-xl tracking-tight leading-none text-[#0D5C54]">
                                    GC NATURE
                                </div>
                                <div className="text-[9px] font-bold text-teal-600 tracking-wider mt-0.5">
                                    KOREAN BEAUTY & SKINCARE
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
                        <input
                            type="text"
                            placeholder="Nhập tên sản phẩm, mỹ phẩm Hàn Quốc cần tìm..."
                            value={gcSearchTerm}
                            onChange={(e) => setGcSearchTerm(e.target.value)}
                            className="w-full pl-4 pr-10 py-2 bg-slate-50 border border-teal-200 rounded-full text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#139789] focus:bg-white transition-all"
                        />
                        <button className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 bg-[#139789] hover:bg-[#0D5C54] text-white rounded-full flex items-center justify-center transition-colors">
                            <Search className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    {/* Right actions */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => notify(`🛒 Giỏ hàng hiện có ${gcCartCount} sản phẩm (Tổng tạm tính: 670.000 đ)`)}
                            className="relative p-2 rounded-xl text-teal-800 hover:bg-teal-50 transition-colors cursor-pointer"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                {gcCartCount}
                            </span>
                        </button>
                        <button
                            onClick={onOpenContactModal}
                            className="hidden sm:inline-flex px-4 py-2 bg-[#139789] hover:bg-[#0D5C54] text-white font-bold text-xs uppercase rounded-full shadow-md shadow-teal-700/20 transition-all cursor-pointer active:scale-95"
                        >
                            ĐẶT MẪU NÀY
                        </button>
                    </div>
                </header>

                {/* Mobile Drawer */}
                {renderMobileDrawer(
                    'GC NATURE KOREA',
                    [
                        { label: 'Trang Chủ', sectionId: 'gc-hero', icon: '🏠' },
                        { label: 'Danh Mục Nổi Bật', sectionId: 'gc-categories', icon: '✨', badge: 'HOT' },
                        { label: 'Sản Phẩm Bán Chạy', sectionId: 'gc-products', icon: '🧴' },
                        { label: 'Lý Do Chọn GC Nature', sectionId: 'gc-trust', icon: '🛡️' },
                        { label: 'Cẩm Nang Skincare', sectionId: 'gc-guide', icon: '📖' },
                    ],
                    {
                        bg: '#083B36',
                        text: '#F0FDFA',
                        accent: '#20B2AA',
                        border: 'border-teal-800',
                        btnBg: '#139789',
                        btnText: '#FFFFFF'
                    }
                )}

                {/* Hero Showcase Banner */}
                <section
                    id="gc-hero"
                    style={{
                        backgroundColor: '#0E625A',
                        background: 'linear-gradient(135deg, #0A4E47 0%, #14877B 50%, #0E625A 100%)',
                    }}
                    className="relative text-white py-8 sm:py-12 px-4 sm:px-8 overflow-hidden"
                >
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-1 lg:grid-cols-12 gap-8'} items-center`}>
                        <div className={`${isMobileView ? '' : 'lg:col-span-7'} space-y-3 sm:space-y-4 text-left`}>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-amber-300 text-xs font-bold uppercase tracking-wider">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>THƯƠNG HIỆU MỸ PHẨM HÀN QUỐC NỔI TIẾNG</span>
                            </div>
                            <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl'} font-black text-white leading-tight`}>
                                Nhập Khẩu Hàn Quốc <br />
                                <span className="text-amber-300">Giảm 23% Toàn Shop</span>
                            </h1>
                            <p className="text-xs sm:text-sm text-teal-100 max-w-lg leading-relaxed">
                                Dòng mỹ phẩm sinh học phục hồi da PDRN, Cica Rau má và cấp ẩm đa tầng. Đã kiểm định lâm sàng phù hợp với làn da phụ nữ Á Đông.
                            </p>

                            {/* Voucher Badges */}
                            <div className="flex flex-wrap gap-2 pt-2">
                                <span className="px-2.5 py-1 bg-white/20 border border-white/30 rounded-lg text-xs font-bold">
                                    🎟️ Giảm 100K đơn 800K
                                </span>
                                <span className="px-2.5 py-1 bg-white/20 border border-white/30 rounded-lg text-xs font-bold">
                                    🎟️ Giảm 250K đơn 1.5M
                                </span>
                                <span className="px-2.5 py-1 bg-amber-400 text-slate-900 rounded-lg text-xs font-black">
                                    🚚 Freeship Toàn Quốc
                                </span>
                            </div>

                            <div className="flex items-center gap-3 pt-3">
                                <button
                                    onClick={() => scrollToSection('gc-products')}
                                    className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer"
                                >
                                    MUA NGAY (ƯU ĐÃI 23%)
                                </button>
                                <button
                                    onClick={() => notify('Đã kích hoạt mã quà tặng K-BEAUTY!')}
                                    className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold text-xs uppercase rounded-full transition-colors cursor-pointer"
                                >
                                    SĂN VOUCHER
                                </button>
                            </div>
                        </div>

                        {/* Flagship K-Beauty Product Showcase Card */}
                        <div className={`${isMobileView ? '' : 'lg:col-span-5'} flex justify-center`}>
                            <div className="bg-white rounded-3xl p-4 sm:p-5 text-slate-900 shadow-2xl border border-white/60 max-w-sm w-full">
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-3.5 bg-teal-50">
                                    <img
                                        src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop"
                                        alt="GC Nature SPI-PDRN Ampoule"
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow">
                                        BÁN CHẠY #1 • -23%
                                    </span>
                                    <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-[#0D5C54] text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow">
                                        gcnature.com.vn
                                    </span>
                                </div>
                                <div className="text-[11px] font-bold text-teal-600 uppercase">CHÍNH HÃNG SEOUL • PDRN</div>
                                <h3 className="font-black text-base text-slate-900 mt-0.5 line-clamp-1">
                                    Tinh Chất SPI-PDRN Ampoule 50ml
                                </h3>
                                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                    Phục hồi biểu bì đa tầng, cấp ẩm căng bóng glass-skin chuẩn viện da liễu Seoul.
                                </p>
                                <div className="flex items-center justify-between mt-3.5 pt-3 border-t border-slate-100">
                                    <div>
                                        <span className="text-[11px] text-slate-400 line-through block">490.000 đ</span>
                                        <span className="font-black text-lg text-[#0D5C54]">380.000 đ</span>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setGcCartCount((c) => c + 1)
                                            notify('Đã thêm Tinh Chất SPI-PDRN vào giỏ hàng!')
                                        }}
                                        className="px-4 py-2 bg-[#139789] hover:bg-[#0D5C54] text-white font-bold text-xs rounded-xl cursor-pointer shadow-sm"
                                    >
                                        + Thêm Giỏ
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5 Danh Mục Nổi Bật (Exact matching gcnature.com.vn) */}
                <section id="gc-categories" className="py-10 px-4 sm:px-8 max-w-6xl mx-auto w-full">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <span className="text-xs font-bold text-teal-600 uppercase tracking-wider block">PHÂN LOẠI CHĂM SÓC</span>
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Danh Mục Nổi Bật</h2>
                        </div>
                        <button
                            onClick={() => setGcCategory('all')}
                            className="text-xs font-bold text-teal-700 hover:text-teal-900 hover:underline"
                        >
                            Xem tất cả ({gcProducts.length} SP) →
                        </button>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-2 gap-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4'}`}>
                        {[
                            { id: 'face', name: 'Dưỡng Da Mặt', count: '7 SP', desc: 'Cica Rau má, Vitamin C, Vàng 24K', icon: '🧴' },
                            { id: 'hair', name: 'Chăm Sóc Tóc', count: '1 SP', desc: 'Dầu gội xả phục hồi tóc hư tổn', icon: '💇‍♀️' },
                            { id: 'body', name: 'Chăm Sóc Cơ Thể', count: '2 SP', desc: 'Gel body định hình vóc dáng', icon: '✨' },
                            { id: 'makeup', name: 'Trang Điểm', count: '3 SP', desc: 'Kem nâng tone, cushion bắt sáng', icon: '💄' },
                            { id: 'gift', name: 'Bộ Quà Tặng VIP', count: '2 SP', desc: 'Hộp quà cao cấp kèm thiệp', icon: '🎁' },
                        ].map((cat) => (
                            <div
                                key={cat.id}
                                onClick={() => {
                                    setGcCategory(cat.id as any)
                                    scrollToSection('gc-products')
                                }}
                                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between ${
                                    gcCategory === cat.id
                                        ? 'bg-[#139789] text-white border-[#139789] shadow-lg shadow-teal-700/25 -translate-y-1'
                                        : 'bg-white hover:bg-teal-50/60 text-slate-800 border-teal-100 hover:border-teal-300 shadow-xs'
                                }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-2xl">{cat.icon}</span>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                            gcCategory === cat.id ? 'bg-white/20 text-white' : 'bg-teal-100 text-teal-800'
                                        }`}>
                                            {cat.count}
                                        </span>
                                    </div>
                                    <h4 className="font-extrabold text-sm mb-1">{cat.name}</h4>
                                    <p className={`text-[11px] leading-snug ${gcCategory === cat.id ? 'text-teal-100' : 'text-slate-500'}`}>
                                        {cat.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Sản Phẩm Bán Chạy GC Nature */}
                <section id="gc-products" className="py-10 px-4 sm:px-8 bg-white border-y border-teal-100">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
                            <div>
                                <span className="text-xs font-bold text-teal-600 uppercase tracking-wider block">BEST SELLER</span>
                                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                                    Sản Phẩm Mỹ Phẩm Hàn Quốc Bán Chạy
                                </h2>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setGcCategory('all')}
                                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                        gcCategory === 'all' ? 'bg-[#139789] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                                >
                                    Tất Cả
                                </button>
                                <button
                                    onClick={() => setGcCategory('face')}
                                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                        gcCategory === 'face' ? 'bg-[#139789] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                                >
                                    Dưỡng Da Mặt
                                </button>
                                <button
                                    onClick={() => setGcCategory('makeup')}
                                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                        gcCategory === 'makeup' ? 'bg-[#139789] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                                >
                                    Trang Điểm
                                </button>
                            </div>
                        </div>

                        <div className={`grid ${isMobileView ? 'grid-cols-1 gap-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}`}>
                            {filteredGcProducts.map((p) => (
                                <div
                                    key={p.id}
                                    className="bg-[#F8FDFB] rounded-3xl p-5 border border-teal-100/80 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
                                >
                                    <div>
                                        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                            <img
                                                src={p.image}
                                                alt={p.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <span className="absolute top-2.5 left-2.5 bg-[#139789] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase shadow-xs">
                                                {p.badge}
                                            </span>
                                            <button
                                                onClick={() => toggleLike(p.id)}
                                                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-rose-500 shadow-xs hover:scale-110 transition-transform"
                                            >
                                                <Heart className={`w-4 h-4 ${likedItems[p.id] ? 'fill-current' : ''}`} />
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold mb-1.5">
                                            <Star className="w-3.5 h-3.5 fill-current" />
                                            <span>{p.rating}</span>
                                            <span className="text-slate-400 font-normal">({p.sold} đã bán)</span>
                                        </div>

                                        <h3 className="font-extrabold text-sm text-slate-900 line-clamp-2 leading-snug mb-1">
                                            {p.name}
                                        </h3>
                                        <p className="text-[11px] text-teal-700 font-medium mb-3">
                                            {p.koreanDesc}
                                        </p>
                                    </div>

                                    <div className="pt-3 border-t border-teal-100 flex items-center justify-between">
                                        <div>
                                            <div className="text-[10px] text-slate-400 line-through">
                                                {p.originalPrice.toLocaleString('vi-VN')} đ
                                            </div>
                                            <div className="font-black text-base sm:text-lg text-[#0D5C54]">
                                                {p.price.toLocaleString('vi-VN')} đ
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setGcCartCount(prev => prev + 1)
                                                notify(`Đã thêm "${p.name}" vào giỏ hàng!`)
                                            }}
                                            className="px-3.5 py-2 bg-[#139789] hover:bg-[#0D5C54] text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                                        >
                                            <ShoppingCart className="w-3.5 h-3.5" />
                                            <span>Thêm</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Lý Do GC Nature Được Tin Tưởng */}
                <section id="gc-trust" className="py-12 px-4 sm:px-8 max-w-6xl mx-auto w-full">
                    <div className="text-center mb-10">
                        <span className="text-xs font-bold text-teal-600 uppercase tracking-widest block mb-1">CAM KẾT CHẤT LƯỢNG</span>
                        <h2 className="text-2xl font-black text-slate-900">Vì Sao Khách Hàng Tin Tưởng GC Nature?</h2>
                    </div>

                    <div className={`grid ${isMobileView ? 'grid-cols-2 gap-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'}`}>
                        <div className="p-5 rounded-3xl bg-white border border-teal-100 shadow-sm text-center">
                            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center text-xl mx-auto mb-3">
                                🇰🇷
                            </div>
                            <h4 className="font-bold text-sm text-slate-900 mb-1">Chính Hãng Hàn Quốc</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                100% sản phẩm có tem chống giả, nguồn gốc xuất xứ rõ ràng từ các viện nghiên cứu da liễu Seoul.
                            </p>
                        </div>

                        <div className="p-5 rounded-3xl bg-white border border-teal-100 shadow-sm text-center">
                            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center text-xl mx-auto mb-3">
                                🛡️
                            </div>
                            <h4 className="font-bold text-sm text-slate-900 mb-1">Kiểm Định Bộ Y Tế</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Đầy đủ phiếu công bố và giấy chứng nhận kiểm nghiệm vi sinh, an toàn cho mọi làn da nhạy cảm.
                            </p>
                        </div>

                        <div className="p-5 rounded-3xl bg-white border border-teal-100 shadow-sm text-center">
                            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center text-xl mx-auto mb-3">
                                ⭐
                            </div>
                            <h4 className="font-bold text-sm text-slate-900 mb-1">KOLs & KOCs Tin Dùng</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Hơn 200+ Beauty Bloggers và chuyên gia trang điểm hàng đầu tại Việt Nam khuyên dùng mỗi ngày.
                            </p>
                        </div>

                        <div className="p-5 rounded-3xl bg-white border border-teal-100 shadow-sm text-center">
                            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center text-xl mx-auto mb-3">
                                🚚
                            </div>
                            <h4 className="font-bold text-sm text-slate-900 mb-1">Giao Hàng Hoả Tốc</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Đóng gói cẩn thận 3 lớp, giao nhanh trong 2H nội thành và đổi trả 100% miễn phí trong 7 ngày.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Footer GC Nature */}
                <footer style={{ backgroundColor: '#093530' }} className="bg-[#093530] text-teal-100 py-12 px-4 sm:px-8 border-t border-teal-900 mt-auto">
                    <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
                        <div>
                            <div className="font-black text-lg text-white mb-2">GC NATURE VIETNAM</div>
                            <p className="text-xs text-teal-200 leading-relaxed">
                                Thương hiệu mỹ phẩm chăm sóc sắc đẹp nhập khẩu chính hãng từ Hàn Quốc. Website thực tế đang hoạt động tại gcnature.com.vn do Nemark Digital phát triển.
                            </p>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Hệ Thống Phân Phối</div>
                            <div className="text-xs space-y-1.5 text-teal-200">
                                <div>• Website chính thức: <strong className="text-white">gcnature.com.vn</strong></div>
                                <div>• Trụ sở phân phối: Hà Nội & TP. Hồ Chí Minh</div>
                                <div>• Hotline tư vấn da: <strong className="text-white">0566.229.321</strong></div>
                            </div>
                        </div>
                        <div>
                            <div className="font-bold text-white mb-2 text-xs uppercase tracking-wider">Sở Hữu Mẫu Website Này</div>
                            <p className="text-xs text-teal-200 mb-3">
                                Nemark Digital nhận thiết kế website bán mỹ phẩm chuyên nghiệp chuẩn SEO, tích hợp Flashsale và quản lý đơn hàng.
                            </p>
                            <button
                                onClick={onOpenContactModal}
                                className="px-4 py-2.5 bg-[#139789] hover:bg-teal-500 text-white font-bold text-xs uppercase rounded-xl shadow-md transition-all cursor-pointer"
                            >
                                ĐẶT CỌC MẪU NÀY (100K)
                            </button>
                        </div>
                    </div>
                    <div className="pt-6 border-t border-teal-900 text-center text-xs text-teal-400">
                        © 2026 GC Nature Vietnam • Thiết kế và phát triển bởi Nemark Digital.
                    </div>
                </footer>
            </div>
        )
    }

    // =========================================================================
    // 14. FALLBACK CHUNG CHO CÁC MẪU CHƯA ĐỊNH DANH
    // =========================================================================
    return (
        <div className="w-full min-h-full bg-slate-900 text-white flex flex-col relative font-sans">
            {showNotification && (
                <div className="absolute top-16 right-4 z-50 bg-slate-950 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs border border-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{showNotification}</span>
                </div>
            )}

            <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shrink-0">
                <div className="flex items-center gap-3">
                    {isMobileView && (
                        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300">
                            <Menu className="w-5 h-5" />
                        </button>
                    )}
                    <div onClick={() => scrollToSection('gen-hero')} className="cursor-pointer">
                        <span className="font-black text-lg text-white">{product.title}</span>
                    </div>
                </div>

                {!isMobileView && (
                    <nav className="flex items-center gap-5 text-xs font-bold uppercase text-slate-300">
                        <button onClick={() => scrollToSection('gen-hero')} className="text-blue-400">Trang Chủ</button>
                        <button onClick={() => scrollToSection('gen-catalog')} className="hover:text-white">Gói Dịch Vụ</button>
                    </nav>
                )}

                <button onClick={onOpenContactModal} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl cursor-pointer">
                    ĐẶT MẪU NÀY
                </button>
            </header>

            {renderMobileDrawer(
                product.title,
                [
                    { label: 'Trang Chủ', sectionId: 'gen-hero', icon: '🏠' },
                    { label: 'Bảng Báo Giá Gói', sectionId: 'gen-catalog', icon: '💼', badge: 'PRO' },
                ],
                { bg: '#0F172A', text: '#F8FAFC', accent: '#2563EB', border: 'border-slate-800', btnBg: '#2563EB', btnText: '#FFFFFF' }
            )}

            <section id="gen-hero" className="px-4 sm:px-10 py-10 sm:py-12 border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950">
                <div className={`max-w-5xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-6' : 'grid-cols-1 lg:grid-cols-12 gap-8'} items-center`}>
                    <div className={`${isMobileView ? '' : 'lg:col-span-7'} text-left space-y-3`}>
                        <span className="inline-block px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase">
                            {product.categoryLabel}
                        </span>
                        <h1 className={`${isMobileView ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'} font-black text-white leading-tight`}>{product.title}</h1>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{product.description}</p>
                        <div className="flex flex-wrap gap-3 pt-2">
                            <button onClick={onOpenContactModal} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl cursor-pointer">
                                ĐẶT CỌC GIỮ MẪU (100K)
                            </button>
                            <button onClick={() => scrollToSection('gen-catalog')} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase rounded-xl border border-slate-700 cursor-pointer">
                                XEM TÍNH NĂNG & THÔNG SỐ
                            </button>
                        </div>
                    </div>
                    <div className={`${isMobileView ? '' : 'lg:col-span-5'}`}>
                        <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950">
                            <img src={product.image} alt={product.title} className="w-full aspect-[16/10] object-cover object-top" />
                        </div>
                    </div>
                </div>
            </section>

            <section id="gen-catalog" className="py-10 px-4 max-w-5xl mx-auto w-full">
                <div className={`grid ${isMobileView ? 'grid-cols-1 gap-4' : 'grid-cols-2 gap-6'}`}>
                    <div className="bg-slate-800/80 rounded-2xl border border-slate-700 p-5">
                        <h3 className="font-bold text-base text-white mb-3">Tính Năng Nổi Bật</h3>
                        <ul className="space-y-2.5 text-xs text-slate-300">
                            {(product.features || []).map((f, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{f}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-slate-800/80 rounded-2xl border border-slate-700 p-5">
                        <h3 className="font-bold text-base text-white mb-3">Thông Số Triển Khai</h3>
                        <div className="space-y-2.5 text-xs">
                            <div className="flex justify-between py-1.5 border-b border-slate-700/70">
                                <span className="text-slate-400">Chi phí triển khai</span>
                                <span className="font-bold text-blue-400">{product.price}</span>
                            </div>
                            <div className="flex justify-between py-1.5 border-b border-slate-700/70">
                                <span className="text-slate-400">Thời gian bàn giao</span>
                                <span className="font-bold text-white">{product.time}</span>
                            </div>
                            {(product.details || []).map((d, i) => (
                                <div key={i} className="flex justify-between gap-4 py-1.5 border-b border-slate-700/70">
                                    <span className="text-slate-400 shrink-0">{d.label}</span>
                                    <span className="text-slate-200 text-right">{d.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-slate-950 text-slate-500 text-xs py-6 text-center border-t border-slate-800 mt-auto">
                © 2026 {product.title}. Phát triển bởi Nemark Digital.
            </footer>
        </div>
    )
}
