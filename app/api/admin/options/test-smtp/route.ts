import { NextResponse } from 'next/server'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'
import { createSmtpTransporter } from '@/lib/email/smtp'
import { getSiteSettings } from '@/lib/services/site-settings'

export async function POST(request: Request) {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const body = await request.json().catch(() => ({}))
        const settings = await getSiteSettings()

        const host = body.host || settings.smtpHost
        const port = Number(body.port ?? settings.smtpPort ?? 465)
        const secure = body.secure !== undefined ? Boolean(body.secure) : port === 465
        const user = body.user || settings.smtpUser
        const pass = body.pass || settings.smtpPass
        const to = body.to || settings.supportEmail || user

        if (!host || !user || !pass) {
            return NextResponse.json(
                { ok: false, error: 'Vui lòng nhập đầy đủ SMTP Host, Tài khoản Email (User) và App Password!' },
                { status: 400 }
            )
        }

        const transporter = await createSmtpTransporter({ host, port, secure, user, pass })
        if (!transporter) {
            return NextResponse.json({ ok: false, error: 'Không khởi tạo được kết nối SMTP' }, { status: 400 })
        }

        await transporter.verify()

        const fromEmail = body.fromEmail || settings.smtpFromEmail || user
        const fromName = body.fromName || settings.smtpFromName || settings.companyName

        await transporter.sendMail({
            from: `"${fromName}" <${fromEmail}>`,
            to,
            subject: `[TEST SMTP] Kết nối Email thành công từ ${settings.companyName}`,
            html: `
                <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:20px;border:1px solid #cbd5e1;border-radius:12px">
                    <h2 style="color:#0284c7;margin-top:0">✅ Kết nối Email SMTP Thành Công!</h2>
                    <p>Hệ thống gửi mail tự động của <strong>${settings.companyName}</strong> đã hoạt động bình thường.</p>
                    <p style="font-size:13px;color:#475569">Host: ${host}:${port} • User: ${user}</p>
                </div>
            `,
        })

        return NextResponse.json({ ok: true, message: `Đã gửi email thử nghiệm thành công tới ${to}` })
    } catch (error) {
        console.error('Test SMTP error:', error)
        return NextResponse.json(
            {
                ok: false,
                error: error instanceof Error ? error.message : 'Kết nối SMTP thất bại',
            },
            { status: 400 }
        )
    }
}
