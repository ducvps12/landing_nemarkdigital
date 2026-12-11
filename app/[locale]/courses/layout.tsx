import type { Metadata } from 'next'
import { generateRouteMetadata } from '@/lib/seo/metadata'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('courses', params)
}

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>
}
