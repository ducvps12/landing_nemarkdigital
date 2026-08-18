import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://nemark.vn'

    // Static pages
    const staticPages = [
        '',
        '/about',
        '/careers',
        '/projects',
        '/news',
        '/mau-website',
        '/blogs',
    ]

    // Service pages
    const servicePages = [
        '/services/website-maintenance',
        '/services/website-operation',
        '/services/app-design',
        '/services/api-integration',
        '/services/seo',
        '/services/update-optimization',
        '/services/business-email',
        '/services/domain-hosting',
        '/services/vps',
        '/services/proxy',
        '/services/infra-management',
        '/services/system-security',
    ]

    // Solution pages
    const solutionPages = [
        '/solutions/startup',
        '/solutions/sme',
        '/solutions/digital-branding',
        '/solutions/digital-conversion',
        '/solutions/online-sales',
    ]

    // Service detail pages (dich-vu)
    const dichVuPages = [
        '/dich-vu',
    ]

    // Course pages
    const coursePages = [
        '/courses',
    ]

    const allPages = [
        ...staticPages,
        ...servicePages,
        ...solutionPages,
        ...dichVuPages,
        ...coursePages,
    ]

    return allPages.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1 : route.startsWith('/services') ? 0.8 : 0.7,
    }))
}
