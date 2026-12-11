import React from 'react'
import { SITE_URL } from '@/lib/seo/metadata'
import type { PublicSiteSettings } from '@/lib/services/site-settings'

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    )
}

export function buildOrganizationGraph(settings: PublicSiteSettings, locale = 'vi') {
    const isEn = locale === 'en'
    const teleUser = (settings.telegramBotUsername || '@cloudfy07').replace(/^@/, '')
    const telegramUrl = `https://t.me/${teleUser}`

    const sameAs = [settings.facebookUrl, settings.tiktokUrl, settings.youtubeUrl, telegramUrl].filter(
        (u) => Boolean(u) && u.startsWith('http')
    )

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': ['Organization', 'ProfessionalService'],
                '@id': `${SITE_URL}/#organization`,
                name: settings.companyName,
                url: SITE_URL,
                logo: {
                    '@type': 'ImageObject',
                    url: `${SITE_URL}/logo.jpg`,
                },
                description: isEn
                    ? 'Global digital engineering agency delivering custom Next.js websites, mobile apps, CRM portals, technical SEO (GEO), and clean IPv4 proxy infrastructure.'
                    : settings.siteDescription,
                email: settings.supportEmail,
                telephone: settings.hotline,
                priceRange: '$$',
                currenciesAccepted: 'VND, USD, USDT',
                paymentAccepted: 'Bank Transfer, VietQR, PayPal, USDT TRC20, Credit Card',
                areaServed: ['VN', 'US', 'SG', 'GB', 'AU', 'Global'],
                contactPoint: [
                    {
                        '@type': 'ContactPoint',
                        telephone: settings.hotline,
                        url: telegramUrl,
                        contactType: 'customer service',
                        areaServed: ['VN', 'US', 'SG', 'GB', 'AU', 'Global'],
                        availableLanguage: ['Vietnamese', 'English'],
                    },
                ],
                ...(sameAs.length > 0 ? { sameAs } : {}),
            },
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                url: isEn ? `${SITE_URL}/en` : SITE_URL,
                name: settings.companyName,
                publisher: { '@id': `${SITE_URL}/#organization` },
                inLanguage: ['vi-VN', 'en-US'],
                potentialAction: {
                    '@type': 'SearchAction',
                    target: isEn
                        ? `${SITE_URL}/en/mau-website?q={search_term_string}`
                        : `${SITE_URL}/mau-website?q={search_term_string}`,
                    'query-input': 'required name=search_term_string',
                },
            },
        ],
    }
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`,
        })),
    }
}

export function buildArticleSchema({
    id,
    title,
    description,
    image,
    author,
    datePublished,
}: {
    id: number | string
    title: string
    description: string
    image?: string
    author?: string
    datePublished?: string
}) {
    const fullImg = image
        ? image.startsWith('http')
            ? image
            : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`
        : `${SITE_URL}/logo.jpg`

    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        mainEntityOfPage: `${SITE_URL}/news/${id}`,
        headline: title,
        description,
        image: [fullImg],
        datePublished: datePublished || new Date().toISOString(),
        dateModified: datePublished || new Date().toISOString(),
        author: {
            '@type': 'Person',
            name: author || 'Nemark Digital Team',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Nemark Digital Solutions',
            logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/logo.jpg`,
            },
        },
    }
}

export function buildProductSchema({
    slug,
    name,
    description,
    image,
    category,
    priceVnd = 3900000,
    rating = 4.9,
}: {
    slug: string
    name: string
    description: string
    image?: string
    category?: string
    priceVnd?: number
    rating?: number
}) {
    const fullImg = image
        ? image.startsWith('http')
            ? image
            : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`
        : `${SITE_URL}/logo.jpg`

    return {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name,
        applicationCategory: category || 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        url: `${SITE_URL}/mau-website/${slug}`,
        description,
        image: fullImg,
        offers: {
            '@type': 'Offer',
            price: String(priceVnd),
            priceCurrency: 'VND',
            availability: 'https://schema.org/InStock',
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: String(rating),
            reviewCount: '28',
        },
    }
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
            },
        })),
    }
}
