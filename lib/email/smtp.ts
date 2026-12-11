import nodemailer from 'nodemailer'
import { getSiteSettings } from '@/lib/services/site-settings'

function escapeHtml(text: string): string {
    return (text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
}

export async function createSmtpTransporter(override?: {
    host?: string
    port?: number
    secure?: boolean
    user?: string
    pass?: string
}) {
    const settings = await getSiteSettings()
    const host = override?.host || settings.smtpHost || process.env.SMTP_HOST || ''
    const port = Number(override?.port ?? (settings.smtpPort || process.env.SMTP_PORT || 465))
    const secure =
        override?.secure !== undefined
            ? override.secure
            : port === 465
            ? true
            : settings.smtpSecure
    const user = override?.user || settings.smtpUser || process.env.SMTP_USER || ''
    const pass = override?.pass || settings.smtpPass || process.env.SMTP_PASS || ''

    if (!host || !user || !pass) {
        return null
    }

    return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
    })
}

export async function sendSmtpEmail({
    to,
    subject,
    html,
    replyTo,
}: {
    to: string
    subject: string
    html: string
    replyTo?: string
}): Promise<{ ok: boolean; error?: string }> {
    try {
        const settings = await getSiteSettings()
        if (!settings.smtpEnabled && !process.env.SMTP_USER) {
            return { ok: false, error: 'SMTP chưa được bật trong Admin Settings' }
        }

        const transporter = await createSmtpTransporter()
        if (!transporter) {
            return { ok: false, error: 'Chưa cấu hình đầy đủ SMTP_HOST / SMTP_USER / SMTP_PASS' }
        }

        const fromEmail = settings.smtpFromEmail || settings.smtpUser || process.env.SMTP_USER || settings.supportEmail
        const fromName = settings.smtpFromName || settings.companyName

        await transporter.sendMail({
            from: `"${fromName}" <${fromEmail}>`,
            to,
            subject,
            html,
            ...(replyTo ? { replyTo } : {}),
        })

        return { ok: true }
    } catch (err) {
        console.error('[SMTP Send Error]:', err)
        return {
            ok: false,
            error: err instanceof Error ? err.message : 'SMTP send failed',
        }
    }
}

export async function sendLeadNotificationEmails(params: {
    fullname: string
    email?: string
    phone: string
    service: string
    message?: string
    isDeposit?: boolean
    depositCode?: string
    depositAmount?: number
}) {
    const settings = await getSiteSettings()
    if (!settings.smtpEnabled) return

    const adminEmail = settings.supportEmail || process.env.ADMIN_NOTIFICATION_EMAIL
    const cleanEmail = params.email && params.email !== 'Chưa cung cấp' && params.email.includes('@')
        ? params.email.trim()
        : ''

    if (adminEmail) {
        const titlePrefix = params.isDeposit ? '💰 [ĐẶT CỌC GIỮ MẪU]' : '📩 [KHÁCH TƯ VẤN MỚI]'
        const adminHtml = `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
                <div style="background:#0f172a;color:#fff;padding:18px 24px">
                    <h2 style="margin:0;font-size:18px">${titlePrefix} - ${escapeHtml(settings.companyName)}</h2>
                </div>
                <div style="padding:20px 24px;line-height:1.6;color:#1e293b">
                    <p><strong>Khách hàng:</strong> ${escapeHtml(params.fullname)}</p>
                    <p><strong>Số điện thoại / Zalo:</strong> ${escapeHtml(params.phone)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(cleanEmail || 'Chưa cung cấp')}</p>
                    <p><strong>Nhu cầu / Sản phẩm:</strong> ${escapeHtml(params.service)}</p>
                    ${params.isDeposit && params.depositCode ? `<p><strong>Mã đặt cọc:</strong> ${escapeHtml(params.depositCode)} (${(params.depositAmount || 100000).toLocaleString('vi-VN')} VNĐ)</p>` : ''}
                    <p><strong>Ghi chú:</strong><br/>${escapeHtml(params.message || 'Không có ghi chú')}</p>
                </div>
            </div>
        `
        await sendSmtpEmail({
            to: adminEmail,
            subject: `${titlePrefix} ${params.fullname} - ${params.phone}`,
            html: adminHtml,
            ...(cleanEmail ? { replyTo: cleanEmail } : {}),
        })
    }

    if (cleanEmail) {
        const customerHtml = `
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
                <div style="background:#0284c7;color:#fff;padding:20px 24px">
                    <h2 style="margin:0;font-size:18px">Cảm ơn ${escapeHtml(params.fullname)} đã liên hệ ${escapeHtml(settings.companyName)}</h2>
                </div>
                <div style="padding:20px 24px;line-height:1.6;color:#1e293b">
                    <p>Chúng tôi đã tiếp nhận yêu cầu của bạn đối với dịch vụ: <strong>${escapeHtml(params.service)}</strong>.</p>
                    <p>Đội ngũ chuyên viên kỹ thuật sẽ liên hệ hỗ trợ bạn trong vòng 15 phút qua SĐT/Zalo <strong>${escapeHtml(params.phone)}</strong>.</p>
                    <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0"/>
                    <p style="font-size:13px;color:#475569">
                        Hotline / Zalo hỗ trợ nhanh: <strong>${escapeHtml(settings.hotline)}</strong><br/>
                        Ngân hàng thụ hưởng: <strong>${escapeHtml(settings.bankName)}</strong> — STK: <strong>${escapeHtml(settings.bankAccountNo)}</strong> (${escapeHtml(settings.bankAccountName)})
                    </p>
                </div>
            </div>
        `
        await sendSmtpEmail({
            to: cleanEmail,
            subject: `[${settings.companyName}] Xác nhận yêu cầu: ${params.service}`,
            html: customerHtml,
        })
    }
}
