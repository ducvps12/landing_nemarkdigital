'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import CTAWithForm from '@/components/common/cta/CTAWithForm'
import AOS from 'aos'
import Image from 'next/image'

interface JobPosition {
    id: number
    title: string
    department: string
    location: string
    type: string
    salary: string
    description: string
    requirements: string[]
    benefits: string[]
}

const jobPositions: JobPosition[] = [
    {
        id: 1,
        title: 'Nhân Viên Kinh Doanh (Sale)',
        department: 'Kinh doanh',
        location: 'Hà Nội',
        type: 'Full-time',
        salary: '8-15 triệu + Hoa hồng',
        description: 'Tìm kiếm nhân viên kinh doanh năng động, chủ động tìm kiếm khách hàng, tư vấn dịch vụ thiết kế website, app, giải pháp công nghệ cho doanh nghiệp. Thu nhập không giới hạn theo năng lực.',
        requirements: [
            'Không yêu cầu kinh nghiệm, ưu tiên có kinh nghiệm sale B2B',
            'Kỹ năng giao tiếp, thuyết phục tốt',
            'Chủ động, chịu áp lực KPI',
            'Sử dụng thành thạo mạng xã hội (Facebook, Zalo, LinkedIn)',
            'Có laptop/điện thoại cá nhân để làm việc'
        ],
        benefits: [
            'Lương cứng + hoa hồng hấp dẫn (5-15% giá trị hợp đồng)',
            'Không giới hạn thu nhập, top sale nhận thưởng nóng',
            'Đào tạo sản phẩm và kỹ năng bán hàng miễn phí',
            'Làm việc linh hoạt, có thể remote',
            'Cơ hội lên trưởng nhóm kinh doanh nhanh'
        ]
    },
    {
        id: 2,
        title: 'Lập Trình Viên Java Game (NRO / Game Mobile)',
        department: 'Phát triển Game',
        location: 'Remote',
        type: 'Full-time / Part-time',
        salary: '10-25 triệu',
        description: 'Tuyển lập trình viên Java có kinh nghiệm phát triển game mobile dạng NRO (Ngọc Rồng Online), game 2D server-client. Tham gia xây dựng, vận hành và phát triển tính năng cho các dự án game.',
        requirements: [
            'Thành thạo Java SE/Java Core, lập trình hướng đối tượng (OOP)',
            'Có kinh nghiệm hoặc hiểu biết về cấu trúc game NRO, game mobile 2D',
            'Biết làm việc với Socket, đa luồng (Thread), xử lý dữ liệu nhân vật',
            'Kinh nghiệm với MySQL hoặc các hệ quản trị CSDL',
            'Ưu tiên: Từng mod/dev private server NRO hoặc game tương tự'
        ],
        benefits: [
            'Làm việc remote 100%, giờ giấc linh hoạt',
            'Thưởng theo sản phẩm và tính năng hoàn thành',
            'Được tiếp cận source code và hệ thống game thực tế',
            'Môi trường làm việc thoải mái, ít bureaucracy',
            'Cơ hội cùng phát triển dự án game dài hạn'
        ]
    },
    {
        id: 3,
        title: 'Fresher / Thực Tập Sinh IT',
        department: 'Đào tạo & Phát triển',
        location: 'Hà Nội / Remote',
        type: 'Full-time / Thực tập',
        salary: '3-8 triệu',
        description: 'Chào đón các bạn sinh viên IT, fresher mới ra trường muốn học hỏi thực tế. Bạn sẽ được đào tạo trực tiếp, tham gia dự án thật và phát triển kỹ năng nhanh chóng. Nemark tìm người chịu khó, ham học — không cần giỏi sẵn.',
        requirements: [
            'Sinh viên năm cuối hoặc mới tốt nghiệp ngành CNTT, KHMT hoặc liên quan',
            'Biết cơ bản HTML, CSS, JavaScript hoặc Java, PHP (tùy vị trí)',
            'Ham học hỏi, chịu khó, không ngại làm việc nhiều',
            'Có máy tính cá nhân để làm việc',
            'Ưu tiên: Có project cá nhân hoặc từng làm freelance'
        ],
        benefits: [
            'Được mentor 1-1, đào tạo thực chiến qua dự án thật',
            'Trợ cấp thực tập + thưởng nếu hoàn thành tốt',
            'Cơ hội trở thành nhân viên chính thức sau 2-3 tháng',
            'Làm việc linh hoạt, phù hợp sinh viên',
            'Tích lũy kinh nghiệm thực tế cho CV'
        ]
    }
]

const companyBenefits = [
    {
        icon: 'workspace_premium',
        title: 'Lương thưởng hấp dẫn',
        description: 'Mức lương cạnh tranh, thưởng theo hiệu suất và dự án'
    },
    {
        icon: 'health_and_safety',
        title: 'Bảo hiểm đầy đủ',
        description: 'BHXH, BHYT đầy đủ + Bảo hiểm sức khỏe cao cấp'
    },
    {
        icon: 'schedule',
        title: 'Làm việc linh hoạt',
        description: 'Hybrid working, flexible time, work-life balance'
    },
    {
        icon: 'school',
        title: 'Đào tạo & Phát triển',
        description: 'Ngân sách đào tạo, khóa học chuyên môn, hội thảo'
    },
    {
        icon: 'celebration',
        title: 'Hoạt động nội bộ',
        description: 'Team building, du lịch, sinh nhật, sự kiện hàng tháng'
    },
    {
        icon: 'trending_up',
        title: 'Cơ hội thăng tiến',
        description: 'Lộ trình thăng tiến rõ ràng, review 6 tháng/lần'
    }
]

