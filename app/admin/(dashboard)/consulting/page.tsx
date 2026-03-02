'use client'

import { useState } from 'react'

// ====================== DATA ======================

const invoiceTemplates = [
    {
        category: '🖥️ VPS / Hosting',
        risk: 'low',
        items: [
            { product: 'VPS Windows/Linux', price: 'Theo gói', template: 'Dịch vụ cho thuê và quản trị máy chủ ảo (VPS)', detail: 'Gói: [tên gói, VD: VPS Windows 4GB RAM]\nThời hạn: [1 tháng / 3 tháng / 1 năm]\nBao gồm: Cài đặt hệ điều hành, cấu hình ban đầu' },
            { product: 'VPS + Cài đặt phần mềm', price: 'Theo gói', template: 'Dịch vụ cho thuê máy chủ ảo và hỗ trợ cài đặt cấu hình phần mềm', detail: 'VPS: [thông số]\nHỗ trợ: Cài đặt IIS, Deploy website, cấu hình SSL' },
        ]
    },
    {
        category: '🔑 Tài Khoản Premium',
        risk: 'medium',
        items: [
            { product: 'Gemini Ultra', price: '440.000đ', template: 'Dịch vụ hỗ trợ kích hoạt & cấu hình phần mềm AI Gemini Ultra', detail: 'Bao gồm: Kích hoạt tài khoản, cấu hình, hướng dẫn sử dụng' },
            { product: 'YouTube Premium', price: 'Theo gói', template: 'Dịch vụ hỗ trợ kích hoạt & cấu hình YouTube Premium', detail: 'Bao gồm: Kích hoạt, cấu hình trên thiết bị, HDSD' },
            { product: 'ChatGPT Plus', price: 'Theo gói', template: 'Dịch vụ hỗ trợ kích hoạt & cấu hình phần mềm AI ChatGPT Plus', detail: '' },
            { product: 'Canva Pro', price: 'Theo gói', template: 'Dịch vụ hỗ trợ kích hoạt & cấu hình phần mềm thiết kế Canva Pro', detail: '' },
            { product: 'Netflix', price: 'Theo gói', template: 'Dịch vụ hỗ trợ kích hoạt & cấu hình dịch vụ giải trí trực tuyến Netflix', detail: '' },
        ]
    },
    {
        category: '🌐 Mã Nguồn Website',
        risk: 'medium',
        items: [
            { product: 'Cài đặt website', price: 'Theo gói', template: 'Dịch vụ cài đặt và tùy chỉnh phần mềm quản lý website', detail: 'Nội dung: Cài đặt mã nguồn [tên], tùy chỉnh giao diện\nBao gồm: Deploy lên VPS/hosting, hỗ trợ kỹ thuật 30 ngày' },
            { product: 'Website trọn gói + VPS', price: 'Theo gói', template: 'Dịch vụ triển khai giải pháp website trọn gói', detail: 'VPS: [thông số]\nPhần mềm: Cài đặt & tùy chỉnh mã nguồn website\nHỗ trợ: Cấu hình domain, SSL, hướng dẫn quản trị' },
        ]
    },
    {
        category: '🔒 Proxy',
        risk: 'low',
        items: [
            { product: 'Proxy/VPN', price: 'Theo gói', template: 'Dịch vụ cung cấp giải pháp proxy/bảo mật mạng', detail: 'Gói: [tên gói]\nThời hạn: [x tháng]\nSố lượng: [x IP]' },
        ]
    },
    {
        category: '🎨 Thiết Kế Website',
        risk: 'low',
        items: [
            { product: 'Thiết kế website', price: 'Theo dự án', template: 'Dịch vụ thiết kế và phát triển website theo yêu cầu', detail: 'Loại: [Landing page / TMĐT / Giới thiệu]\nBao gồm: Thiết kế giao diện, lập trình, deploy, bàn giao' },
        ]
    },
]

