import type { Metadata } from 'next'
import HomeClient from '@/components/homepage/HomeClient'
import { generateRouteMetadata } from '@/lib/seo/metadata'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('home', params)
}

export default function LandingPage() {
    return <HomeClient />
}
