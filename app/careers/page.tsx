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
        title: 'Senior Full-stack Developer',
        department: 'Phát triển sản phẩm',
        location: 'Hà Nội',
        type: 'Full-time',
        salary: '25-40 triệu',
        description: 'Chúng tôi đang tìm kiếm Senior Full-stack Developer có kinh nghiệm để tham gia phát triển các dự án web và app quy mô lớn.',
        requirements: [
            '3+ năm kinh nghiệm với React, Next.js, Node.js',
            'Thành thạo TypeScript, RESTful API, GraphQL',
            'Kinh nghiệm với Database (PostgreSQL, MongoDB)',
            'Hiểu biết về CI/CD, Docker, AWS/GCP',
            'Kỹ năng làm việc nhóm và giao tiếp tốt'
        ],
        benefits: [
            'Lương cạnh tranh + thưởng theo dự án',
            'Review lương 2 lần/năm',
            'Bảo hiểm sức khỏe cao cấp',
            'Làm việc hybrid (3 ngày/tuần tại văn phòng)',
            'Đào tạo và phát triển kỹ năng'
        ]
    },
    {
        id: 2,
        title: 'UI/UX Designer',
        department: 'Thiết kế',
        location: 'Hà Nội / Remote',
        type: 'Full-time',
        salary: '15-25 triệu',
        description: 'Tìm kiếm UI/UX Designer sáng tạo để thiết kế giao diện website và mobile app đẹp mắt, tối ưu trải nghiệm người dùng.',
        requirements: [
            '2+ năm kinh nghiệm thiết kế UI/UX',
            'Thành thạo Figma, Adobe XD, Photoshop',
            'Hiểu biết về Design System, Responsive Design',
            'Có portfolio ấn tượng về web/app design',
            'Tư duy sáng tạo và cập nhật xu hướng'
        ],
        benefits: [
            'Môi trường sáng tạo, năng động',
            'Trang thiết bị làm việc hiện đại',
            'Flexible working time',
            'Team building định kỳ',
            'Cơ hội thăng tiến rõ ràng'
        ]
    },
    {
        id: 3,
        title: 'Digital Marketing Executive',
        department: 'Marketing',
        location: 'Hà Nội',
        type: 'Full-time',
        salary: '12-18 triệu',
        description: 'Chúng tôi cần Digital Marketing Executive để triển khai các chiến dịch marketing online, SEO, và quản lý social media.',
        requirements: [
            '1-2 năm kinh nghiệm Digital Marketing',
            'Kinh nghiệm với Google Ads, Facebook Ads',
            'Hiểu biết về SEO, Content Marketing',
            'Kỹ năng phân tích dữ liệu (Google Analytics)',
            'Khả năng viết content tiếng Việt tốt'
        ],
        benefits: [
            'Lương thỏa thuận theo năng lực',
            'Thưởng KPI hàng tháng',
            'Đào tạo chuyên sâu về Marketing',
            'Du lịch công ty hàng năm',
            'Môi trường trẻ trung, năng động'
        ]
    },
    {
        id: 4,
        title: 'Business Analyst',
        department: 'Tư vấn giải pháp',
        location: 'Hà Nội',
        type: 'Full-time',
        salary: '18-28 triệu',
        description: 'Tìm kiếm Business Analyst để phân tích yêu cầu khách hàng, tư vấn giải pháp công nghệ phù hợp cho doanh nghiệp.',
        requirements: [
            '2+ năm kinh nghiệm BA trong lĩnh vực IT',
            'Kỹ năng phân tích, tư duy logic tốt',
            'Hiểu biết về quy trình phát triển phần mềm',
            'Kỹ năng giao tiếp và thuyết trình',
            'Tiếng Anh giao tiếp tốt là lợi thế'
        ],
        benefits: [
            'Lương cạnh tranh + bonus dự án',
            'Làm việc với khách hàng lớn',
            'Cơ hội phát triển chuyên môn',
            'Chế độ đãi ngộ hấp dẫn',
            'Văn hóa làm việc chuyên nghiệp'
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
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=600&fit=crop"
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
