import type { Metadata } from 'next'
import { generateRouteMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('landingHoanvi', params)
}

export default function RouteSeoLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'HoanVi Discord Bot V2', path: '/landing/hoanvi-discord-bot-v2' },
                ])}
            />
            {children}
        </>
    )
}
