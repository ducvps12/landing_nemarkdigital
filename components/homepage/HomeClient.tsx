'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import AOS from 'aos'
import Header from '@/components/common/header/Header'
import Banner from '@/components/homepage/banner/Banner'
import Introduction1 from '@/components/homepage/introduction/Introduction1'
import Services from '@/components/homepage/services/Services'
import Introduction2 from '@/components/homepage/introduction/Introduction2'
import Solutions from '@/components/homepage/solutions/Solutions'
import Partner from '@/components/homepage/partner/Partner'
import Project from '@/components/homepage/project/Project'
import Feedback from '@/components/homepage/feedback/Feedback'
import News from '@/components/homepage/news/News'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import OrderDepositModal from '@/components/common/modal/OrderDepositModal'
import TetPromoPopup from '@/components/common/modal/TetPromoPopup'
import type { WebsiteTemplate } from '@/lib/websiteData'

const DEFAULT_PROMO_TEMPLATE_VI: WebsiteTemplate = {
  slug: 'uu-dai-khai-xuan-tet-2027',
  title: 'Gói Ưu Đãi Khai Xuân Tết 2027 - Website & Hosting .COM',
  category: 'Ưu đãi Tết 2027',
  categoryId: 'thiet-ke-website',
  categoryLabel: 'Lì xì Khai Xuân',
  subcategories: [],
  price: 'Từ 1.500.000 ₫',
  time: '3 - 5 ngày',
  description: 'Đặt cọc giữ suất ưu đãi Tết 2027 tại Nemark — Hoàn 100% cọc nếu chưa chốt triển khai.',
  demoUrl: '/mau-website',
  image: '/banner/tet-promo-2027.png',
  mainImages: ['/banner/tet-promo-2027.png'],
  features: [],
  details: [],
  tags: ['Tết 2027'],
  rating: 5.0,
  likes: 180,
}

const DEFAULT_PROMO_TEMPLATE_EN: WebsiteTemplate = {
  slug: 'spring-launch-2027-special',
  title: 'Spring 2027 Launch Special — Custom Web & .COM Domain',
  category: 'Spring Special',
  categoryId: 'thiet-ke-website',
  categoryLabel: 'Early Bird Bonus',
  subcategories: [],
  price: 'From $59 USD',
  time: '3 - 5 days',
  description: 'Reserve your early priority web launch slot at Nemark — 100% refundable deposit before kickoff.',
  demoUrl: '/en/mau-website',
  image: '/banner/tet-promo-2027.png',
  mainImages: ['/banner/tet-promo-2027.png'],
  features: [],
  details: [],
  tags: ['Spring 2027'],
  rating: 5.0,
  likes: 180,
}

export default function HomeClient() {
  const locale = useLocale()
  const isEn = locale === 'en'
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false)
  const [depositTemplate, setDepositTemplate] = useState<WebsiteTemplate>(
    isEn ? DEFAULT_PROMO_TEMPLATE_EN : DEFAULT_PROMO_TEMPLATE_VI
  )

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    })
  }, [])

  const openDepositWithService = (serviceLabel?: string) => {
    const baseTpl = isEn ? DEFAULT_PROMO_TEMPLATE_EN : DEFAULT_PROMO_TEMPLATE_VI
    setDepositTemplate({
      ...baseTpl,
      title: serviceLabel
        ? isEn
          ? `Lock Priority Offer: ${serviceLabel}`
          : `Giữ suất ưu đãi: ${serviceLabel}`
        : baseTpl.title,
    })
    setIsDepositModalOpen(true)
  }

  return (
    <div className="min-h-screen overflow-x-clip">
      <Header onOpenContactModal={() => setIsContactModalOpen(true)} />
      <Banner />
      <Introduction1 />
      <Project />
      <Introduction2 />
      <Solutions />
      <Partner />
      <Services />
      <Feedback />
      <News />
      <Footer />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        onOpenDeposit={(svc) => openDepositWithService(svc)}
      />

      <OrderDepositModal
        isOpen={isDepositModalOpen}
        onClose={() => setIsDepositModalOpen(false)}
        template={depositTemplate}
      />

      <TetPromoPopup
        onOpenConsult={() => setIsContactModalOpen(true)}
        onOpenDeposit={() => openDepositWithService('Ưu Đãi Khai Xuân Tết 2027')}
      />
    </div>
  )
}
