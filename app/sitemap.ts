import type { MetadataRoute } from 'next'
import { getAllWebsiteTemplates } from '@/lib/db/website-templates'
import { getAllBlogs } from '@/lib/db/blogs'
import { getSiteSettings } from '@/lib/services/site-settings'
import { TRANSLATED_EN_PATHS } from '@/lib/seo/metadata'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://nemarkdigital.com'
    const settings = await getSiteSettings()

    const coreRoutes = [
        '',
        '/about',
        '/careers',
        '/projects',
        '/news',
        '/mau-website',
        '/dich-vu/thiet-ke-website',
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
        '/solutions/startup',
        '/solutions/sme',
        '/solutions/digital-branding',
        '/solutions/digital-conversion',
        '/solutions/online-sales',
        '/landing/nemark-digital-crm',
        '/landing/shop-cay-thue-blox-fruit',
        '/landing/cheatstore-ipa',
        '/landing/hoanvi-discord-bot-v2',
        '/ho-tro/chinh-sach-bao-mat',
        '/ho-tro/chinh-sach-thanh-toan',
        '/ho-tro/chinh-sach-bao-hanh',
        '/ho-tro/quy-trinh-ban-giao',
        '/ho-tro/khieu-nai-su-co',
        '/ho-tro/hoa-don-vat',
        '/ho-tro/gop-y-dich-vu',
        '/ho-tro/dieu-khoan-su-dung',
        '/ho-tro/cau-hoi-thuong-gap',
    ]

    if (settings.enableCoursesModule) {
        coreRoutes.push('/courses')
    }

    const entries: MetadataRoute.Sitemap = []
    const now = new Date()

    for (const route of coreRoutes) {
        const viUrl = `${baseUrl}${route}`
        const enUrl = `${baseUrl}/en${route}`
        const hasEn = TRANSLATED_EN_PATHS.has(route)

        const alternates = hasEn
            ? {
                  languages: {
                      'vi-VN': viUrl,
                      'en-US': enUrl,
                  },
              }
            : undefined

        entries.push({
            url: viUrl,
            lastModified: now,
            changeFrequency: route === '' ? 'daily' : 'weekly',
            priority:
                route === ''
                    ? 1.0
                    : route.startsWith('/mau-website') ||
                      route.startsWith('/services') ||
                      route.startsWith('/dich-vu')
                    ? 0.85
                    : 0.7,
            ...(alternates ? { alternates } : {}),
        })

        if (hasEn) {
            entries.push({
                url: enUrl,
                lastModified: now,
                changeFrequency: route === '' ? 'daily' : 'weekly',
                priority: route === '' ? 0.95 : 0.8,
                alternates,
            })
        }
    }

    try {
        const [{ data: templates }, { data: blogs }] = await Promise.all([
            getAllWebsiteTemplates({ activeOnly: true }),
            getAllBlogs(),
        ])

        for (const tpl of templates || []) {
            if (!tpl.slug) continue
            entries.push({
                url: `${baseUrl}/mau-website/${tpl.slug}`,
                lastModified: tpl.updated_at ? new Date(tpl.updated_at) : now,
                changeFrequency: 'weekly',
                priority: 0.8,
            })
        }

        for (const blog of blogs || []) {
            entries.push({
                url: `${baseUrl}/news/${blog.id}`,
                lastModified: blog.created_at ? new Date(blog.created_at) : now,
                changeFrequency: 'monthly',
                priority: 0.65,
            })
        }
    } catch {
        // Sitemap falls back gracefully to static routes if DB unreachable during build
    }

    return entries
}
