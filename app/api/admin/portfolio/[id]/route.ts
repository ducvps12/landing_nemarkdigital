import { NextResponse } from 'next/server'
import { getWebsiteTemplateById, updateWebsiteTemplate, deleteWebsiteTemplate } from '@/lib/db/website-templates'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'

interface Params {
    params: Promise<{ id: string }>
}

export async function GET(request: Request, { params }: Params) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const { id } = await params
        const numericId = parseInt(id, 10)
        if (isNaN(numericId)) {
            return NextResponse.json({ error: 'ID không hợp lệ' }, { status: 400 })
        }

        const { data, error } = await getWebsiteTemplateById(numericId)
        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }
        if (!data) {
            return NextResponse.json({ error: 'Không tìm thấy mẫu website' }, { status: 404 })
        }

        return NextResponse.json({ data })
    } catch (error: any) {
        console.error('Admin GET portfolio [id] error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function PUT(request: Request, { params }: Params) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const { id } = await params
        const numericId = parseInt(id, 10)
        if (isNaN(numericId)) {
            return NextResponse.json({ error: 'ID không hợp lệ' }, { status: 400 })
        }

        const body = await request.json()
        const { data, error } = await updateWebsiteTemplate(numericId, body)

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ data })
    } catch (error: any) {
        console.error('Admin PUT portfolio [id] error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function DELETE(request: Request, { params }: Params) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const { id } = await params
        const numericId = parseInt(id, 10)
        if (isNaN(numericId)) {
            return NextResponse.json({ error: 'ID không hợp lệ' }, { status: 400 })
        }

        const { success, error } = await deleteWebsiteTemplate(numericId)

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ success, message: 'Đã xóa mẫu website thành công' })
    } catch (error: any) {
        console.error('Admin DELETE portfolio [id] error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
