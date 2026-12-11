'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'

export default function TopAppsShowcase() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isTransitioning, setIsTransitioning] = useState(true)

    const apps = [
        {
            name: 'App Đặt Đồ Ăn',
            category: 'Nhà hàng - Cafe F&B',
            image: '/apps/app-food-delivery.png'
        },
        {
            name: 'App Sức Khỏe',
            category: 'Y tế & Sức khỏe',
            image: '/apps/app-health-wellness.png'
        },
        {
            name: 'App Ngân Hàng',
            category: 'Tài chính & Ngân hàng',
            image: '/apps/app-banking-finance.png'
        },
        {
            name: 'App Đặt Xe',
            category: 'Đặt xe & Giao hàng',
            image: '/apps/app-ride-hailing.png'
        },
        {
            name: 'App Mua Sắm',
            category: 'Thương mại điện tử',
            image: '/apps/app-ecommerce.png'
        },
        {
            name: 'App Du Lịch',
            category: 'Du lịch & Khách sạn',
            image: '/apps/app-travel-booking.png'
        }
    ]

    const itemsPerView = 5
    const totalSlides = apps.length

    // Create infinite loop by duplicating ALL items on both sides
    const extendedApps = [...apps, ...apps, ...apps]

    const nextSlide = useCallback(() => {
        setCurrentIndex((prev) => prev + 1)
    }, [])

    const prevSlide = useCallback(() => {
        setCurrentIndex((prev) => prev - 1)
    }, [])

    const goToSlide = useCallback((index: number) => {
        setCurrentIndex(totalSlides + index)
    }, [totalSlides])

    // Handle infinite loop reset
    useEffect(() => {
        if (currentIndex >= totalSlides * 2) {
            // Reached end, jump back to middle set
            setTimeout(() => {
                setIsTransitioning(false)
                setCurrentIndex(totalSlides)
            }, 500) // Wait for transition to finish

            setTimeout(() => {
                setIsTransitioning(true)
            }, 550)
        } else if (currentIndex < 0) {
            // Reached start, jump to middle set
            setTimeout(() => {
                setIsTransitioning(false)
                setCurrentIndex(totalSlides - 1)
            }, 500)

            setTimeout(() => {
                setIsTransitioning(true)
            }, 550)
        }
    }, [currentIndex, totalSlides])

    // Initialize at middle set
    useEffect(() => {
        setCurrentIndex(totalSlides)
    }, [totalSlides])

    // Auto-play carousel
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide()
        }, 3000)

        return () => clearInterval(interval)
    }, [nextSlide])

    // Calculate active dot index
    const activeDotIndex = ((currentIndex % totalSlides) + totalSlides) % totalSlides

    return (
        <section id="app-samples" className="py-16 lg:py-24 bg-white relative overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-2">
                        <span className="text-primary">TOP MẪU APP</span>{' '}
                        <span className="text-black">CHUYÊN NGHIỆP</span>
                    </h2>
                </div>

                {/* Apps Carousel Container */}
                <div className="relative mb-12" data-aos="fade-up" data-aos-delay="100">
                    {/* Left Arrow */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-black hover:bg-slate-50 hover:text-primary transition-all -ml-6"
                        aria-label="Previous slide"
                    >
                        <span className="material-icons">chevron_left</span>
                    </button>

                    {/* Right Arrow */}
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-black hover:bg-slate-50 hover:text-primary transition-all -mr-6"
                        aria-label="Next slide"
                    >
                        <span className="material-icons">chevron_right</span>
                    </button>

                    {/* Carousel Wrapper */}
                    <div className="overflow-hidden px-4">
                        <div
                            className="flex"
                            style={{
                                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                                transition: isTransitioning ? 'transform 500ms ease-out' : 'none'
                            }}
                        >
                            {extendedApps.map((app, index) => (
                                <div
                                    key={`${app.name}-${index}`}
                                    className="flex-shrink-0 px-2"
                                    style={{ width: `${100 / itemsPerView}%` }}
                                >
                                    <div className="flex flex-col items-center">
                                        {/* Phone Mockup */}
                                        <div className="relative mb-4 transform hover:scale-105 transition-transform duration-300">
                                            <img
                                                src={app.image}
                                                alt={app.name}
                                                className="w-full h-auto rounded-[2rem]"
                                            />
                                        </div>

                                        {/* App Info */}
                                        <div className="text-center">
                                            <h3 className="text-base font-bold text-primary mb-1">
                                                {app.name}
                                            </h3>
                                            <p className="text-sm text-black">
                                                {app.category}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Dots */}
                    <div className="flex justify-center items-center gap-2 mt-8">
                        {Array.from({ length: totalSlides }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-2 rounded-full transition-all ${index === activeDotIndex
                                    ? 'w-8 bg-primary'
                                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* CTA Button */}
                <div className="text-center" data-aos="fade-up" data-aos-delay="200">
                    <Link
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-all"
                    >
                        <span>Top 1000 mẫu app tiêu biểu</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
