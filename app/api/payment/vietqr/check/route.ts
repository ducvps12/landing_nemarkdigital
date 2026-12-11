import { NextRequest, NextResponse } from 'next/server'
import { vnBankService } from '@/lib/payment/vnbank'
import { sendTelegramNotification } from '@/lib/telegram'
import { sendSmtpEmail } from '@/lib/email/smtp'
import { getSiteSettings } from '@/lib/services/site-settings'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const memo = body.memo
        const minAmountVnd = Number(body.minAmountVnd || body.amountVnd || 0)

        if (!memo) {
            return NextResponse.json({ error: 'Memo is required' }, { status: 400 })
        }

        const [result, bankInfo] = await Promise.all([
            vnBankService.checkPayment({ memo, minAmountVnd }),
            vnBankService.getBankInfoAsync(),
        ])

        if (result.paid && result.transaction) {
            try {
                const text =
                    `💰 <b>XÁC NHẬN THANH TOÁN ${bankInfo.bankName.toUpperCase()} THÀNH CÔNG</b>\n` +
                    `━━━━━━━━━━━━━━━━━━━\n` +
                    `👤 <b>Chủ TK:</b> ${bankInfo.accountName}\n` +
                    `🏦 <b>STK:</b> ${bankInfo.accountNo} (${bankInfo.bankId})\n` +
                    `💵 <b>Số tiền:</b> ${Number(result.transaction.creditAmount).toLocaleString('vi-VN')} VNĐ\n` +
                    `📝 <b>Nội dung:</b> ${result.transaction.description}\n` +
                    `🔢 <b>Mã giao dịch:</b> ${result.transaction.tranId}\n` +
                    `⏰ <b>Thời gian:</b> ${result.transaction.transactionDate || new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}`

                await sendTelegramNotification(text)

                const settings = await getSiteSettings()
                if (settings.smtpEnabled && settings.supportEmail) {
                    await sendSmtpEmail({
                        to: settings.supportEmail,
                        subject: `[VietQR ${bankInfo.bankId}] Nhận ${Number(result.transaction.creditAmount).toLocaleString('vi-VN')}đ - ${result.transaction.tranId}`,
                        html: `<div style="font-family:Arial,sans-serif;padding:16px"><h3>Xác nhận thanh toán ${bankInfo.bankName} thành công</h3><p><b>STK:</b> ${bankInfo.accountNo} (${bankInfo.accountName})</p><p><b>Số tiền:</b> ${Number(result.transaction.creditAmount).toLocaleString('vi-VN')} VNĐ</p><p><b>Nội dung:</b> ${result.transaction.description}</p><p><b>Mã GD:</b> ${result.transaction.tranId}</p></div>`,
                    })
                }
            } catch (err) {
                console.warn('[Telegram/SMTP Alert Error]:', err)
            }
        }

        return NextResponse.json({
            paid: result.paid,
            transaction: result.transaction || null,
        })
    } catch (error) {
        console.error('[VietQR Check Error]:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
