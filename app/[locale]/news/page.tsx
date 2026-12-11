import type { Metadata } from 'next'
import { getAllBlogs } from '@/lib/db/blogs'
import NewsListClient, { NewsBlogItem } from '@/components/news/NewsListClient'
import { generateRouteMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('news', params)
}

export default async function NewsPage() {
    const { data } = await getAllBlogs()
    const blogs: NewsBlogItem[] = (data || []).map((b) => ({
        id: b.id,
        title: b.title,
        meta_des: b.meta_des,
        main_content: b.main_content,
        created_by: b.created_by,
        image_url: b.image_url,
        created_at: b.created_at ? new Date(b.created_at).toISOString() : new Date().toISOString(),
    }))

    return (
        <>
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'Tin tức & Bài viết', path: '/news' },
                ])}
            />
            <NewsListClient initialBlogs={blogs} />
        </>
    )
}