const roadmap = [
    {
        phase: '🔴 Giai đoạn 1: Khẩn cấp (Tháng 3/2026)',
        color: 'border-red-500 bg-red-50',
        headerColor: 'text-red-700',
        items: [
            { task: 'Gỡ bỏ toàn bộ mã nguồn game NRO/NSO/clone khỏi huymetv.com', status: 'urgent', deadline: '10/03/2026', note: 'Vi phạm SHTT → Rủi ro hình sự. Luật SHTT sửa đổi hiệu lực 04/2026' },
            { task: 'Chuyển TOÀN BỘ giao dịch sang STK công ty Nemark (Techcombank)', status: 'urgent', deadline: '15/03/2026', note: 'Thông tư 25/2025 CẤM STK cá nhân cho kinh doanh từ 01/03/2026' },
            { task: 'Tách branding Nemark khỏi huymetv.com và các website bán tài khoản', status: 'urgent', deadline: '15/03/2026', note: 'Không gắn thương hiệu công ty lên hoạt động rủi ro' },
            { task: 'Lập HĐLĐ cho 5-6 nhân sự full-time + ký HĐLĐ bán thời gian cho 10 part-time', status: 'urgent', deadline: '31/03/2026', note: 'Không HĐLĐ → GĐ chịu trách nhiệm cá nhân nếu tai nạn LĐ' },
            { task: 'Thay đổi nội dung CK khách hàng: "Thanh toán DV [mã HĐ]" thay vì "mua TK Gemini"', status: 'urgent', deadline: '15/03/2026', note: 'Nội dung CK bị lưu trên hệ thống ngân hàng → cơ quan thuế tra được' },
        ]
    },
    {
        phase: '🟠 Giai đoạn 2: Ổn định (Tháng 4-6/2026)',
        color: 'border-orange-500 bg-orange-50',
        headerColor: 'text-orange-700',
        items: [
            { task: 'Đăng ký BHXH cho toàn bộ nhân sự (bao gồm part-time)', status: 'high', deadline: '30/04/2026', note: 'Từ 07/2025 bắt buộc. NLĐ 8% + NSDLĐ 17.5%. Truy đóng + lãi 0.03%/ngày' },
            { task: 'GĐ đăng ký đóng BHXH cá nhân (~1.850.000đ/tháng)', status: 'high', deadline: '20/03/2026', note: 'GĐ dù không hưởng lương vẫn BẮT BUỘC đóng BHXH' },
            { task: 'Kê khai thuế quý Q1/2026 (GTGT + TNCN)', status: 'high', deadline: '30/04/2026', note: 'Hạn cuối kê khai thuế quý 1' },
            { task: 'Đăng ký Bộ Công Thương cho tất cả website TMĐT', status: 'high', deadline: '30/04/2026', note: 'Website bán hàng online bắt buộc đăng ký BCT' },
            { task: 'Thiết lập bảng giá dịch vụ chính thức trên nemark.vn', status: 'medium', deadline: '30/04/2026', note: 'Cơ sở pháp lý cho việc xuất hóa đơn' },
            { task: 'Giải quyết MST chủ nhà cho thuê 10tr/tháng', status: 'medium', deadline: '30/06/2026', note: 'Không có MST → 120tr/năm không được khấu trừ thuế TNDN' },
        ]
    },
    {
        phase: '🟢 Giai đoạn 3: Phát triển (Q3-Q4/2026)',
        color: 'border-emerald-500 bg-emerald-50',
        headerColor: 'text-emerald-700',
        items: [
            { task: 'Ra mắt dòng sản phẩm "Đào tạo Vibe Coding"', status: 'growth', deadline: 'Q3/2026', note: 'Mã ngành 8560 — Hợp pháp, margin cao, scalable. Thay thế dòng game clone' },
            { task: 'Phát triển dịch vụ IT Outsourcing (website, app)', status: 'growth', deadline: 'Q3/2026', note: 'Tận dụng đội ngũ dev hiện tại, dịch vụ chính đáng' },
            { task: 'Xây dựng kênh YouTube hướng dẫn IT/Coding', status: 'growth', deadline: 'Q4/2026', note: 'Marketing content + tạo thêm doanh thu từ quảng cáo' },
            { task: 'Chuyển đổi mô hình bán TK → Reseller/Affiliate chính thức', status: 'growth', deadline: 'Q4/2026', note: 'Trở thành đại lý chính thức Google/Microsoft thay vì bán TK chợ đen' },
            { task: 'Thuê kế toán nội bộ (hoặc giám sát kế toán ngoài chặt hơn)', status: 'medium', deadline: 'Q3/2026', note: 'Hiện chỉ 1 bạn hỗ trợ giấy tờ → thiếu kiểm soát tài chính' },
        ]
    },
]

