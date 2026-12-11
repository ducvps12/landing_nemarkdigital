import { NextRequest, NextResponse } from 'next/server'
import { getAllOptions, createOption, updateOptionByCode, getOptionByCode } from '@/lib/db/options'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'
import {
    defaultSystemOptionDefinitions,
    invalidateSiteSettingsCache,
} from '@/lib/services/site-settings'

export const defaultSystemOptions = defaultSystemOptionDefinitions

export async function GET() {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        let { data, error } = await getAllOptions()
        if (error) {
            return NextResponse.json({ error: String(error) }, { status: 500 })
        }

        const existingCodes = new Set((data || []).map((o) => o.option_code))
        let seededAny = false
        for (const item of defaultSystemOptionDefinitions) {
            if (!existingCodes.has(item.option_code)) {
                await createOption(item)
                seededAny = true
            }
        }

        if (seededAny) {
            const res = await getAllOptions()
            data = res.data
            invalidateSiteSettingsCache()
        }

        return NextResponse.json({ data: data || [] })
    } catch (error) {
        console.error('Get options error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function POST(request: NextRequest) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const body = await request.json()
        const items = Array.isArray(body) ? body : [body]

        for (const item of items) {
            if (!item.option_code) continue
            const existing = await getOptionByCode(item.option_code)
            if (existing.data) {
                await updateOptionByCode(item.option_code, {
                    option_value: String(item.option_value ?? ''),
                    description: item.description || existing.data.description,
                })
            } else {
                await createOption({
                    option_code: item.option_code,
                    option_value: String(item.option_value ?? ''),
                    description: item.description || '',
                })
            }
        }

        invalidateSiteSettingsCache()
        const { data } = await getAllOptions()
        return NextResponse.json({ success: true, data })
    } catch (error) {
        console.error('Update options error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
