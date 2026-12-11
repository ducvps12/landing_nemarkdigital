'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'
import { useTranslations, useLocale } from 'next-intl'
import { websiteTemplates } from '@/lib/websiteData'

const EN_PROJECT_CAT_FALLBACK: Record<string, string> = {
    all: 'All',
    selling: 'E-Commerce',
    'ban-hang': 'E-Commerce',
    'bán hàng': 'E-Commerce',
    interior: 'Interior Design',
    'nội thất': 'Interior Design',
    realEstate: 'Real Estate',
    'bất động sản': 'Real Estate',
    intro: 'Company Profile',
    'gioi-thieu': 'Company Profile',
    'giới thiệu': 'Company Profile',
    education: 'Education',
    'giao-duc': 'Education',
    'giáo dục': 'Education',
    'thoi-trang': 'Fashion & Retail',
    'thời trang': 'Fashion & Retail',
    'my-pham': 'Beauty & Spa',
    'mỹ phẩm': 'Beauty & Spa',
    gaming: 'Gaming & Auto Service',
    'shop game & cày thuê': 'Gaming & Auto Service',
    'shop game & cài đặt ipa': 'Gaming & iPA Store',
    'bot discord & web portal': 'Discord Bot & Portal',
    'agency & phần mềm saas': 'SaaS & Agency',
}

interface CategoryTab {
    key: string
    label: string
}

