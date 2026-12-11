import { z } from 'zod'

const stripHtml = (val: string) => val.trim().replace(/<[^>]*>/g, '')

/**
 * Zod schema for customer contact, quote estimator & template deposit validation.
 */
export const customerInfoSchema = z.object({
    name: z
        .string()
        .min(2, 'Tên phải có ít nhất 2 ký tự')
        .max(100, 'Tên không được vượt quá 100 ký tự')
        .transform(stripHtml),

    email: z
        .union([
            z.string().trim().email('Email không hợp lệ').max(255),
            z.literal(''),
        ])
        .optional()
        .default('')
        .transform((val) => (val ? val.trim().toLowerCase() : '')),

    phone: z
        .string()
        .transform((val) => val.replace(/[\s+().-]/g, '').trim())
        .refine((val) => /^[0-9]{8,15}$/.test(val), 'Số điện thoại phải gồm 8-15 chữ số'),

    service: z
        .string()
        .min(1, 'Vui lòng chọn dịch vụ')
        .max(250, 'Tên dịch vụ không được vượt quá 250 ký tự')
        .transform(stripHtml),

    message: z
        .string()
        .max(2000, 'Nội dung không được vượt quá 2000 ký tự')
        .optional()
        .default('')
        .transform(stripHtml),

    // Optional conversion metadata
    sourcePage: z.string().max(255).optional().transform((v) => (v ? stripHtml(v) : undefined)),
    isDeposit: z.boolean().optional().default(false),
    templateTitle: z.string().max(200).optional().transform((v) => (v ? stripHtml(v) : undefined)),
    templateSlug: z.string().max(150).optional().transform((v) => (v ? stripHtml(v) : undefined)),
    depositCode: z.string().max(64).optional().transform((v) => (v ? stripHtml(v) : undefined)),
    depositAmount: z.number().optional(),
})

export type CustomerInfoInput = z.infer<typeof customerInfoSchema>
