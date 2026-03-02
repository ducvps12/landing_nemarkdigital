import { NextRequest, NextResponse } from 'next/server'
import { createCustomerInfo } from '@/lib/db/customer-infos'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()

        // Validate required fields
        const { name, email, phone, service, message } = body

        if (!name || !email || !phone || !service) {
            return NextResponse.json(
                { error: 'Vui lòng điền đầy đủ thông tin bắt buộc' },
                { status: 400 }
            )
        }

        // Map form fields to database schema
        const customerData = {
            fullname: name,
            email: email,
            phone_number: phone,
            product: service,
            customer_message: message || ''
        }

        // Save to database
        const result = await createCustomerInfo(customerData)

        if (result.error) {
            console.error('Database error:', result.error)
            return NextResponse.json(
                { error: 'Có lỗi xảy ra khi lưu thông tin. Vui lòng thử lại sau.' },
                { status: 500 }
            )
        }

        return NextResponse.json(
            {
                success: true,
                message: 'Gửi yêu cầu thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.',
                data: result.data
            },
            { status: 201 }
        )
    } catch (error) {
        console.error('API error:', error)
        return NextResponse.json(
            { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
            { status: 500 }
        )
    }
}
