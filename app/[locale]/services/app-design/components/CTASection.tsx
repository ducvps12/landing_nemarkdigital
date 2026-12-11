'use client'

import UniversalLeadForm from '@/components/common/forms/UniversalLeadForm'

export default function CTASection() {
    return (
        <section className="py-16 lg:py-24 bg-primary relative overflow-hidden" id="contact">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div data-aos="fade-right">
                        <UniversalLeadForm
                            serviceDefault="Thiết kế App Mobile"
                            sourcePage="/services/app-design"
                            variant="amber"
                            title="ĐĂNG KÝ TƯ VẤN"
                            subtitle="NHẬN NGAY BÁO GIÁ & DEMO APP ƯU ĐÃI"
                            showEmail={true}
                            requireEmail={false}
                            showMessage={true}
                            submitLabel="ĐĂNG KÝ TƯ VẤN NGAY"
                        />
                    </div>

                    <div className="flex justify-center items-center" data-aos="fade-left">
                        <div className="relative">
                            <img
                                src="/images/app-mockup.png"
                                alt="App Ưu đãi"
                                className="w-[300px] md:w-[400px] lg:w-[450px] h-auto drop-shadow-2xl rounded-[2.5rem]"
                            />
                            <div className="hidden sm:flex absolute -bottom-4 -left-4 w-16 h-16 bg-amber-400 rounded-full items-center justify-center shadow-lg">
                                <span className="text-2xl">💰</span>
                            </div>
                            <div className="hidden sm:flex absolute -top-4 -right-4 w-12 h-12 bg-rose-500 rounded-full items-center justify-center shadow-lg">
                                <span className="text-xl text-white font-bold">%</span>
                            </div>
                            <div className="hidden sm:flex absolute bottom-1/4 -right-6 w-14 h-14 bg-emerald-500 rounded-full items-center justify-center shadow-lg">
                                <span className="text-xl">🎁</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
