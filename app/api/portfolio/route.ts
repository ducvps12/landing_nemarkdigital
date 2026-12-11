import { NextResponse } from 'next/server'
import { getAllWebsiteTemplates, getWebsiteTemplateBySlug } from '@/lib/db/website-templates'
import { websiteTemplates } from '@/lib/websiteData'

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const slug = searchParams.get('slug')
        const category = searchParams.get('category') || undefined
        const featuredOnly = searchParams.get('featured') === 'true'

        if (slug) {
            const { data: item, error: itemError } = await getWebsiteTemplateBySlug(slug)
            if (!itemError && item && item.is_active) {
                return NextResponse.json({ data: item, fallback: false })
            }
            const fallbackItem = websiteTemplates.find(t => t.slug === slug)
            if (fallbackItem) {
                return NextResponse.json({ data: fallbackItem, fallback: true })
            }
            return NextResponse.json({ data: null, error: 'Not found' }, { status: 404 })
        }

        const { data, error } = await getAllWebsiteTemplates({
            activeOnly: true,
            featuredOnly,
            category
        })

        if (error || !data || data.length === 0) {
            // Fallback an toàn về dữ liệu tĩnh mặc định
            let fallbackData = websiteTemplates.map((t, idx) => ({
                id: idx + 1,
                slug: t.slug,
                title: t.title,
                category: t.category,
                category_id: t.categoryId,
                category_label: t.categoryLabel,
                subcategories: t.subcategories,
                price: t.price,
                time: t.time,
                description: t.description,
                demo_url: t.demoUrl,
                image: t.image,
                main_images: t.mainImages,
                features: t.features,
                details: t.details,
                tags: t.tags,
                rating: t.rating,
                likes: t.likes,
                is_featured: true,
                display_order: idx
            }))

            if (category && category !== 'all' && category !== 'Tất cả') {
                fallbackData = fallbackData.filter(
                    item => item.category === category || item.category_id === category || item.category_label === category
                )
            }

            return NextResponse.json({ data: fallbackData, fallback: true })
        }

        return NextResponse.json({ data, fallback: false })
    } catch (error: any) {
        console.error('Public GET portfolio error, falling back:', error)
        return NextResponse.json({ data: websiteTemplates, fallback: true })
    }
}