const keyPrinciples = [
    { icon: '🏦', title: 'STK Công ty = Bắt buộc', desc: 'Mọi giao dịch kinh doanh PHẢI qua Techcombank Nemark. Vi phạm: Phạt 1-3x thuế trốn.' },
    { icon: '📝', title: 'Bán DV, không bán SP', desc: 'Luôn ghi HĐ là "Dịch vụ hỗ trợ/cài đặt/cấu hình" — KHÔNG ghi "bán tài khoản/mã nguồn".' },
    { icon: '📄', title: 'HĐ + Biên bản = An toàn', desc: 'Mỗi hóa đơn nên có biên bản nghiệm thu hoặc xác nhận hoàn thành đi kèm.' },
    { icon: '🚫', title: 'Nemark ≠ Hoạt động rủi ro', desc: 'KHÔNG gắn brand Nemark lên website bán game clone, tài khoản chợ đen.' },
    { icon: '💼', title: 'HĐLĐ + BHXH = Bắt buộc', desc: 'Part-time ≥1 tháng phải có HĐLĐ + BHXH. GĐ cũng phải đóng BHXH ~1.85tr/tháng.' },
    { icon: '🎓', title: 'Đào tạo = Tương lai', desc: 'Vibe Coding, lập trình game → mã ngành 8560, hợp pháp, margin cao, thay thế game clone.' },
]

// ====================== COMPONENT ======================

