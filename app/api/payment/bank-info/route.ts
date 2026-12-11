import { NextResponse } from 'next/server'
import { getPaymentConfigAsync } from '@/lib/payment/config'

export async function GET() {
    try {
        const config = await getPaymentConfigAsync()
        return NextResponse.json(config)
    } catch (error) {
        console.error('[Payment Config Error]:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
