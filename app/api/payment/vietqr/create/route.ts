import { NextRequest, NextResponse } from 'next/server'
import { vnBankService } from '@/lib/payment/vnbank'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const amountVnd = Number(body.amountVnd || body.amount || 0)
        const memo = body.memo || `NEMARK${Math.floor(100000 + Math.random() * 900000)}`

        const bankInfo = await vnBankService.getBankInfoAsync()
        const qrUrl = vnBankService.generateVietQRUrl({
            amountVnd,
            memo,
            bankInfo,
        })

        return NextResponse.json({
            success: true,
            qrUrl,
            memo,
            amountVnd,
            bankId: bankInfo.bankId,
            bankName: bankInfo.bankName,
            accountNo: bankInfo.accountNo,
            accountName: bankInfo.accountName,
        })
    } catch (error) {
        console.error('[VietQR Create Error]:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
