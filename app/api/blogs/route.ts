import { NextRequest, NextResponse } from 'next/server'
import { getAllBlogs, getBlogById } from '@/lib/db/blogs'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const limitParam = searchParams.get('limit')
        const limit = limitParam ? Math.min(Math.max(parseInt(limitParam, 10) || 12, 1), 100) : 50

        const { data, error } = await getAllBlogs()
        if (error) {
            return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 })
        }

        return NextResponse.json({ data: (data || []).slice(0, limit) })
    } catch (error) {
        console.error('Database error:', error)
        return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 })
    }
}
