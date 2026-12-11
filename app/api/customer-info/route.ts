import { NextRequest, NextResponse } from 'next/server'
import { createCustomerInfo } from '@/lib/db/customer-infos'
import { customerInfoSchema } from '@/lib/validations/customer-info'
import { checkRateLimit, getClientIP } from '@/lib/rate-limit'
import {
    sendTelegramNotification,
    formatContactNotification,
    formatOrderDepositNotification,
} from '@/lib/telegram'
import { sendLeadNotificationEmails } from '@/lib/email/smtp'
import { getSiteSettings } from '@/lib/services/site-settings'

export async function POST(request: NextRequest) {
    try {
        const clientIP = getClientIP(request)
        const rateLimitResult = checkRateLimit(`customer-info:${clientIP}`, {
            maxRequests: 15,
            windowSeconds: 60,
        })

        if (!rateLimitResult.allowed) {
            return NextResponse.json(
                { error: `Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ${rateLimitResult.resetIn} giây.` },
                {
                    status: 429,
                    headers: {
                        'Retry-After': String(rateLimitResult.resetIn),
                    },
                }
            )
        }

        const body = await request.json()
        const parseResult = customerInfoSchema.safeParse(body)

        if (!parseResult.success) {
            const fieldErrors = parseResult.error.flatten().fieldErrors
            const firstMessage = Object.values(fieldErrors).flat()[0] || 'Dữ liệu không hợp lệ'
            return NextResponse.json(
                { error: firstMessage, details: fieldErrors },
                { status: 400 }
            )
        }

        const {
            name,
            email,
            phone,
            service,
            message,
            sourcePage,
            isDeposit,
            templateTitle,
            templateSlug,
            depositCode,
            depositAmount,
        } = parseResult.data

        const settings = await getSiteSettings()
        const effectiveDeposit = depositAmount || settings.depositAmount || 100000

        // Send instant Telegram notification to admin
        try {
            const notifyText =
                isDeposit && templateTitle
                    ? formatOrderDepositNotification({
                          fullname: name,
                          phone,
                          email: email || undefined,
                          templateTitle,
                          templateSlug: templateSlug || '',
                          depositAmount: effectiveDeposit,
                          paymentCode: depositCode || '',
                          notes: message,
                      })
                    : formatContactNotification({
                          fullname: name,
                          email: email || undefined,
                          phone,
                          service,
                          message,
                          sourcePage,
                      })

            await sendTelegramNotification(notifyText)
        } catch (notifyErr) {
            console.error('Failed to dispatch telegram notification:', notifyErr)
        }

        // Send SMTP Email notifications (if SMTP_ENABLED === true in Admin Settings)
        try {
            await sendLeadNotificationEmails({
                fullname: name,
                email: email || undefined,
                phone,
                service,
                message,
                isDeposit: Boolean(isDeposit && templateTitle),
                depositCode,
                depositAmount: effectiveDeposit,
            })
        } catch (smtpErr) {
            console.error('Failed to dispatch SMTP email notification:', smtpErr)
        }

        const normalizedProduct = service.slice(0, 250)
        const fullMessage = sourcePage && !message.includes(sourcePage)
            ? `${message ? message + '\n' : ''}[Trang: ${sourcePage}]`
            : message

        const result = await createCustomerInfo({
            fullname: name.slice(0, 250),
            email: email || 'Chưa cung cấp',
            phone_number: phone.slice(0, 50),
            product: normalizedProduct,
            customer_message: fullMessage || '',
        })

        if (result.error) {
            console.error('DB Error creating customer info:', result.error)
        }

        return NextResponse.json(
            {
                success: true,
                message: 'Gửi yêu cầu thành công! Chúng tôi đã nhận được thông tin và sẽ liên hệ sớm nhất.',
                data: result.data || { fullname: name, email, phone_number: phone, product: normalizedProduct },
            },
            { status: 201 }
        )
    } catch (error) {
        console.error('Route error in customer-info:', error)
        return NextResponse.json(
            { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
            { status: 500 }
        )
    }
}
