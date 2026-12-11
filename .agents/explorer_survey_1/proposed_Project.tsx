'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'
import { useTranslations } from 'next-intl'
import { websiteTemplates } from '@/lib/websiteData'

export default function Project() {
    const t = useTranslations('projectSection')
    const [activeCategory, setActiveCategory] = useState(t('categories.all'))

    const categoryKeys = ['all', 'selling', 'interior', 'realEstate', 'intro', 'education'] as const
    const categories = categoryKeys.map(key => t(`categories.${key}`))

    // Map shared data to translated projects
    const projectTranslationKeys = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12'] as const
    const projects = websiteTemplates.map((template, index) => {
        const key = projectTranslationKeys[index]
        return {
            category: t.has(`categories.${template.category}`) ? t(`categories.${template.category}`) : template.categoryLabel,
            title: key && t.has(`projects.${key}`) ? t(`projects.${key}`) : template.title,
            image: template.image,
            slug: template.slug,
        }
    })

    const filteredProjects = activeCategory === t('categories.all')
        ? projects
        : projects.filter(p => p.category === activeCategory)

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
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === category
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-white text-slate-700 hover:bg-slate-100'
                                    }`}
                            >
                                {category}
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
