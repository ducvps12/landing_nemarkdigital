'use client'

import PolicyLayout from '@/components/common/policy/PolicyLayout'
import { useState } from 'react'
import { Check, Copy, ShieldCheck } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export default function PaymentPolicyPage() {
    const { settings } = useSiteSettings()
    const [copiedField, setCopiedField] = useState<string | null>(null)

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text)
        setCopiedField(field)
        setTimeout(() => setCopiedField(null), 2500)
    }

    const highlights = [
        {
            icon: 'account_balance',
            title: `Chuyển khoản VietQR (${settings.bankId})`,
            description: `Quét mã VietQR 24/7 tự động xác nhận qua ngân hàng ${settings.bankName}`,
        },
        {
            icon: 'currency_bitcoin',
            title: 'Tiền mã hóa Binance USDT',
            description: `Hỗ trợ thanh toán USDT mạng ${settings.binanceNetwork} tiện lợi cho đối tác toàn cầu`,
        },
        {
            icon: 'public',
            title: 'Thanh toán quốc tế PayPal',
            description: 'Hỗ trợ PayPal, Wise cho khách hàng và doanh nghiệp nước ngoài',
        },
    ]

    const processSteps = [
        {
            title: 'Gửi yêu cầu hoàn tiền',
            description: `Khách hàng gửi yêu cầu qua email ${settings.supportEmail} hoặc hotline ${settings.hotline}`,
        },
        {
            title: 'Xác nhận & đánh giá',
            description: 'Nemark xác nhận và đánh giá yêu cầu trong vòng 2 ngày làm việc',
        },
        {
            title: 'Thông báo kết quả',
            description: 'Thông báo kết quả và mức hoàn tiền (nếu đủ điều kiện)',
        },
        {
            title: 'Thực hiện hoàn tiền',
            description: 'Hoàn tiền trong vòng 7-14 ngày làm việc qua chuyển khoản ngân hàng',
        },
    ]

    const bankQrUrl = `https://img.vietqr.io/image/${settings.bankId}-${settings.bankAccountNo}-compact2.png?accountName=${encodeURIComponent(settings.bankAccountName)}`

    return (
        <PolicyLayout
            title="Chính Sách Thanh Toán & Tài Khoản Giao Dịch"
            subtitle={`Thông tin tài khoản chính thức, quy định thanh toán và chính sách hoàn tiền minh bạch của ${settings.companyName}`}
            icon="payments"
            lastUpdated="25/11/2026"
            highlights={highlights}
            processSteps={processSteps}
        >
            <h2>1. Thông Tin Tài Khoản Thanh Toán Chính Thức</h2>
            <p>
                Để đảm bảo an toàn tuyệt đối cho mọi giao dịch, quý khách vui lòng chỉ thực hiện thanh toán vào các tài khoản và ví điện tử chính thức được niêm yết trực tiếp từ hệ thống dưới đây:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
                {/* Bank Card */}
                <div className="bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 border-2 border-blue-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all">
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2.5">
                            <span className="px-3 py-1 bg-blue-600 text-white font-extrabold text-xs rounded-lg tracking-wider">
                                {settings.bankId}
                            </span>
                            <span className="text-xs text-slate-500 font-semibold">{settings.bankName}</span>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> Xác thực chính chủ
                        </span>
                    </div>

                    <div className="space-y-3 text-sm">
                        <div>
                            <div className="text-xs text-slate-500 font-medium">Chủ tài khoản:</div>
                            <div className="text-base font-extrabold text-slate-900 tracking-wide uppercase">
                                {settings.bankAccountName}
                            </div>
                        </div>

                        <div>
                            <div className="text-xs text-slate-500 font-medium">Số tài khoản:</div>
                            <div className="flex items-center justify-between gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 mt-1">
                                <span className="font-mono font-extrabold text-lg text-blue-700 tracking-wider">
                                    {settings.bankAccountNo}
                                </span>
                                <button
                                    onClick={() => copyToClipboard(settings.bankAccountNo, 'bank')}
                                    className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                                    title="Sao chép số tài khoản"
                                >
                                    {copiedField === 'bank' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="pt-2 text-center">
                            <img
                                src={bankQrUrl}
                                alt={`VietQR ${settings.bankId} ${settings.bankAccountNo}`}
                                className="w-48 h-auto mx-auto rounded-xl border border-slate-200 shadow-sm block"
                            />
                            <div className="text-[11px] text-slate-500 mt-2 font-medium">
                                Quét mã bằng ứng dụng ngân hàng bất kỳ để chuyển khoản 24/7
                            </div>
                        </div>
                    </div>
                </div>

                {/* Binance & PayPal Cards */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-amber-50/60 via-white to-yellow-50/40 border border-amber-200 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="px-3 py-1 bg-amber-500 text-slate-950 font-extrabold text-xs rounded-lg">
                                BINANCE USDT
                            </span>
                            <span className="text-xs text-amber-800 font-bold bg-amber-100 px-2 py-0.5 rounded">
                                Mạng: {settings.binanceNetwork}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="text-xs text-slate-500 font-medium">Địa chỉ ví nhận USDT:</div>
                            <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                                <span className="font-mono text-xs text-slate-800 break-all font-semibold select-all">
                                    {settings.binanceUsdtAddress}
                                </span>
                                <button
                                    onClick={() => copyToClipboard(settings.binanceUsdtAddress, 'usdt')}
                                    className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer shrink-0"
                                    title="Sao chép địa chỉ ví"
                                >
                                    {copiedField === 'usdt' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-sky-50/60 via-white to-blue-50/40 border border-sky-200 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="px-3 py-1 bg-blue-700 text-white font-extrabold text-xs rounded-lg">
                                PAYPAL QUỐC TẾ
                            </span>
                            <span className="text-xs text-slate-500 font-semibold">USD / EUR</span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="text-xs text-slate-500 font-medium">Email tài khoản PayPal:</div>
                            <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                                <span className="font-mono font-bold text-sm text-slate-800 break-all">
                                    {settings.paypalReceiverEmail}
                                </span>
                                <button
                                    onClick={() => copyToClipboard(settings.paypalReceiverEmail, 'paypal')}
                                    className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer shrink-0"
                                    title="Sao chép email"
                                >
                                    {copiedField === 'paypal' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <h2>2. Quy định thanh toán theo loại dịch vụ</h2>
            <table>
                <thead>
                    <tr>
                        <th>Loại dịch vụ</th>
                        <th>Đặt cọc</th>
                        <th>Thanh toán cuối</th>
                        <th>Ghi chú</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Thiết kế Website</td>
                        <td>50%</td>
                        <td>50% khi bàn giao</td>
                        <td>Có thể chia 3 đợt cho dự án lớn</td>
                    </tr>
                    <tr>
                        <td>Thiết kế App</td>
                        <td>40%</td>
                        <td>30% + 30%</td>
                        <td>Theo milestone dự án</td>
                    </tr>
                    <tr>
                        <td>SEO &amp; Marketing</td>
                        <td>100%</td>
                        <td>Thanh toán theo tháng</td>
                        <td>Thanh toán đầu mỗi tháng</td>
                    </tr>
                    <tr>
                        <td>Domain, Hosting, VPS</td>
                        <td>100%</td>
                        <td>—</td>
                        <td>Thanh toán trước khi kích hoạt</td>
                    </tr>
                    <tr>
                        <td>Bảo trì &amp; Nâng cấp</td>
                        <td>50-100%</td>
                        <td>Theo thỏa thuận</td>
                        <td>Tùy quy mô công việc</td>
                    </tr>
                </tbody>
            </table>

            <h2>3. Chính sách hoàn tiền</h2>
            <h3>a) Điều kiện được hoàn tiền</h3>
            <ul>
                <li>Nemark không thể cung cấp dịch vụ đã cam kết trong hợp đồng</li>
                <li>Chất lượng dịch vụ không đạt yêu cầu đã thỏa thuận sau 2 lần chỉnh sửa</li>
                <li>Khách hàng hủy dịch vụ <strong>trong vòng 3 ngày</strong> kể từ ngày ký hợp đồng và Nemark <strong>chưa triển khai</strong> công việc</li>
                <li>Lỗi kỹ thuật từ phía Nemark gây gián đoạn dịch vụ nghiêm trọng</li>
            </ul>

            <h3>b) Trường hợp không hoàn tiền</h3>
            <ul>
                <li>Khách hàng tự ý hủy dịch vụ khi Nemark đã triển khai công việc</li>
                <li>Phí domain, hosting, VPS đã kích hoạt (do đây là dịch vụ của bên thứ ba)</li>
                <li>Khách hàng thay đổi yêu cầu vượt quá phạm vi hợp đồng ban đầu</li>
                <li>Nghiệp vụ SEO, marketing đã triển khai</li>
            </ul>

            <h2>4. Liên hệ hỗ trợ thanh toán</h2>
            <ul>
                <li><strong>Email:</strong> {settings.supportEmail}</li>
                <li><strong>Hotline / Zalo:</strong> {settings.hotline}</li>
                <li><strong>Telegram:</strong> {settings.telegramBotUsername}</li>
            </ul>
        </PolicyLayout>
    )
}
