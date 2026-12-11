import { NextResponse } from 'next/server'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'
import { getSiteSettings } from '@/lib/services/site-settings'

export async function POST(request: Request) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const body = await request.json().catch(() => ({}))
        const settings = await getSiteSettings()
        const token = body.token || settings.telegramBotToken || process.env.TELEGRAM_BOT_TOKEN
        const chatId = body.chatId || settings.adminTelegramId || process.env.ADMIN_TELEGRAM_ID

        if (!token || !chatId) {
            return NextResponse.json(
                { ok: false, error: 'Chưa cấu hình TELEGRAM_BOT_TOKEN hoặc ADMIN_TELEGRAM_ID' },
                { status: 400 }
            )
        }

        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chatId,
                text: '🔔 <b>TEST THÔNG BÁO TỪ NEMARK ADMIN PANEL</b>\n━━━━━━━━━━━━━━━━━━━━\n✅ Kết nối Telegram Bot thành công!\nHệ thống sẵn sàng nhận thông báo khi có khách hàng hoặc đơn đặt cọc mới.',
                parse_mode: 'HTML',
            }),
        })

        const data = await res.json()
        return NextResponse.json(data, { status: data.ok ? 200 : 400 })
    } catch (error) {
        console.error('Test telegram error:', error)
        return NextResponse.json({ ok: false, error: 'Không thể kết nối tới máy chủ Telegram' }, { status: 500 })
    }
}
