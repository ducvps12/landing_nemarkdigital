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
    const projectTranslationKeys = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'] as const
    const projects = websiteTemplates.map((template, index) => ({
        category: t(`categories.${template.category}`),
        title: t(`projects.${projectTranslationKeys[index]}`),
        image: template.image,
        slug: template.slug,
    }))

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
                        speed={400}
                        touchRatio={1.2}
                        threshold={3}
                        resistanceRatio={0.85}
                        watchSlidesProgress={true}
                        coverflowEffect={{
                            rotate: 15,
                            stretch: 0,
                            depth: 80,
                            modifier: 1,
                            slideShadows: false,
                        }}
                        navigation
                        pagination={{ clickable: true }}
                        className="project-swiper"
                    >
                        {filteredProjects.map((project, index) => (
                            <SwiperSlide key={index}>
                                <Link href={`/mau-website/${project.slug}`}>
                                    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 select-none" style={{ perspective: '1000px', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'translate3d(0,0,0)' }}>
                                        {/* Image Container with Scroll Effect */}
                                        <div className="relative aspect-[3/4] overflow-hidden">
                                            <div className="image-scroll-container">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full object-cover object-top pointer-events-none"
                                                    loading="lazy"
                                                />
                                            </div>

                                            {/* Title at bottom - always visible */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent pointer-events-none">
                                                <h4 className="text-white text-sm font-bold text-center">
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
                }
                
                .project-swiper .swiper-slide {
                    width: 350px !important;
                    will-change: transform;
                    backface-visibility: hidden;
                    -webkit-backface-visibility: hidden;
                }
                
                .project-swiper .swiper-button-next,
                .project-swiper .swiper-button-prev {
                    color: #0EA5E9;
                    background: transparent;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                }
                
                .project-swiper .swiper-button-next:after,
                .project-swiper .swiper-button-prev:after {
                    font-size: 16px;
                    font-weight: 600;
                    transform: scale(0.7);
                }
                
                .project-swiper .swiper-pagination-bullet-active {
                    background: #0EA5E9;
                }
                
                /* Image scroll animation */
                .image-scroll-container {
                    position: relative;
                    height: 100%;
                    overflow: hidden;
                }
                
                .image-scroll-container img {
                    display: block;
                    width: 100%;
                    min-height: 100%;
                    transition: transform 4s ease-in-out;
                    transform: translateY(0);
                    will-change: transform;
                }
                
                .group:hover .image-scroll-container img {
                    transform: translateY(calc(-100% + 350px));
                }
            `}</style>
        </section>
    )
}
