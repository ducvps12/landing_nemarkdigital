import type { Metadata } from 'next'
import { getWebsiteTemplateBySlug } from '@/lib/db/website-templates'
import { websiteDatabase, defaultTemplate } from '@/lib/websiteData'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildProductSchema, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

async function resolveTemplate(slug: string) {
    try {
        const { data } = await getWebsiteTemplateBySlug(slug)
        if (data) return data
    } catch {
        // Fallback to static catalog
    }
    return websiteDatabase[slug] || {
        ...defaultTemplate,
        slug,
        title: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    }
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { locale, slug } = await params
    const tpl = await resolveTemplate(slug)
    const categoryLabel = (tpl as any).category_label || (tpl as any).categoryLabel || 'Website'
    const desc =
        tpl.description ||
        `Xem trước giao diện ${tpl.title} chuẩn UX/UI, tối ưu Mobile & SEO. Hỗ trợ tùy chỉnh theo yêu cầu và bàn giao nhanh tại Nemark.`

    return buildPageMetadata({
        locale,
        path: `/mau-website/${slug}`,
        title: `${tpl.title} - Mẫu ${categoryLabel} Chuẩn SEO | Nemark`,
        description: desc.slice(0, 160),
        keywords: [tpl.title, `mẫu website ${categoryLabel}`, 'thiết kế web nemark'],
        image: tpl.image || '/logo.jpg',
    })
}

export default async function TemplateSlugLayout({
    params,
    children,
}: {
    params: Promise<{ slug: string }>
    children: React.ReactNode
}) {
    const { slug } = await params
    const tpl = await resolveTemplate(slug)
    const categoryLabel = (tpl as any).category_label || (tpl as any).categoryLabel || 'Website'

    return (
        <>
            <JsonLdScript
                data={buildProductSchema({
                    slug,
                    name: tpl.title,
                    description: tpl.description || tpl.title,
                    image: tpl.image,
                    category: categoryLabel,
                    rating: tpl.rating || 4.9,
                })}
            />
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'Kho mẫu website', path: '/mau-website' },
                    { name: tpl.title, path: `/mau-website/${slug}` },
                ])}
            />
            {children}
        </>
    )
}
