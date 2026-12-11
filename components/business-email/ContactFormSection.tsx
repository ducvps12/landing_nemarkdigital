'use client';

import UniversalLeadForm from '@/components/common/forms/UniversalLeadForm'

export default function ContactFormSection() {
    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-slate-800"></div>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" data-aos="fade-up">
                <UniversalLeadForm
                    serviceDefault="Email Doanh Nghiệp Theo Tên Miền"
                    sourcePage="/services/business-email"
                    variant="enterprise"
                    title="Đăng ký Tư Vấn & Báo Giá"
                    subtitle="Email Doanh Nghiệp Theo Tên Miền - Đội ngũ chuyên gia sẽ liên hệ lại trong vòng 15 phút"
                    showEmail={true}
                    requireEmail={false}
                    extraField={{
                        name: 'domain',
                        label: 'Tên miền Website',
                        placeholder: 'Tên miền Website (VD: congty.vn)',
                        required: true,
                    }}
                    selectField={{
                        name: 'userCount',
                        label: 'Số lượng nhân viên cần sử dụng',
                        options: ['Dưới 10 người', '10 - 50 người', '50 - 200 người', 'Trên 200 người'],
                    }}
                    submitLabel="ĐĂNG KÝ NGAY"
                    showTermsNote={true}
                />
            </div>
        </section>
    )
}
