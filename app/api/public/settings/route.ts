import { NextResponse } from 'next/server'
import { getPublicSiteSettings } from '@/lib/services/site-settings'

export async function GET() {
    try {
        const settings = await getPublicSiteSettings()
        return NextResponse.json({ data: settings })
    } catch (error) {
        console.error('[Public Settings Error]:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
