import type { Metadata } from 'next'
import { generateRouteMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('apiIntegration', params)
}

export default function RouteSeoLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'Tích hợp API & Thanh toán', path: '/services/api-integration' },
                ])}
            />
            {children}
        </>
    )
}
