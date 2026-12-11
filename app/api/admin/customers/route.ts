import { NextResponse } from 'next/server'
import { getAllCustomerInfos } from '@/lib/db/customer-infos'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'

// GET all customers
export async function GET() {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const { data, error } = await getAllCustomerInfos()

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ data })
    } catch (error) {
        console.error('Get customers error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
