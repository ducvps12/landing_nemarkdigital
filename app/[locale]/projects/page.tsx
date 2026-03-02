'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import AOS from 'aos'
import Image from 'next/image'
import Link from 'next/link'

interface Project {
    id: number
    title: string
    category: string
    client: string
    year: string
    description: string
    image: string
    technologies: string[]
    results: string[]
    link?: string
}

const projects: Project[] = [
    {
        id: 1,
        title: 'Website Thương mại điện tử FashionHub',
        category: 'E-commerce',
        client: 'FashionHub Vietnam',
        year: '2024',
        description: 'Thiết kế và phát triển nền tảng thương mại điện tử toàn diện với hơn 10,000 sản phẩm thời trang.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
        technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe Payment'],
        results: [
            'Tăng 250% doanh số trực tuyến',
            'Xử lý 5000+ đơn hàng/tháng',
            'Tốc độ tải trang < 2s'
        ]
    },
    {
        id: 2,
        title: 'Hệ thống quản lý bệnh viện MediCare',
        category: 'Healthcare',
        client: 'Bệnh viện Đa khoa MediCare',
        year: '2024',
        description: 'Phát triển hệ thống quản lý bệnh nhân, lịch hẹn và hồ sơ y tế điện tử.',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
        technologies: ['React', 'Laravel', 'MySQL', 'AWS'],
        results: [
            'Quản lý 50,000+ bệnh nhân',
            'Giảm 40% thời gian xử lý hồ sơ',
            'Tích hợp BHYT điện tử'
        ]
    },
    {
        id: 3,
        title: 'App Giao đồ ăn FastFood',
        category: 'Mobile App',
        client: 'FastFood Delivery',
        year: '2023',
        description: 'Ứng dụng di động đặt đồ ăn với tính năng theo dõi shipper real-time.',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
        technologies: ['React Native', 'Firebase', 'Google Maps API'],
        results: [
            '100,000+ lượt tải',
            '20,000+ đơn hàng/tháng',
            'Rating 4.8/5 trên App Store'
        ]
    },
    {
        id: 4,
        title: 'Website Giáo dục EduTech',
        category: 'Education',
        client: 'EduTech Academy',
        year: '2023',
        description: 'Nền tảng học trực tuyến với video streaming và quản lý khóa học.',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
        technologies: ['Next.js', 'Vimeo API', 'PostgreSQL'],
        results: [
            '5,000+ học viên đăng ký',
            '200+ khóa học',
            'Tỷ lệ hoàn thành 85%'
        ]
    },
    {
        id: 5,
        title: 'CRM System cho Doanh nghiệp',
        category: 'Enterprise',
        client: 'TechCorp Solutions',
        year: '2024',
        description: 'Hệ thống CRM tùy chỉnh quản lý khách hàng và quy trình bán hàng.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        technologies: ['Vue.js', 'Django', 'Redis', 'Docker'],
        results: [
            'Quản lý 10,000+ khách hàng',
            'Tăng 35% hiệu suất bán hàng',
            'Tự động hóa 70% quy trình'
        ]
    },
    {
        id: 6,
        title: 'Website Bất động sản RealEstate Pro',
        category: 'Real Estate',
        client: 'RealEstate Pro',
        year: '2023',
        description: 'Portal bất động sản với tìm kiếm thông minh và tour ảo 360°.',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
        technologies: ['Next.js', 'Mapbox', 'Matterport', 'Elasticsearch'],
        results: [
            '50,000+ tin đăng',
            '200,000+ lượt truy cập/tháng',
            'Tích hợp VR tour 360°'
        ]
    }
]

const categories = ['Tất cả', 'E-commerce', 'Healthcare', 'Mobile App', 'Education', 'Enterprise', 'Real Estate']

export default function ProjectsPage() {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState('Tất cả')

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic'
        })
    }, [])

    const filteredProjects = selectedCategory === 'Tất cả'
        ? projects
        : projects.filter(p => p.category === selectedCategory)

    return (
        <div className="min-h-screen bg-white text-black">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="flex flex-col items-center w-full">
                {/* Hero Section */}
                <div className="w-full bg-gradient-to-br from-primary-dark to-primary py-20 pt-32">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 text-center" data-aos="fade-up">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
                            Dự Án Tiêu Biểu
                        </h1>
                        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
                            Khám phá những dự án thành công mà Nemark đã triển khai cho các đối tác và khách hàng
                        </p>
                    </div>
                </div>

                {/* Breadcrumbs */}
                <div className="w-full max-w-7xl px-4 md:px-8 pt-8 pb-4" data-aos="fade-up">
                    <div className="flex flex-wrap items-center gap-2 text-sm md:text-base">
                        <Link className="text-primary font-medium hover:underline" href="/">Trang chủ</Link>
                        <span className="text-slate-500">/</span>
                        <span className="text-slate-900 font-semibold">Dự án</span>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="w-full max-w-7xl px-4 md:px-8 py-12" data-aos="fade-up">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-lg transition-shadow">
                            <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
                            <div className="text-slate-700 font-medium">Dự án hoàn thành</div>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 hover:shadow-lg transition-shadow">
                            <div className="text-4xl font-bold text-green-600 mb-2">150+</div>
                            <div className="text-slate-700 font-medium">Khách hàng hài lòng</div>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 hover:shadow-lg transition-shadow">
                            <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
                            <div className="text-slate-700 font-medium">Tỷ lệ thành công</div>
                        </div>
                        <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 hover:shadow-lg transition-shadow">
                            <div className="text-4xl font-bold text-orange-600 mb-2">5+</div>
                            <div className="text-slate-700 font-medium">Năm kinh nghiệm</div>
                        </div>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="w-full max-w-7xl px-4 md:px-8 py-8" data-aos="fade-up">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-3 rounded-full font-semibold transition-all ${selectedCategory === category
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="w-full max-w-7xl px-4 md:px-8 py-8 pb-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProjects.map((project, index) => (
                            <div
                                key={project.id}
                                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200"
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                {/* Project Image */}
                                <div className="relative w-full aspect-video overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-primary shadow-lg">
                                        {project.year}
                                    </div>
                                </div>

                                {/* Project Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-3 py-1 bg-primary-light text-primary text-xs font-semibold rounded-full">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-sm text-slate-600 mb-4">
                                        <span className="font-semibold">Khách hàng:</span> {project.client}
                                    </p>

                                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="mb-4">
                                        <div className="text-xs font-semibold text-slate-700 mb-2">Công nghệ:</div>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech, i) => (
                                                <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Results */}
                                    <div className="border-t border-slate-200 pt-4">
                                        <div className="text-xs font-semibold text-slate-700 mb-2">Kết quả:</div>
                                        <ul className="space-y-1">
                                            {project.results.map((result, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                                    <span className="material-icons-outlined text-green-500 text-base mt-0.5">
                                                        check_circle
                                                    </span>
                                                    <span>{result}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />
        </div>
    )
}