export default function Project() {
    const t = useTranslations('projectSection')
    const locale = useLocale()
    const isEn = locale === 'en'

    const resolveCatLabel = (key: string, fallback: string) => {
        if (t.has(`categories.${key}`)) return t(`categories.${key}`)
        if (!isEn) return fallback
        const lower = (fallback || '').trim().toLowerCase()
        return EN_PROJECT_CAT_FALLBACK[lower] || EN_PROJECT_CAT_FALLBACK[key] || fallback
    }

    const defaultCategoryTabs: CategoryTab[] = [
        { key: 'all', label: t('categories.all') },
        { key: 'selling', label: t('categories.selling') },
        { key: 'interior', label: t('categories.interior') },
        { key: 'realEstate', label: t('categories.realEstate') },
        { key: 'intro', label: t('categories.intro') },
        { key: 'education', label: t('categories.education') },
    ]

    const [categories, setCategories] = useState<CategoryTab[]>(defaultCategoryTabs)
    const [activeCategoryKey, setActiveCategoryKey] = useState('all')

    // Map shared data to translated projects
    const projectTranslationKeys = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12'] as const
    const defaultProjects = websiteTemplates.map((template, index) => {
        const key = projectTranslationKeys[index]
        const fullImg =
            template.mainImages?.find((u) => u.includes('full')) ||
            template.image
        return {
            categoryKey: template.category,
            category: resolveCatLabel(template.category, template.categoryLabel),
            title: key && t.has(`projects.${key}`) ? t(`projects.${key}`) : template.title,
            image: fullImg,
            slug: template.slug,
        }
    })

    const [projects, setProjects] = useState(defaultProjects)

    useEffect(() => {
        let isMounted = true

        // 1. Fetch categories configured for homepage
        fetch('/api/categories?home=true')
            .then(res => res.json())
            .then(json => {
                if (isMounted && json.data && Array.isArray(json.data) && json.data.length > 0) {
                    const dynamicTabs: CategoryTab[] = [
                        { key: 'all', label: t.has('categories.all') ? t('categories.all') : 'Tất cả' },
                        ...json.data.map((c: any) => ({
                            key: c.key_name,
                            label: resolveCatLabel(c.key_name, c.name),
                        })),
                    ]
                    setCategories(dynamicTabs)
                }
            })
            .catch(() => {})

        // 2. Fetch featured projects for homepage
        fetch('/api/portfolio?featured=true')
            .then(res => res.json())
            .then(json => {
                if (isMounted && json.data && Array.isArray(json.data) && json.data.length > 0) {
                    const mapped = json.data.map((item: any, index: number) => {
                        const key = projectTranslationKeys[index]
                        const mains: string[] = Array.isArray(item.main_images)
                            ? item.main_images
                            : Array.isArray(item.mainImages)
                            ? item.mainImages
                            : []
                        const fullImg = mains.find((u) => u.includes('full')) || item.image
                        return {
                            categoryKey: item.category,
                            category: resolveCatLabel(item.category, item.category_label || item.category),
                            title: isEn && key && t.has(`projects.${key}`) ? t(`projects.${key}`) : (item.title || (key && t.has(`projects.${key}`) ? t(`projects.${key}`) : '')),
                            image: fullImg,
                            slug: item.slug,
                        }
                    })
                    setProjects(mapped)
                }
            })
            .catch(() => {})

        return () => { isMounted = false }
    }, [t, isEn])

    const filteredProjects = activeCategoryKey === 'all'
        ? projects
        : projects.filter(p => p.categoryKey === activeCategoryKey)

    return (
        <section id="projects" className="py-20 bg-slate-50 mx-auto">
            <div className="w-[80%] mx-auto">
                {/* Header */}
                <div className="text-center mb-12" data-aos="fade-up">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        {t('title')} <span className="text-primary">{t('titleHighlight')}</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
                        {t('description')}
                    </p>

                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        {categories
                            .filter((cat) => cat.key === 'all' || projects.some((p) => p.categoryKey === cat.key))
                            .map((cat) => (
                            <button
                                key={cat.key}
                                onClick={() => setActiveCategoryKey(cat.key)}
                                className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 cursor-pointer ${
                                    activeCategoryKey === cat.key
                                        ? 'bg-primary text-white shadow-lg'
                                        : 'bg-white text-slate-700 hover:bg-slate-100'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Swiper Carousel */}
                <div className="relative" data-aos="fade-up">
                    <Swiper
                        modules={[Navigation, Pagination, EffectCoverflow]}
                        effect="coverflow"
                        grabCursor={true}
                        centeredSlides={true}
                        slidesPerView="auto"
                        loop={true}
                        speed={500}
                        roundLengths={true}
                        touchRatio={1.0}
                        threshold={8}
                        resistanceRatio={0.85}
                        watchSlidesProgress={true}
                        coverflowEffect={{
                            rotate: 12,
                            stretch: 0,
                            depth: 70,
                            modifier: 1,
                            scale: 0.92,
                            slideShadows: false,
                        }}
                        navigation
                        pagination={{ clickable: true }}
                        className="project-swiper"
                    >
                        {filteredProjects.map((project, index) => (
                            <SwiperSlide key={index}>
                                <Link href={`/mau-website/${project.slug}`} className="block">
                                    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-[transform,box-shadow] duration-300 ease-out cursor-pointer hover:-translate-y-2 select-none">
                                        {/* Image Container with Scroll Effect */}
                                        <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                                            <div className="image-scroll-container h-full w-full">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="project-card-image w-full object-cover object-top pointer-events-none"
                                                    loading={index < 4 ? "eager" : "lazy"}
                                                />
                                            </div>

                                            {/* Title at bottom - always visible */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent pointer-events-none z-10">
                                                <h4 className="text-white text-sm font-bold text-center drop-shadow-sm">
                                                    {project.title}
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            <style jsx global>{`
                .project-swiper {
                    padding-bottom: 50px !important;
                    padding-top: 50px !important;
                    transform: translateZ(0);
                }
                
                .project-swiper .swiper-slide {
                    width: 350px !important;
                    transition: opacity 0.3s ease;
                }

                @media (max-width: 640px) {
                    .project-swiper .swiper-slide {
                        width: 290px !important;
                    }
                }
                
                .project-swiper .swiper-slide-active {
                    z-index: 20 !important;
                }

                .project-swiper .swiper-button-next,
                .project-swiper .swiper-button-prev {
                    color: #0EA5E9;
                    background: rgba(255, 255, 255, 0.9);
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    transition: all 0.2s ease;
                }

                .project-swiper .swiper-button-next:hover,
                .project-swiper .swiper-button-prev:hover {
                    background: #ffffff;
                    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
                    transform: scale(1.05);
                }
                
                .project-swiper .swiper-button-next:after,
                .project-swiper .swiper-button-prev:after {
                    font-size: 16px;
                    font-weight: 700;
                    transform: scale(0.7);
                }
                
                .project-swiper .swiper-pagination-bullet-active {
                    background: #0EA5E9;
                    width: 24px;
                    border-radius: 6px;
                }
                
                /* Image scroll container & high-definition rendering */
                .image-scroll-container {
                    position: relative;
                    height: 100%;
                    width: 100%;
                    overflow: hidden;
                }
                
                .project-card-image {
                    display: block;
                    width: 100%;
                    min-height: 100%;
                    transform: translateY(0);
                    image-rendering: -webkit-optimize-contrast;
                    image-rendering: crisp-edges;
                    -webkit-font-smoothing: antialiased;
                    -moz-osx-font-smoothing: grayscale;
                    transition: transform 4.5s cubic-bezier(0.25, 1, 0.5, 1);
                }
                
                /* Smooth scroll to bottom on desktop hover */
                @media (hover: hover) and (pointer: fine) {
                    .group:hover .project-card-image {
                        transform: translateY(calc(-100% + 467px));
                        will-change: transform;
                    }
                }

                @media (hover: hover) and (pointer: fine) and (max-width: 640px) {
                    .group:hover .project-card-image {
                        transform: translateY(calc(-100% + 387px));
                        will-change: transform;
                    }
                }
            `}</style>
        </section>
    )
}
