'use client'

import Image from 'next/image'
import UniversalLeadForm from '@/components/common/forms/UniversalLeadForm'

export default function ContactFormSection() {
    return (
        <section className="py-10 lg:py-14 bg-gradient-to-b from-white to-accent/10 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="order-2 lg:order-1" data-aos="fade-right">
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl blur-xl pointer-events-none"></div>
                            <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&q=80"
                                    alt="Free Consultation"
                                    width={600}
                                    height={500}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-lg animate-float hidden lg:block">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                        <span className="material-icons text-white text-lg">check</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-black">Miễn phí</div>
                                        <div className="text-xs text-black/70">100% tư vấn lộ trình</div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg animate-float hidden lg:block">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                                        <span className="material-icons text-white text-lg">schedule</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-black">Phản hồi nhanh</div>
                                        <div className="text-xs text-black/70">Trong 15 phút</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2" data-aos="fade-left">
                        <UniversalLeadForm
                            serviceDefault="Giải pháp công nghệ cho Startup"
                            sourcePage="/solutions/startup"
                            variant="clean"
                            title="TƯ VẤN GIẢI PHÁP MIỄN PHÍ"
                            subtitle="Điền thông tin, chuyên gia Startup của Nemark sẽ liên hệ trong 15 phút!"
                            extraField={{
                                name: 'field',
                                label: 'Lĩnh vực Startup',
                                placeholder: 'Lĩnh vực hoạt động (F&B, SaaS, EdTech, TMĐT...) *',
                                required: true,
                            }}
                            showMessage={true}
                            submitLabel="NHẬN LỘ TRÌNH MVP NGAY"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
