import { NextResponse } from 'next/server'
import { getAllWebsiteTemplates, createWebsiteTemplate } from '@/lib/db/website-templates'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'

export async function GET(request: Request) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const { searchParams } = new URL(request.url)
        const search = searchParams.get('search') || undefined
        const category = searchParams.get('category') || undefined
        const featuredOnly = searchParams.get('featured') === 'true'

        const { data, error } = await getAllWebsiteTemplates({
            search,
            category,
            featuredOnly
        })

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ data })
    } catch (error: any) {
        console.error('Admin GET portfolio error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const body = await request.json()
        let {
            title,
            slug,
            category,
            category_id,
            category_label,
            subcategories,
            price,
            time,
            description,
            demo_url,
            image,
            main_images,
            features,
            details,
            tags,
            rating,
            likes,
            is_featured,
            display_order,
        } = body

        if (!title || !image) {
            return NextResponse.json(
                { error: 'Tiêu đề và Ảnh thumbnail là bắt buộc' },
                { status: 400 }
            )
        }

        // Tự động tạo slug nếu không có
        if (!slug) {
            slug = title
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[đĐ]/g, 'd')
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '')
        }

        // Map category label nếu chưa có
        const categoryMap: Record<string, { id: string; label: string }> = {
            selling: { id: 'ban-hang', label: 'Bán hàng' },
            interior: { id: 'noi-that', label: 'Nội thất' },
            realEstate: { id: 'bat-dong-san', label: 'Bất động sản' },
            intro: { id: 'gioi-thieu', label: 'Giới thiệu' },
            education: { id: 'giao-duc', label: 'Giáo dục' },
        }

        const catInfo = categoryMap[category] || { id: 'ban-hang', label: 'Bán hàng' }
        if (!category_id) category_id = catInfo.id
        if (!category_label) category_label = catInfo.label

        const { data, error } = await createWebsiteTemplate({
            slug,
            title,
            category: category || 'selling',
            category_id,
            category_label,
            subcategories: subcategories || [],
            price: price || 'Liên hệ',
            time: time || '3-5 ngày',
            description: description || '',
            demo_url: demo_url || `/mau-website/${slug}`,
            image,
            main_images: main_images || [image],
            features: features || [],
            details: details || [],
            tags: tags || [],
            rating: rating !== undefined ? Number(rating) : 5.0,
            likes: likes !== undefined ? Number(likes) : 100,
            is_featured: is_featured !== undefined ? Boolean(is_featured) : true,
            display_order: display_order !== undefined ? Number(display_order) : 0,
        })

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ data }, { status: 201 })
    } catch (error: any) {
        console.error('Admin POST portfolio error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
