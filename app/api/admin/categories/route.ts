import { NextResponse } from 'next/server'
import { getAllCategories, createCategory } from '@/lib/db/website-categories'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'

export async function GET(request: Request) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const { searchParams } = new URL(request.url)
        const search = searchParams.get('search') || undefined

        const { data, error } = await getAllCategories({ search })

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ data })
    } catch (error: any) {
        console.error('Admin GET categories error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const body = await request.json()
        let { name, key_name, description, icon, is_active, show_on_home, display_order } = body

        if (!name) {
            return NextResponse.json({ error: 'Tên danh mục là bắt buộc' }, { status: 400 })
        }

        if (!key_name) {
            key_name = name
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[đĐ]/g, 'd')
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '')
        }

        const { data, error } = await createCategory({
            name,
            key_name,
            description: description || null,
            icon: icon || null,
            is_active: is_active !== undefined ? Boolean(is_active) : true,
            show_on_home: show_on_home !== undefined ? Boolean(show_on_home) : true,
            display_order: display_order !== undefined ? Number(display_order) : 0,
        })

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ data }, { status: 201 })
    } catch (error: any) {
        console.error('Admin POST categories error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