export default function ConsultingPage() {
    const [copiedId, setCopiedId] = useState<string | null>(null)
    const [activeTab, setActiveTab] = useState<'invoice' | 'roadmap' | 'principles'>('invoice')

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text)
        setCopiedId(id)
        setTimeout(() => setCopiedId(null), 2000)
    }

    const riskBadge = (risk: string) => {
        if (risk === 'low') return <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">🟢 An toàn</span>
        if (risk === 'medium') return <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 font-medium">🟡 Cần lưu ý</span>
        return <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-medium">🔴 Nguy hiểm</span>
    }

    const statusBadge = (status: string) => {
        const map: Record<string, { color: string, label: string }> = {
            urgent: { color: 'bg-red-500 text-white', label: '⚡ Khẩn cấp' },
            high: { color: 'bg-orange-500 text-white', label: '📌 Ưu tiên cao' },
            medium: { color: 'bg-yellow-400 text-yellow-900', label: '📋 Trung bình' },
            growth: { color: 'bg-emerald-500 text-white', label: '🌱 Phát triển' },
        }
        const s = map[status] || map.medium
        return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.color}`}>{s.label}</span>
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50"></div>
                <div className="relative">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">📋</span>
                        <h1 className="text-3xl font-bold">Tài Liệu Giám Đốc</h1>
                    </div>
                    <p className="text-slate-300">Tham vấn chiến lược, template hóa đơn, lộ trình phát triển — NEMARK DIGITAL SOLUTIONS</p>
                    <p className="text-xs text-slate-400 mt-2">Cập nhật: 03/03/2026 | Giám đốc: Mai Tiến Đức</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-1.5 flex gap-1">
                {([
                    { id: 'invoice', label: '🧾 Template Hóa Đơn', desc: 'Copy nhanh mô tả HĐ' },
                    { id: 'roadmap', label: '🗺️ Lộ Trình Phát Triển', desc: 'Roadmap 2026' },
                    { id: 'principles', label: '⚖️ Nguyên Tắc Vàng', desc: '6 quy tắc sống còn' },
                ] as const).map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                ? 'bg-slate-900 text-white shadow-lg'
                                : 'text-slate-600 hover:bg-slate-100'
                            }`}>
                        <span className="block">{tab.label}</span>
                        <span className={`block text-xs mt-0.5 ${activeTab === tab.id ? 'text-slate-300' : 'text-slate-400'}`}>{tab.desc}</span>
                    </button>
                ))}
            </div>

            {/* =================== TAB 1: INVOICE TEMPLATES =================== */}
            {activeTab === 'invoice' && (
                <div className="space-y-6">
                    {/* Quick Warning */}
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                        <p className="font-semibold text-amber-800">💡 Nguyên tắc xuất hóa đơn</p>
                        <p className="text-sm text-amber-700 mt-1">Luôn ghi là <strong>&quot;Dịch vụ hỗ trợ/cài đặt/cấu hình&quot;</strong> — KHÔNG BAO GIỜ ghi &quot;bán tài khoản&quot; hoặc &quot;bán mã nguồn&quot;. Nội dung CK khách hàng: &quot;Thanh toán DV [mã HĐ]&quot;.</p>
                    </div>

                    {invoiceTemplates.map((cat, ci) => (
                        <div key={ci} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                                <h2 className="font-semibold text-slate-900 text-lg">{cat.category}</h2>
                                {riskBadge(cat.risk)}
                            </div>
                            <div className="divide-y divide-slate-100">
                                {cat.items.map((item, ii) => {
                                    const id = `${ci}-${ii}`
                                    return (
                                        <div key={ii} className="p-5 hover:bg-blue-50/30 transition-colors">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className="font-medium text-slate-900">{item.product}</span>
                                                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{item.price}</span>
                                                    </div>
                                                    {/* Template - copyable */}
                                                    <div className="bg-slate-900 text-green-400 p-3 rounded-lg font-mono text-sm mb-2 relative group">
                                                        <p>{item.template}</p>
                                                        <button
                                                            onClick={() => copyToClipboard(item.template, `tmpl-${id}`)}
                                                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-slate-700 hover:bg-slate-600 text-white px-2 py-1 rounded text-xs transition-all"
                                                        >
                                                            {copiedId === `tmpl-${id}` ? '✅ Đã copy!' : '📋 Copy'}
                                                        </button>
                                                    </div>
                                                    {item.detail && (
                                                        <div className="text-xs text-slate-500 bg-slate-50 p-2 rounded-lg whitespace-pre-line relative group">
                                                            {item.detail}
                                                            <button
                                                                onClick={() => copyToClipboard(`${item.template}\n${item.detail}`, `full-${id}`)}
                                                                className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-0.5 rounded text-xs transition-all"
                                                            >
                                                                {copiedId === `full-${id}` ? '✅' : 'Copy đầy đủ'}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}

                    {/* Game Warning */}
                    <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                        <div className="flex items-start gap-3">
                            <span className="text-3xl">⛔</span>
                            <div>
                                <h3 className="font-bold text-red-800 text-lg">Mã nguồn game NRO / NSO / Clone</h3>
                                <p className="text-red-700 mt-2 font-medium">KHÔNG CÓ CÁCH NÀO xuất hóa đơn hợp lệ cho dòng này.</p>
                                <p className="text-sm text-red-600 mt-1">Dù mô tả kiểu gì, bản chất sản phẩm vi phạm SHTT. Cơ quan thuế truy ngược: HĐ → website → mã nguồn game clone → hình sự.</p>
                                <div className="mt-3 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                                    <p className="font-semibold text-emerald-800">💡 Thay thế bằng:</p>
                                    <div className="bg-slate-900 text-green-400 p-2 rounded font-mono text-sm mt-2 relative group">
                                        <p>Dịch vụ đào tạo & huấn luyện lập trình game mobile (Unity/Cocos2d)</p>
                                        <button
                                            onClick={() => copyToClipboard('Dịch vụ đào tạo & huấn luyện lập trình game mobile (Unity/Cocos2d)', 'game-alt')}
                                            className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 bg-slate-700 text-white px-2 py-0.5 rounded text-xs"
                                        >
                                            {copiedId === 'game-alt' ? '✅' : '📋 Copy'}
                                        </button>
                                    </div>
                                    <p className="text-xs text-emerald-600 mt-1">Mã ngành 8560 — Hợp pháp, đúng ĐKKD, margin cao hơn bán mã nguồn</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* =================== TAB 2: ROADMAP =================== */}
            {activeTab === 'roadmap' && (
                <div className="space-y-6">
                    {roadmap.map((phase, pi) => (
                        <div key={pi} className={`rounded-xl border-l-4 border ${phase.color} overflow-hidden shadow-sm`}>
                            <div className="px-6 py-4">
                                <h2 className={`text-lg font-bold ${phase.headerColor}`}>{phase.phase}</h2>
                            </div>
                            <div className="bg-white divide-y divide-slate-100">
                                {phase.items.map((item, ii) => (
                                    <div key={ii} className="px-6 py-4 hover:bg-slate-50 transition-colors">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                                    {statusBadge(item.status)}
                                                    <h3 className="font-medium text-slate-900">{item.task}</h3>
                                                </div>
                                                <p className="text-sm text-slate-500 mt-1">{item.note}</p>
                                            </div>
                                            <div className="flex-shrink-0 text-right">
                                                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                                    📅 {item.deadline}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Visual Timeline */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">📊 Timeline Tổng Quan 2026</h2>
                        <div className="flex items-center gap-0">
                            {[
                                { month: 'T3', label: 'Gỡ game\nSTK DN\nHĐLĐ', color: 'bg-red-500', active: true },
                                { month: 'T4', label: 'BHXH\nThuế Q1\nĐK BCT', color: 'bg-orange-500', active: false },
                                { month: 'T5', label: 'Bảng giá\nDV chính thức', color: 'bg-orange-400', active: false },
                                { month: 'T6', label: 'MST thuê\nChỉnh HĐLĐ', color: 'bg-yellow-500', active: false },
                                { month: 'T7', label: 'Đào tạo\nVibe Coding', color: 'bg-emerald-500', active: false },
                                { month: 'T8', label: 'IT\nOutsource', color: 'bg-emerald-400', active: false },
                                { month: 'T9', label: 'Kế toán\nnội bộ', color: 'bg-emerald-400', active: false },
                                { month: 'T10', label: 'YouTube\nchannel', color: 'bg-blue-500', active: false },
                                { month: 'T11', label: 'Reseller\nchính thức', color: 'bg-blue-400', active: false },
                                { month: 'T12', label: 'Đánh giá\ntổng hợp', color: 'bg-purple-500', active: false },
                            ].map((m, i) => (
                                <div key={i} className="flex-1 text-center">
                                    <div className={`w-full h-2 ${m.color} ${i === 0 ? 'rounded-l-full' : ''} ${i === 9 ? 'rounded-r-full' : ''} ${m.active ? 'animate-pulse' : ''}`} />
                                    <p className={`text-xs font-bold mt-2 ${m.active ? 'text-red-600' : 'text-slate-500'}`}>{m.month}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5 whitespace-pre-line leading-tight">{m.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* =================== TAB 3: PRINCIPLES =================== */}
            {activeTab === 'principles' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {keyPrinciples.map((p, i) => (
                        <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all hover:-translate-y-1">
                            <div className="text-4xl mb-3">{p.icon}</div>
                            <h3 className="font-bold text-slate-900 text-lg mb-2">{p.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Footer */}
            <div className="bg-slate-100 rounded-xl p-4 text-center text-xs text-slate-400">
                Tài liệu nội bộ — CÔNG TY TNHH TRUYỀN THÔNG GIẢI PHÁP SỐ NEMARK — MST: cần cập nhật<br />
                Dựa trên phân tích pháp luật Việt Nam 2025-2026 | Liên hệ kế toán để cập nhật thêm
            </div>
        </div>
    )
}
