'use client'

import UniversalLeadForm from '@/components/common/forms/UniversalLeadForm'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export default function CTASection() {
    const { settings } = useSiteSettings()

    return (
        <section className="py-16 md:py-20 bg-amber-50/70">
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div data-aos="fade-right">
                        <h3 className="text-primary text-xl font-bold mb-4">Liên hệ ngay</h3>
                        <p className="text-gray-800 mb-8">Để nhận báo giá chi tiết và tư vấn miễn phí về tích hợp API, Thanh toán &amp; CRM!</p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="text-primary mt-1">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="font-semibold text-gray-800">Địa chỉ:</p>
                                    <p className="text-gray-700">Hà Nội, Việt Nam</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="text-primary mt-1">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="font-semibold text-gray-800">Email:</p>
                                    <p className="text-gray-700">{settings.supportEmail}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <span className="text-primary mt-1">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="font-semibold text-gray-800">Hotline / Zalo:</p>
                                    <p className="text-gray-700 font-bold">{settings.hotline}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div data-aos="fade-left">
                        <UniversalLeadForm
                            serviceDefault="Tích hợp thanh toán, API, CRM"
                            sourcePage="/services/api-integration"
                            variant="primary-header"
                            title="Tư Vấn Tích Hợp Miễn Phí"
                            subtitle="Phản hồi kỹ thuật trong 15 phút"
                            extraField={{
                                name: 'website',
                                label: 'Website / Hệ thống',
                                placeholder: 'Link Website hoặc hệ thống hiện tại (nếu có)',
                                type: 'text',
                            }}
                            submitLabel="ĐĂNG KÝ TƯ VẤN NGAY"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
