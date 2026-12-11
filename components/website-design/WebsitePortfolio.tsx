'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'

export default function WebsitePortfolio() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''

    const projects = isEn
        ? [
              {
                  title: 'E-Commerce Fashion',
                  category: 'E-Commerce',
                  description: 'Luxury fashion retail storefront with integrated online checkout',
                  image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop',
                  tags: ['E-commerce', 'Payment Integration', 'Inventory'],
                  stats: { views: '50K+', conversion: '3.2%' },
              },
              {
                  title: 'Tech Startup Landing',
                  category: 'Landing Page',
                  description: 'High-conversion SaaS startup landing funnel with crisp motion UI',
                  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
                  tags: ['SaaS', 'Animation', 'Lead Generation'],
                  stats: { views: '120K+', conversion: '5.8%' },
              },
              {
                  title: 'Real Estate Platform',
                  category: 'Real Estate',
                  description: 'Intelligent property listing portal with map search and dynamic filters',
                  image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop',
                  tags: ['Property Listing', 'Search & Filter', 'Maps'],
                  stats: { views: '80K+', conversion: '2.5%' },
              },
              {
                  title: 'Restaurant & Booking',
                  category: 'Hospitality',
                  description: 'Modern hospitality site with instant table reservation management',
                  image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop',
                  tags: ['Booking System', 'Menu', 'Responsive'],
                  stats: { views: '35K+', conversion: '4.1%' },
              },
              {
                  title: 'Healthcare Portal',
                  category: 'Healthcare',
                  description: 'Medical clinic hub featuring patient portal and appointment booking',
                  image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop',
                  tags: ['Appointment', 'Patient Portal', 'Security'],
                  stats: { views: '200K+', conversion: '6.2%' },
              },
              {
                  title: 'Education Platform',
                  category: 'Education',
                  description: 'Interactive online learning management hub with course tracking',
                  image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&auto=format&fit=crop',
                  tags: ['LMS', 'Video Streaming', 'Quiz'],
                  stats: { views: '150K+', conversion: '7.5%' },
              },
          ]
        : [
              {
                  title: 'E-Commerce Fashion',
                  category: 'Thương mại điện tử',
                  description: 'Website bán hàng thời trang cao cấp với tích hợp thanh toán online',
                  image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop',
                  tags: ['E-commerce', 'Payment Integration', 'Inventory'],
                  stats: { views: '50K+', conversion: '3.2%' },
              },
              {
                  title: 'Tech Startup Landing',
                  category: 'Landing Page',
                  description: 'Landing page cho startup công nghệ với hiệu ứng hiện đại',
                  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
                  tags: ['SaaS', 'Animation', 'Lead Generation'],
                  stats: { views: '120K+', conversion: '5.8%' },
              },
              {
                  title: 'Real Estate Platform',
                  category: 'Bất động sản',
                  description: 'Nền tảng đăng tin bất động sản với bộ lọc thông minh',
                  image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop',
                  tags: ['Property Listing', 'Search & Filter', 'Maps'],
                  stats: { views: '80K+', conversion: '2.5%' },
              },
              {
                  title: 'Restaurant & Booking',
                  category: 'F&B',
                  description: 'Website nhà hàng với hệ thống đặt bàn trực tuyến',
                  image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop',
                  tags: ['Booking System', 'Menu', 'Responsive'],
                  stats: { views: '35K+', conversion: '4.1%' },
              },
              {
                  title: 'Healthcare Portal',
                  category: 'Y tế',
                  description: 'Cổng thông tin bệnh viện với đặt lịch khám online',
                  image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop',
                  tags: ['Appointment', 'Patient Portal', 'HIPAA'],
                  stats: { views: '200K+', conversion: '6.2%' },
              },
              {
                  title: 'Education Platform',
                  category: 'Giáo dục',
                  description: 'Nền tảng học trực tuyến với hệ thống quản lý khóa học',
                  image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&auto=format&fit=crop',
                  tags: ['LMS', 'Video Streaming', 'Quiz'],
                  stats: { views: '150K+', conversion: '7.5%' },
              },
          ]

    const allLabel = isEn ? 'All' : 'Tất cả'
    const categories = [allLabel, ...Array.from(new Set(projects.map((p) => p.category)))]
    const [activeCategory, setActiveCategory] = useState(allLabel)
    const [hoveredProject, setHoveredProject] = useState<number | null>(null)

    useEffect(() => {
        setActiveCategory(isEn ? 'All' : 'Tất cả')
    }, [isEn])

    const filteredProjects = activeCategory === allLabel
        ? projects
        : projects.filter((p) => p.category === activeCategory)

    return (
        <section id="portfolio" className="py-20" style={{ backgroundColor: '#0f172a' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12" data-aos="fade-up">
                    <span className="text-primary font-bold tracking-wider text-sm uppercase">
                        Portfolio
                    </span>
                    <h2 className="text-3xl font-display font-bold mt-2" style={{ color: '#ffffff' }}>
                        {isEn ? 'Featured Client Launches' : 'Dự án tiêu biểu'}
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto" style={{ color: '#cbd5e1' }}>
                        {isEn
                            ? 'Explore custom websites engineered and launched across industries by Nemark Digital'
                            : 'Khám phá những website chúng tôi đã thiết kế và phát triển cho khách hàng'}
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 mb-12" data-aos="fade-up" data-aos-delay="100">
                    {categories.map((cat, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                activeCategory === cat
                                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, idx) => (
                        <div
                            key={idx}
                            className="group relative rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 hover:border-primary/50 transition-all duration-500"
                            onMouseEnter={() => setHoveredProject(idx)}
                            onMouseLeave={() => setHoveredProject(null)}
                            data-aos="fade-up"
                            data-aos-delay={idx * 50}
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-primary/90 text-white text-xs font-bold rounded-full backdrop-blur-sm">
                                        {project.category}
                                    </span>
                                </div>

                                <div
                                    className={`absolute top-4 right-4 flex gap-2 transition-all duration-300 ${
                                        hoveredProject === idx ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                                    }`}
                                >
                                    <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                                        <span className="text-xs font-bold text-slate-800">{project.stats.views} views</span>
                                    </div>
                                </div>

                                <div
                                    className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                                        hoveredProject === idx ? 'opacity-100' : 'opacity-0'
                                    }`}
                                >
                                    <Link
                                        href={`${prefix}/projects`}
                                        className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-lg shadow-xl hover:bg-primary hover:text-white transition-colors transform hover:scale-105"
                                    >
                                        <span className="material-icons text-lg">visibility</span>
                                        {isEn ? 'View Case Study' : 'Xem chi tiết'}
                                    </Link>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-slate-300 mt-2 line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    {project.tags.map((tag, tagIdx) => (
                                        <span key={tagIdx} className="text-xs px-2 py-1 bg-slate-700 text-slate-300 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center" data-aos="fade-up">
                    <Link
                        href={`${prefix}/projects`}
                        className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-all"
                    >
                        {isEn ? 'Explore All Projects' : 'Xem tất cả dự án'}
                        <span className="material-icons">arrow_forward</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