export default function CareersPage() {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false)

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic'
        })
    }, [])

    return (
        <div className="min-h-screen bg-white text-black">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="flex flex-col items-center w-full">
                {/* Hero Section */}
                <div className="w-full relative overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <Image
                            src="/careers/hero.png"
                            alt="Careers at Nemark"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-primary/80" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-32 pt-40">
                        <div className="max-w-3xl" data-aos="fade-up">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                                Cùng Nemark Xây Dựng Tương Lai Số
                            </h1>
                            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                                Tham gia đội ngũ chuyên gia công nghệ hàng đầu. Nơi bạn được thể hiện tài năng,
                                phát triển kỹ năng và tạo ra những sản phẩm có giá trị thực sự.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <a
                                    href="#positions"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-slate-100 transition-all shadow-lg"
                                >
                                    <span className="material-icons-outlined">work</span>
                                    <span>Xem vị trí tuyển dụng</span>
                                </a>
                                <a
                                    href="#culture"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all"
                                >
                                    <span className="material-icons-outlined">groups</span>
                                    <span>Văn hóa công ty</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Join Us */}
                <section id="culture" className="w-full py-20 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="text-center mb-16" data-aos="fade-up">
                            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
                                Tại sao chọn Nemark?
                            </h2>
                            <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">
                                Phúc lợi & Môi trường làm việc
                            </h3>
                            <p className="text-slate-600 max-w-2xl mx-auto">
                                Chúng tôi tin rằng nhân viên hạnh phúc sẽ tạo ra sản phẩm tuyệt vời
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {companyBenefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-aos="fade-up"
                                    data-aos-delay={index * 100}
                                >
                                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                                        <span className="material-icons-outlined text-4xl text-primary">
                                            {benefit.icon}
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-3">
                                        {benefit.title}
                                    </h4>
                                    <p className="text-slate-600 leading-relaxed">
                                        {benefit.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Job Positions */}
                <section id="positions" className="w-full py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="text-center mb-16" data-aos="fade-up">
                            <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
                                Cơ hội nghề nghiệp
                            </h2>
                            <h3 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">
                                Vị trí đang tuyển dụng
                            </h3>
                            <p className="text-slate-600 max-w-2xl mx-auto">
                                Khám phá các vị trí phù hợp với kỹ năng và đam mê của bạn
                            </p>
                        </div>

                        <div className="space-y-6">
                            {jobPositions.map((job, index) => (
                                <div
                                    key={job.id}
                                    className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
                                    data-aos="fade-up"
                                    data-aos-delay={index * 100}
                                >
                                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                                        {/* Left: Job Info */}
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                                                    {job.department}
                                                </span>
                                                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full flex items-center gap-1">
                                                    <span className="material-icons-outlined text-sm">location_on</span>
                                                    {job.location}
                                                </span>
                                                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-full">
                                                    {job.type}
                                                </span>
                                            </div>

                                            <h4 className="text-2xl font-bold text-slate-900 mb-3">
                                                {job.title}
                                            </h4>

                                            <p className="text-slate-600 mb-6 leading-relaxed">
                                                {job.description}
                                            </p>

                                            {/* Requirements */}
                                            <div className="mb-6">
                                                <h5 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                                                    <span className="material-icons-outlined text-primary">checklist</span>
                                                    Yêu cầu
                                                </h5>
                                                <ul className="space-y-2">
                                                    {job.requirements.map((req, idx) => (
                                                        <li key={idx} className="flex items-start gap-2 text-slate-600">
                                                            <span className="material-icons-outlined text-sm text-primary mt-0.5">check_circle</span>
                                                            <span>{req}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Benefits */}
                                            <div>
                                                <h5 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                                                    <span className="material-icons-outlined text-primary">card_giftcard</span>
                                                    Quyền lợi
                                                </h5>
                                                <ul className="space-y-2">
                                                    {job.benefits.map((benefit, idx) => (
                                                        <li key={idx} className="flex items-start gap-2 text-slate-600">
                                                            <span className="material-icons-outlined text-sm text-green-500 mt-0.5">star</span>
                                                            <span>{benefit}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        {/* Right: Salary & Apply */}
                                        <div className="lg:w-64 flex-shrink-0">
                                            <div className="bg-gradient-to-br from-primary-dark to-primary rounded-xl p-6 text-white text-center mb-4">
                                                <div className="text-sm opacity-90 mb-2">Mức lương</div>
                                                <div className="text-2xl font-bold">{job.salary}</div>
                                                <div className="text-sm opacity-90 mt-1">VNĐ/tháng</div>
                                            </div>
                                            <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                                                <span className="material-icons-outlined">send</span>
                                                <span>Ứng tuyển ngay</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


            </main>

            <Footer />

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />
        </div>
    )
}
