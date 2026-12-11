'use client'

import { useState, useEffect } from 'react'
import {
    Save,
    RefreshCw,
    Shield,
    CreditCard,
    DollarSign,
    Phone,
    Send,
    Search,
    Globe,
    CheckCircle,
    AlertCircle,
    Plus,
    Trash2,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react'

type SettingsTab = 'payment' | 'crypto' | 'contact' | 'homepage' | 'telegram' | 'smtp' | 'seo' | 'all'

const BANK_API_SEGMENT_MAP: Record<string, { segment: string; defaultName: string }> = {
    ACB: { segment: 'historyapiacb', defaultName: 'ACB (Ngân Hàng TMCP Á Châu)' },
    MB: { segment: 'historyapimbbank', defaultName: 'MBBank (Ngân Hàng Quân Đội)' },
    VCB: { segment: 'historyapivcb', defaultName: 'Vietcombank' },
    TCB: { segment: 'historyapitcb', defaultName: 'Techcombank' },
    BIDV: { segment: 'historyapibidv', defaultName: 'BIDV' },
    VPB: { segment: 'historyapivpb', defaultName: 'VPBank' },
    TPB: { segment: 'historyapitpb', defaultName: 'TPBank' },
}

function buildBankEndpoint(bankId: string, token: string): string {
    const cleanToken = (token || '').trim()
    if (!cleanToken) return ''
    const seg = BANK_API_SEGMENT_MAP[(bankId || 'ACB').toUpperCase()]?.segment || 'historyapiacb'
    return `https://api.sieuthicode.net/${seg}/${cleanToken}`
}

export default function OptionsPage() {
    const [options, setOptions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)
    const [activeTab, setActiveTab] = useState<SettingsTab>('payment')
    const [searchQuery, setSearchQuery] = useState('')
    const [showToken, setShowToken] = useState(false)
    const [showSmtpPass, setShowSmtpPass] = useState(false)
    const [testTeleLoading, setTestTeleLoading] = useState(false)
    const [testSmtpLoading, setTestSmtpLoading] = useState(false)
    const [newOptCode, setNewOptCode] = useState('')
    const [newOptValue, setNewOptValue] = useState('')
    const [newOptDesc, setNewOptDesc] = useState('')
    const [addingOption, setAddingOption] = useState(false)

    // Quick form state mapping
    const [formData, setFormData] = useState<Record<string, string>>({})

    useEffect(() => {
        fetchOptions()
    }, [])

    const fetchOptions = async () => {
        setLoading(true)
        try {
            const response = await fetch('/api/admin/options')
            const data = await response.json()
            const list = data.data || []
            setOptions(list)

            const map: Record<string, string> = {}
            for (const item of list) {
                map[item.option_code] = item.option_value
            }
            setFormData(map)
        } catch {
            notify('Lỗi khi tải danh sách cài đặt')
        } finally {
            setLoading(false)
        }
    }

    const notify = (msg: string) => {
        setSuccessMsg(msg)
        setTimeout(() => setSuccessMsg(null), 3500)
    }

    const handleFieldChange = (code: string, value: string) => {
        setFormData(prev => ({ ...prev, [code]: value }))
    }

    const handleSaveTab = async () => {
        setSaving(true)
        try {
            // Build payload from current formData
            const payload = Object.keys(formData).map(code => {
                const found = options.find(o => o.option_code === code)
                return {
                    option_code: code,
                    option_value: formData[code],
                    description: found?.description || ''
                }
            })

            const res = await fetch('/api/admin/options', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (!res.ok) throw new Error('Update failed')

            const result = await res.json()
            setOptions(result.data || [])
            notify('✅ Đã lưu toàn bộ cài đặt hệ thống thành công!')
        } catch {
            notify('❌ Lỗi khi lưu cấu hình. Vui lòng thử lại!')
        } finally {
            setSaving(false)
        }
    }

    const handleTestTelegram = async () => {
        setTestTeleLoading(true)
        try {
            const token = formData['TELEGRAM_BOT_TOKEN']
            const chatId = formData['ADMIN_TELEGRAM_ID']

            const res = await fetch('/api/admin/options/test-telegram', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, chatId }),
            })

            const data = await res.json()
            if (res.ok && data.ok) {
                notify('✅ Gửi thông báo test Telegram thành công!')
            } else {
                notify(`❌ Telegram báo lỗi: ${data.error || data.description || 'Kiểm tra lại Token & Chat ID'}`)
            }
        } catch {
            notify('❌ Không thể kết nối tới máy chủ Telegram!')
        } finally {
            setTestTeleLoading(false)
        }
    }

    const handleTestSmtp = async () => {
        setTestSmtpLoading(true)
        try {
            const res = await fetch('/api/admin/options/test-smtp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    host: formData['SMTP_HOST'],
                    port: Number(formData['SMTP_PORT'] || 465),
                    secure: (formData['SMTP_SECURE'] || 'true') === 'true',
                    user: formData['SMTP_USER'],
                    pass: formData['SMTP_PASS'],
                    fromName: formData['SMTP_FROM_NAME'],
                    fromEmail: formData['SMTP_FROM_EMAIL'],
                    to: formData['SUPPORT_EMAIL'] || formData['SMTP_USER'],
                }),
            })
            const data = await res.json()
            if (res.ok && data.ok) {
                notify(`✅ ${data.message || 'Gửi email test SMTP thành công!'}`)
            } else {
                notify(`❌ SMTP báo lỗi: ${data.error || 'Kiểm tra lại thông số Host/Port/App Password'}`)
            }
        } catch {
            notify('❌ Không thể kết nối máy chủ kiểm tra SMTP!')
        } finally {
            setTestSmtpLoading(false)
        }
    }

    const handleAddCustomOption = async (e: React.FormEvent) => {
        e.preventDefault()
        const normalizedCode = newOptCode.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '_')
        if (!normalizedCode) {
            notify('⚠️ Vui lòng nhập Mã Cài Đặt hợp lệ (A-Z, 0-9, _)!')
            return
        }

        setAddingOption(true)
        try {
            const res = await fetch('/api/admin/options', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    option_code: normalizedCode,
                    option_value: newOptValue,
                    description: newOptDesc,
                }),
            })
            if (!res.ok) throw new Error('Create failed')
            const result = await res.json()
            const list = result.data || []
            setOptions(list)
            setFormData(prev => ({ ...prev, [normalizedCode]: newOptValue }))
            setNewOptCode('')
            setNewOptValue('')
            setNewOptDesc('')
            notify(`✅ Đã thêm biến ${normalizedCode} thành công!`)
        } catch {
            notify('❌ Không thể thêm biến cấu hình mới!')
        } finally {
            setAddingOption(false)
        }
    }

    const filteredOptions = options.filter(opt =>
        opt.option_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (opt.description && opt.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-80 gap-3">
                <div className="animate-spin rounded-full h-10 w-10 border-3 border-blue-600 border-t-transparent" />
                <p className="text-sm font-semibold text-slate-500">Đang tải cấu hình hệ thống...</p>
            </div>
        )
    }

    return (
        <div className="space-y-6 max-w-6xl mx-auto">
            {/* Notification Toast */}
            {successMsg && (
                <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-sm animate-in slide-in-from-top duration-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="font-semibold">{successMsg}</span>
                </div>
            )}

            {/* Top Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
                        <span>⚙️ Cài Đặt Hệ Thống & Cổng Thanh Toán</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Cập nhật thông tin ngân hàng MBBank, VietQR, Binance USDT, PayPal, Telegram và SEO trực quan không cần sửa code.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchOptions}
                        className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                        <RefreshCw className="w-4 h-4" />
                        <span>Làm Mới</span>
                    </button>
                    <button
                        onClick={handleSaveTab}
                        disabled={saving}
                        className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-600/20 flex items-center gap-2 transition-all cursor-pointer"
                    >
                        <Save className="w-4 h-4" />
                        <span>{saving ? 'Đang lưu...' : 'LƯU TẤT CẢ'}</span>
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {[
                    { id: 'payment', label: '🏦 Ngân Hàng & VietQR', desc: 'ACB / MBBank, Tiền cọc' },
                    { id: 'crypto', label: '💎 Crypto & PayPal', desc: 'Binance USDT, PayPal' },
                    { id: 'contact', label: '📞 Liên Hệ & MXH', desc: 'Hotline, Zalo, Social' },
                    { id: 'homepage', label: '⚡ Trang Chủ & Giá', desc: 'Banner, Stats, Bảng giá' },
                    { id: 'telegram', label: '🤖 Telegram Alerts', desc: 'Bot báo giao dịch' },
                    { id: 'smtp', label: '📧 Email SMTP', desc: 'Gửi mail tự động' },
                    { id: 'seo', label: '🔍 Cấu Hình SEO', desc: 'Meta Title & Desc' },
                    { id: 'all', label: '📑 Tất Cả Biến', desc: 'Thêm & Sửa Key-Value' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as SettingsTab)}
                        className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex flex-col text-left cursor-pointer ${activeTab === tab.id
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        <span>{tab.label}</span>
                        <span className={`text-[10px] mt-0.5 font-normal ${activeTab === tab.id ? 'text-blue-100' : 'text-slate-400'}`}>
                            {tab.desc}
                        </span>
                    </button>
                ))}
            </div>

            {/* TAB 1: Ngân Hàng & VietQR */}
            {activeTab === 'payment' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-in fade-in">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-extrabold text-xs">
                            {formData['BANK_ID'] || 'ACB'}
                        </div>
                        <div>
                            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                Cấu Hình Ngân Hàng ({formData['BANK_NAME'] || 'ACB'}) &amp; VietQR Tự Động
                            </h2>
                            <p className="text-xs text-slate-500">
                                Tích hợp API SieuthiCode tự động kiểm tra biến động số dư theo nội dung chuyển khoản
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Ngân Hàng Thụ Hưởng (BANK_ID)
                            </label>
                            <select
                                value={formData['BANK_ID'] || 'ACB'}
                                onChange={(e) => {
                                    const nextId = e.target.value
                                    handleFieldChange('BANK_ID', nextId)
                                    const meta = BANK_API_SEGMENT_MAP[nextId]
                                    if (meta) handleFieldChange('BANK_NAME', meta.defaultName)
                                    if (formData['BANK_API_TOKEN']) {
                                        handleFieldChange('BANK_API_URL', buildBankEndpoint(nextId, formData['BANK_API_TOKEN']))
                                    }
                                }}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="ACB">ACB - Ngân Hàng TMCP Á Châu</option>
                                <option value="MB">MB - MBBank (Quân Đội)</option>
                                <option value="VCB">VCB - Vietcombank</option>
                                <option value="TCB">TCB - Techcombank</option>
                                <option value="BIDV">BIDV - Đầu tư &amp; Phát triển</option>
                                <option value="VPB">VPB - VPBank</option>
                                <option value="TPB">TPB - TPBank</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tên Ngân Hàng Hiển Thị
                            </label>
                            <input
                                type="text"
                                value={formData['BANK_NAME'] || ''}
                                onChange={(e) => handleFieldChange('BANK_NAME', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="ACB (Ngân Hàng TMCP Á Châu)"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Số Tài Khoản Ngân Hàng
                            </label>
                            <input
                                type="text"
                                value={formData['BANK_ACCOUNT_NO'] || ''}
                                onChange={(e) => handleFieldChange('BANK_ACCOUNT_NO', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold text-blue-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="24488671"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tên Chủ Tài Khoản (Không dấu)
                            </label>
                            <input
                                type="text"
                                value={formData['BANK_ACCOUNT_NAME'] || ''}
                                onChange={(e) => handleFieldChange('BANK_ACCOUNT_NAME', e.target.value.toUpperCase())}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold uppercase text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="MAI XUAN ANH"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tỷ Giá Quy Đổi (USD sang VND)
                            </label>
                            <input
                                type="number"
                                value={formData['VND_EXCHANGE_RATE'] || '25400'}
                                onChange={(e) => handleFieldChange('VND_EXCHANGE_RATE', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="25400"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tiền Đặt Cọc Giữ Mẫu Mặc Định (VNĐ)
                            </label>
                            <input
                                type="number"
                                value={formData['DEPOSIT_AMOUNT'] || '100000'}
                                onChange={(e) => handleFieldChange('DEPOSIT_AMOUNT', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-emerald-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="100000"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-xs font-bold text-slate-700 uppercase">
                                    Token API SieuthiCode ({formData['BANK_ID'] || 'ACB'})
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setShowToken(!showToken)}
                                    className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                                >
                                    {showToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                    <span>{showToken ? 'Ẩn token' : 'Xem token'}</span>
                                </button>
                            </div>
                            <input
                                type={showToken ? 'text' : 'password'}
                                value={formData['BANK_API_TOKEN'] || ''}
                                onChange={(e) => {
                                    handleFieldChange('BANK_API_TOKEN', e.target.value)
                                    handleFieldChange('BANK_API_URL', buildBankEndpoint(formData['BANK_ID'] || 'ACB', e.target.value))
                                }}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="ec4f8aeb9d87bc0ffa48f709365313d1"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Endpoint API Lịch Sử Giao Dịch
                            </label>
                            <input
                                type="text"
                                value={formData['BANK_API_URL'] || ''}
                                onChange={(e) => handleFieldChange('BANK_API_URL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="https://api.sieuthicode.net/historyapiacb/..."
                            />
                        </div>
                    </div>

                    {/* Live VietQR Preview Box */}
                    <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-6 bg-slate-50 p-6 rounded-2xl">
                        <img
                            src={`https://img.vietqr.io/image/${formData['BANK_ID'] || 'ACB'}-${formData['BANK_ACCOUNT_NO'] || '24488671'}-compact2.png?amount=${Number(formData['DEPOSIT_AMOUNT']) || 100000}&addInfo=DEMO123&accountName=${encodeURIComponent(formData['BANK_ACCOUNT_NAME'] || 'MAI XUAN ANH')}`}
                            alt="VietQR Preview"
                            className="w-40 h-auto rounded-xl shadow-md border border-slate-200 bg-white"
                        />
                        <div className="space-y-1.5 text-xs text-slate-600">
                            <div className="font-bold text-slate-900 text-sm">Xem trước mã VietQR động</div>
                            <div>• Ngân hàng: <strong>{formData['BANK_ID'] || 'ACB'}</strong> ({formData['BANK_NAME'] || 'ACB'})</div>
                            <div>• STK: <strong>{formData['BANK_ACCOUNT_NO'] || '24488671'}</strong></div>
                            <div>• Chủ TK: <strong>{formData['BANK_ACCOUNT_NAME'] || 'MAI XUAN ANH'}</strong></div>
                            <p className="text-slate-400 pt-1">Mã QR trên web client sẽ tự động tạo theo đúng thông tin bạn vừa cấu hình.</p>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 2: Crypto & PayPal */}
            {activeTab === 'crypto' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-in fade-in">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                            USDT
                        </div>
                        <div>
                            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                Cấu Hình Tiền Mã Hóa (Binance USDT) & PayPal Quốc Tế
                            </h2>
                            <p className="text-xs text-slate-500">
                                Nhận thanh toán tiền mã hóa và thẻ quốc tế cho khách hàng toàn cầu
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Địa Chỉ Ví Binance USDT (TRC20)
                            </label>
                            <input
                                type="text"
                                value={formData['BINANCE_USDT_ADDRESS'] || ''}
                                onChange={(e) => handleFieldChange('BINANCE_USDT_ADDRESS', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold text-amber-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="TYyTFMozHeEbHoj1uHUh5NYUC95nhFLnp8"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Mạng Lưới Blockchain
                            </label>
                            <input
                                type="text"
                                value={formData['BINANCE_NETWORK'] || 'TRX Tron (TRC20)'}
                                onChange={(e) => handleFieldChange('BINANCE_NETWORK', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="TRX Tron (TRC20)"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Email Tài Khoản PayPal Nhận Tiền
                            </label>
                            <input
                                type="email"
                                value={formData['PAYPAL_RECEIVER_EMAIL'] || ''}
                                onChange={(e) => handleFieldChange('PAYPAL_RECEIVER_EMAIL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-blue-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="mtienduc@gmail.com"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 3: Contact & Branding */}
            {activeTab === 'contact' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-in fade-in">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                            📞
                        </div>
                        <div>
                            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                Thông Tin Liên Hệ & Thương Hiệu
                            </h2>
                            <p className="text-xs text-slate-500">
                                Xuất hiện trên Header, Footer, trang Liên Hệ và các thông báo của hệ thống
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tên Thương Hiệu / Doanh Nghiệp
                            </label>
                            <input
                                type="text"
                                value={formData['COMPANY_NAME'] || ''}
                                onChange={(e) => handleFieldChange('COMPANY_NAME', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Nemark Digital Solutions"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Hotline Tư Vấn (24/7)
                            </label>
                            <input
                                type="text"
                                value={formData['HOTLINE'] || ''}
                                onChange={(e) => handleFieldChange('HOTLINE', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="0566 229 321"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Số Điện Thoại Zalo
                            </label>
                            <input
                                type="text"
                                value={formData['ZALO_PHONE'] || ''}
                                onChange={(e) => handleFieldChange('ZALO_PHONE', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="0566 229 321"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Email Tiếp Nhận Hỗ Trợ
                            </label>
                            <input
                                type="email"
                                value={formData['SUPPORT_EMAIL'] || ''}
                                onChange={(e) => handleFieldChange('SUPPORT_EMAIL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="support@nemarkdigital.com"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Telegram Username / Bot Nhận Lead
                            </label>
                            <input
                                type="text"
                                value={formData['TELEGRAM_BOT_USERNAME'] || ''}
                                onChange={(e) => handleFieldChange('TELEGRAM_BOT_USERNAME', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="@cloudfy07"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Link Fanpage Facebook
                            </label>
                            <input
                                type="url"
                                value={formData['FACEBOOK_URL'] || ''}
                                onChange={(e) => handleFieldChange('FACEBOOK_URL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="https://www.facebook.com/..."
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Link Kênh TikTok
                            </label>
                            <input
                                type="url"
                                value={formData['TIKTOK_URL'] || ''}
                                onChange={(e) => handleFieldChange('TIKTOK_URL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="https://www.tiktok.com/@..."
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Link Kênh YouTube
                            </label>
                            <input
                                type="url"
                                value={formData['YOUTUBE_URL'] || ''}
                                onChange={(e) => handleFieldChange('YOUTUBE_URL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="https://www.youtube.com/@..."
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 3.5: Homepage, Promo Banner, Stats & Pricing */}
            {activeTab === 'homepage' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8 animate-in fade-in">
                    {/* Promo Banner */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <div>
                                <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                    Thanh Ưu Đãi Đầu Trang & Module Khóa Học
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Cập nhật nội dung khuyến mãi và bật/tắt module trực tiếp không cần sửa code
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                    Hiển Thị Promo Banner
                                </label>
                                <select
                                    value={formData['PROMO_BANNER_ENABLED'] || 'true'}
                                    onChange={(e) => handleFieldChange('PROMO_BANNER_ENABLED', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                >
                                    <option value="true">Bật (true)</option>
                                    <option value="false">Tắt (false)</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                    Nội Dung Thanh Ưu Đãi
                                </label>
                                <input
                                    type="text"
                                    value={formData['PROMO_BANNER_TEXT'] || ''}
                                    onChange={(e) => handleFieldChange('PROMO_BANNER_TEXT', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="Ưu đãi tháng này: Tặng Domain + Hosting 1 năm..."
                                />
                            </div>
                        </div>

                        <div className="max-w-xs">
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Bật Module Khóa Học LMS (/courses)
                            </label>
                            <select
                                value={formData['ENABLE_COURSES_MODULE'] || 'false'}
                                onChange={(e) => handleFieldChange('ENABLE_COURSES_MODULE', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="false">Tắt (Hiển thị trang Đăng ký chờ)</option>
                                <option value="true">Bật (Yêu cầu cấu hình Supabase LMS)</option>
                            </select>
                        </div>
                    </div>

                    {/* Homepage Stats */}
                    <div className="space-y-4">
                        <h3 className="font-extrabold text-sm text-slate-900 uppercase border-b border-slate-100 pb-2">
                            Số Liệu Năng Lực Hiển Thị Trang Chủ & Dự Án
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[
                                { code: 'STATS_CLIENTS', label: 'Khách hàng tin dùng', ph: '16,868+' },
                                { code: 'STATS_WEBSITES', label: 'Website / App triển khai', ph: '860+' },
                                { code: 'STATS_EXPERIENCE', label: 'Năm kinh nghiệm', ph: '6+' },
                                { code: 'STATS_VPS', label: 'VPS / Proxy vận hành', ph: '5,000+' },
                                { code: 'STATS_SYSTEMS', label: 'Hệ thống doanh nghiệp', ph: '500+' },
                                { code: 'STATS_SATISFACTION', label: 'Tỷ lệ hài lòng', ph: '98%' },
                            ].map((item) => (
                                <div key={item.code}>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                        {item.label}
                                    </label>
                                    <input
                                        type="text"
                                        value={formData[item.code] || ''}
                                        onChange={(e) => handleFieldChange(item.code, e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-blue-700 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder={item.ph}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3-Tier Pricing */}
                    <div className="space-y-4">
                        <h3 className="font-extrabold text-sm text-slate-900 uppercase border-b border-slate-100 pb-2">
                            Bảng Giá 3 Gói Tham Khảo (/mau-website & Quick Quote)
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                    Gói 1: Triển khai nhanh theo mẫu
                                </label>
                                <input
                                    type="text"
                                    value={formData['PRICING_QUICK_START'] || ''}
                                    onChange={(e) => handleFieldChange('PRICING_QUICK_START', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="3.900.000 ₫"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                    Gói 2: Thiết kế may đo theo yêu cầu
                                </label>
                                <input
                                    type="text"
                                    value={formData['PRICING_CUSTOM'] || ''}
                                    onChange={(e) => handleFieldChange('PRICING_CUSTOM', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="8.900.000 ₫"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                    Gói 3: Bàn giao Full Source Code
                                </label>
                                <input
                                    type="text"
                                    value={formData['PRICING_SOURCE'] || ''}
                                    onChange={(e) => handleFieldChange('PRICING_SOURCE', e.target.value)}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="1.990.000 ₫"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 4: Telegram Alerts */}
            {activeTab === 'telegram' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-in fade-in">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                            ✈️
                        </div>
                        <div>
                            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                Cấu Hình Thông Báo Tức Thì Qua Telegram Bot
                            </h2>
                            <p className="text-xs text-slate-500">
                                Nhận tin nhắn tức thì khi có khách hàng điền form tư vấn hoặc chuyển khoản thành công
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Telegram Bot Token
                            </label>
                            <input
                                type="text"
                                value={formData['TELEGRAM_BOT_TOKEN'] || ''}
                                onChange={(e) => handleFieldChange('TELEGRAM_BOT_TOKEN', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="8929035292:AAGWiwOjJTPyghOus6INw5xtqQ-VLdodCDw"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Admin Telegram Chat ID
                            </label>
                            <input
                                type="text"
                                value={formData['ADMIN_TELEGRAM_ID'] || ''}
                                onChange={(e) => handleFieldChange('ADMIN_TELEGRAM_ID', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="8285750955"
                            />
                        </div>
                    </div>

                    <div className="pt-2 flex items-center gap-3">
                        <button
                            onClick={handleTestTelegram}
                            disabled={testTeleLoading}
                            className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-sky-500/20 flex items-center gap-2 cursor-pointer transition-all"
                        >
                            <Send className="w-4 h-4" />
                            <span>{testTeleLoading ? 'Đang gửi test...' : 'Gửi Tin Nhắn Thử Nghiệm'}</span>
                        </button>
                        <span className="text-xs text-slate-500">Kiểm tra kết nối tới Telegram của bạn</span>
                    </div>
                </div>
            )}

            {/* TAB 4.5: Email SMTP */}
            {activeTab === 'smtp' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-in fade-in">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                            📧
                        </div>
                        <div>
                            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                Cấu Hình Email SMTP (Gửi Mail Xác Nhận &amp; Báo Đơn Tự Động)
                            </h2>
                            <p className="text-xs text-slate-500">
                                Hỗ trợ Gmail (smtp.gmail.com + App Password) hoặc Email tên miền riêng
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Trạng Thái Gửi Mail Tự Động
                            </label>
                            <select
                                value={formData['SMTP_ENABLED'] || 'false'}
                                onChange={(e) => handleFieldChange('SMTP_ENABLED', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="false">Tắt (false)</option>
                                <option value="true">Bật (true)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Máy Chủ SMTP (Host)
                            </label>
                            <input
                                type="text"
                                value={formData['SMTP_HOST'] || ''}
                                onChange={(e) => handleFieldChange('SMTP_HOST', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="smtp.gmail.com"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Cổng SMTP (Port)
                            </label>
                            <input
                                type="number"
                                value={formData['SMTP_PORT'] || '465'}
                                onChange={(e) => {
                                    handleFieldChange('SMTP_PORT', e.target.value)
                                    handleFieldChange('SMTP_SECURE', e.target.value === '465' ? 'true' : 'false')
                                }}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="465"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Giao Thức SSL (Port 465 = true)
                            </label>
                            <select
                                value={formData['SMTP_SECURE'] || 'true'}
                                onChange={(e) => handleFieldChange('SMTP_SECURE', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="true">SSL/TLS (true)</option>
                                <option value="false">STARTTLS Port 587 (false)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tài Khoản SMTP (Email đăng nhập)
                            </label>
                            <input
                                type="email"
                                value={formData['SMTP_USER'] || ''}
                                onChange={(e) => handleFieldChange('SMTP_USER', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="support@nemarkdigital.com"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-xs font-bold text-slate-700 uppercase">
                                    Mật Khẩu SMTP / Gmail App Password
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setShowSmtpPass(!showSmtpPass)}
                                    className="text-xs text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                                >
                                    {showSmtpPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                    <span>{showSmtpPass ? 'Ẩn' : 'Xem'}</span>
                                </button>
                            </div>
                            <input
                                type={showSmtpPass ? 'text' : 'password'}
                                value={formData['SMTP_PASS'] || ''}
                                onChange={(e) => handleFieldChange('SMTP_PASS', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="xxxx xxxx xxxx xxxx"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tên Người Gửi Hiển Thị
                            </label>
                            <input
                                type="text"
                                value={formData['SMTP_FROM_NAME'] || ''}
                                onChange={(e) => handleFieldChange('SMTP_FROM_NAME', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Nemark Digital Solutions"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Email Người Gửi (From Address)
                            </label>
                            <input
                                type="email"
                                value={formData['SMTP_FROM_EMAIL'] || ''}
                                onChange={(e) => handleFieldChange('SMTP_FROM_EMAIL', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="support@nemarkdigital.com"
                            />
                        </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={handleTestSmtp}
                            disabled={testSmtpLoading}
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all"
                        >
                            <Send className="w-4 h-4" />
                            <span>{testSmtpLoading ? 'Đang gửi Email Test...' : 'Lưu & Gửi Email Test SMTP'}</span>
                        </button>
                        <span className="text-xs text-slate-500">
                            Nhấn Lưu Thay Đổi ở góc trên sau khi điền thông số SMTP để lưu vĩnh viễn vào MySQL.
                        </span>
                    </div>
                </div>
            )}

            {/* TAB 5: SEO */}
            {activeTab === 'seo' && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-in fade-in">
                    <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                            🔍
                        </div>
                        <div>
                            <h2 className="font-extrabold text-base sm:text-lg text-slate-900">
                                Cấu Hình SEO & Tối Ưu Tìm Kiếm Google
                            </h2>
                            <p className="text-xs text-slate-500">
                                Thẻ Meta Title & Meta Description mặc định cho toàn trang web
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Tiêu Đề Trang Chủ (Meta Title)
                            </label>
                            <input
                                type="text"
                                value={formData['SITE_TITLE'] || ''}
                                onChange={(e) => handleFieldChange('SITE_TITLE', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Nemark - Thiết Kế Website & Giải Pháp Công Nghệ Số"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">
                                Mô Tả Trang (Meta Description)
                            </label>
                            <textarea
                                rows={3}
                                value={formData['SITE_DESCRIPTION'] || ''}
                                onChange={(e) => handleFieldChange('SITE_DESCRIPTION', e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, nâng tầm thương hiệu doanh nghiệp"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 6: All Raw Key-Value Table */}
            {activeTab === 'all' && (
                <div className="space-y-4 animate-in fade-in">
                    {/* Add new custom option */}
                    <form
                        onSubmit={handleAddCustomOption}
                        className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                    >
                        <div className="sm:col-span-3">
                            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                                Mã biến mới (KEY)
                            </label>
                            <input
                                type="text"
                                value={newOptCode}
                                onChange={(e) => setNewOptCode(e.target.value)}
                                placeholder="VD: ZALO_OA_URL"
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div className="sm:col-span-4">
                            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                                Giá trị (Value)
                            </label>
                            <input
                                type="text"
                                value={newOptValue}
                                onChange={(e) => setNewOptValue(e.target.value)}
                                placeholder="Giá trị biến..."
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div className="sm:col-span-3">
                            <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                                Mô tả
                            </label>
                            <input
                                type="text"
                                value={newOptDesc}
                                onChange={(e) => setNewOptDesc(e.target.value)}
                                placeholder="Ghi chú chức năng..."
                                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                disabled={addingOption}
                                className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                <span>{addingOption ? 'Đang thêm...' : 'Thêm biến'}</span>
                            </button>
                        </div>
                    </form>

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="relative flex-1 max-w-md">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Tìm mã cài đặt..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                            />
                        </div>
                        <div className="text-xs text-slate-500 font-semibold">
                            Tổng số {filteredOptions.length} biến cài đặt
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-slate-50 text-slate-500 uppercase text-[11px] font-bold border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-3.5">Mã Cài Đặt (Key)</th>
                                    <th className="px-6 py-3.5">Giá Trị (Value)</th>
                                    <th className="px-6 py-3.5">Mô Tả</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredOptions.map((opt) => (
                                    <tr key={opt.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 font-mono font-bold text-blue-600">
                                            {opt.option_code}
                                        </td>
                                        <td className="px-6 py-4">
                                            <input
                                                type="text"
                                                value={formData[opt.option_code] ?? opt.option_value}
                                                onChange={(e) => handleFieldChange(opt.option_code, e.target.value)}
                                                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </td>
                                        <td className="px-6 py-4 text-xs text-slate-500">
                                            {opt.description}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    </div>
                </div>
            )}
        </div>
    )
}
