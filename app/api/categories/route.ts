import { NextResponse } from 'next/server'
import { getActiveCategories } from '@/lib/db/website-categories'

const FALLBACK_CATEGORIES = [
    { id: 1, key_name: 'selling', name: 'Bán hàng', show_on_home: true, is_active: true, display_order: 1 },
    { id: 2, key_name: 'interior', name: 'Nội thất', show_on_home: true, is_active: true, display_order: 2 },
    { id: 3, key_name: 'realEstate', name: 'Bất động sản', show_on_home: true, is_active: true, display_order: 3 },
    { id: 4, key_name: 'intro', name: 'Giới thiệu', show_on_home: true, is_active: true, display_order: 4 },
    { id: 5, key_name: 'education', name: 'Giáo dục', show_on_home: true, is_active: true, display_order: 5 },
    { id: 6, key_name: 'thoi-trang', name: 'Thời trang', show_on_home: true, is_active: true, display_order: 6 },
    { id: 7, key_name: 'my-pham', name: 'Mỹ phẩm', show_on_home: true, is_active: true, display_order: 7 },
]

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const homeOnly = searchParams.get('home') === 'true'

        const { data, error } = await getActiveCategories(homeOnly)

        if (error || !data || data.length === 0) {
            const fallback = homeOnly ? FALLBACK_CATEGORIES.filter(c => c.show_on_home) : FALLBACK_CATEGORIES
            return NextResponse.json({ data: fallback, fallback: true })
        }

        return NextResponse.json({ data, fallback: false })
    } catch (error: any) {
        console.error('Public GET categories error, using fallback:', error)
        return NextResponse.json({ data: FALLBACK_CATEGORIES, fallback: true })
    }
}
