import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogById } from '@/lib/db/blogs'
import { NewsBlogItem } from '@/components/news/NewsListClient'
import NewsArticleView from '@/components/news/NewsArticleClient'
import { buildPageMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildArticleSchema, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
    const { locale, slug } = await params
    const id = Number(slug)
    const { data: blog } = Number.isFinite(id) ? await getBlogById(id) : { data: null }

    if (!blog) {
        return buildPageMetadata({
            locale,
            path: `/news/${slug}`,
            title: 'Bài viết không tồn tại | Nemark',
            description: 'Không tìm thấy bài viết theo yêu cầu.',
            noindex: true,
        })
    }

    return buildPageMetadata({
        locale,
        path: `/news/${blog.id}`,
        title: `${blog.title} | Nemark`,
        description: blog.meta_des || blog.title,
        image: blog.image_url || '/logo.jpg',
        type: 'article',
    })
}

export default async function ArticlePage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const id = Number(slug)
    if (!Number.isFinite(id)) {
        notFound()
    }

    const { data: blog } = await getBlogById(id)
    if (!blog) {
        notFound()
    }

    const serializedBlog: NewsBlogItem = {
        id: blog.id,
        title: blog.title,
        meta_des: blog.meta_des,
        main_content: blog.main_content,
        created_by: blog.created_by,
        image_url: blog.image_url,
        created_at: blog.created_at ? new Date(blog.created_at).toISOString() : new Date().toISOString(),
    }

    return (
        <>
            <JsonLdScript
                data={buildArticleSchema({
                    id: serializedBlog.id,
                    title: serializedBlog.title,
                    description: serializedBlog.meta_des || serializedBlog.title,
                    image: serializedBlog.image_url || undefined,
                    author: serializedBlog.created_by,
                    datePublished: serializedBlog.created_at,
                })}
            />
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'Tin tức', path: '/news' },
                    { name: serializedBlog.title, path: `/news/${serializedBlog.id}` },
                ])}
            />
            <NewsArticleView blog={serializedBlog} />
        </>
    )
}
