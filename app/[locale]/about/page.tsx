'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import AOS from 'aos'

// About page sections
import HeroBanner from '@/app/about/components/HeroBanner'
import Introduction from '@/app/about/components/Introduction'
import VisionMission from '@/app/about/components/VisionMission'
import CoreValues from '@/app/about/components/CoreValues'
import LeadershipTeam from '@/app/about/components/LeadershipTeam'
import CultureBanner from '@/app/about/components/CultureBanner'
import Testimonials from '@/app/about/components/Testimonials'
import NewsSection from '@/app/about/components/NewsSection'

export default function AboutPage() {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false)

    useEffect(() => {
        // Initialize AOS animation library
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic'
        })

        // Light mode - no dark class needed
    }, [])

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="flex flex-col">
                {/* Hero Banner with Slider */}
                <HeroBanner />

                {/* Introduction Section */}
                <Introduction />

                {/* Vision & Mission */}
                <VisionMission />

                {/* Core Values */}
                <CoreValues />

                {/* Leadership Team */}
                <LeadershipTeam />

                {/* Client Testimonials */}
                <Testimonials />

                {/* News Section with 5 articles */}
                <NewsSection />
            </main>

            <Footer />

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />
        </div>
    )
}
