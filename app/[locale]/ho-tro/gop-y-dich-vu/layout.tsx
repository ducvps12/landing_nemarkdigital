import type { Metadata } from 'next'
import { generateRouteMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('feedback', params)
}

export default function RouteSeoLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'Góp ý dịch vụ', path: '/ho-tro/gop-y-dich-vu' },
                ])}
            />
            {children}
        </>
    )
}
