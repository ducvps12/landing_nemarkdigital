import { getSiteSettings } from '@/lib/services/site-settings'

function escapeHtml(text: string): string {
    return (text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
}

/**
 * Send instant lead/contact/payment notifications to Telegram Bot using live DB Options (with env fallback).
 */
export async function sendTelegramNotification(message: string): Promise<boolean> {
    try {
        const settings = await getSiteSettings()
        const token = settings.telegramBotToken || process.env.TELEGRAM_BOT_TOKEN
        const chatId = settings.adminTelegramId || process.env.ADMIN_TELEGRAM_ID

        if (!token || !chatId) {
            console.warn('Telegram bot credentials not configured')
            return false
        }

        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: 'HTML',
                disable_web_page_preview: true,
            }),
        })

        const data = await res.json()
        if (!data.ok) {
            console.error('Telegram API response error:', data)
            return false
        }

        return true
    } catch (error) {
        console.error('Failed to send Telegram notification:', error)
        return false
    }
}

export function formatContactNotification(data: {
    fullname: string
    email?: string
    phone?: string
    service?: string
    message?: string
    sourcePage?: string
}): string {
    const time = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })

    return `🔥 <b>CÓ KHÁCH HÀNG MỚI LIÊN HỆ - NEMARK</b>
━━━━━━━━━━━━━━━━━━━━━
👤 <b>Họ tên:</b> ${escapeHtml(data.fullname || 'Chưa cung cấp')}
📞 <b>Số điện thoại (Zalo):</b> <code>${escapeHtml(data.phone || 'Chưa cung cấp')}</code>
📧 <b>Email:</b> ${escapeHtml(data.email || 'Chưa cung cấp')}
💼 <b>Dịch vụ / Mẫu:</b> ${escapeHtml(data.service || 'Tư vấn tổng thể')}${data.sourcePage ? `\n🔗 <b>Nguồn trang:</b> ${escapeHtml(data.sourcePage)}` : ''}
📝 <b>Nội dung / Ghi chú:</b>
<i>${escapeHtml(data.message || 'Không có ghi chú thêm')}</i>
━━━━━━━━━━━━━━━━━━━━━
⏰ <b>Thời gian:</b> ${time}
🌐 <b>Website:</b> nemarkdigital.com`
}

export function formatOrderDepositNotification(data: {
    fullname: string
    phone: string
    email?: string
    templateTitle: string
    templateSlug: string
    depositAmount: number
    paymentCode: string
    notes?: string
}): string {
    const time = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })

    return `💎 <b>CÓ ĐƠN ĐẶT CỌC MẪU WEBSITE - NEMARK</b>
━━━━━━━━━━━━━━━━━━━━━
📑 <b>Mẫu Website:</b> ${escapeHtml(data.templateTitle)} (<code>${escapeHtml(data.templateSlug)}</code>)
💰 <b>Số tiền cọc:</b> <b>${Number(data.depositAmount || 100000).toLocaleString('vi-VN')} đ</b> (Hoàn cọc khi chốt hợp đồng)
🔖 <b>Mã cọc:</b> <code>${escapeHtml(data.paymentCode)}</code>
━━━━━━━━━━━━━━━━━━━━━
👤 <b>Khách hàng:</b> ${escapeHtml(data.fullname)}
📞 <b>Số điện thoại (Zalo):</b> <code>${escapeHtml(data.phone)}</code>
📧 <b>Email:</b> ${escapeHtml(data.email || 'Không cung cấp')}
📝 <b>Yêu cầu / Ghi chú:</b>
<i>${escapeHtml(data.notes || 'Không có ghi chú thêm')}</i>
━━━━━━━━━━━━━━━━━━━━━
⏰ <b>Thời gian:</b> ${time}
👉 <i>Admin vui lòng mở Zalo <b>${escapeHtml(data.phone)}</b> để tư vấn chi tiết và gửi demo cho khách!</i>`
}
