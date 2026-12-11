import { permanentRedirect } from 'next/navigation'

export default async function LegacyBlogRedirectPage({
    params,
}: {
    params: Promise<{ locale: string; id: string }>
}) {
    const { locale, id } = await params
    const prefix = locale === 'en' ? '/en' : ''
    permanentRedirect(`${prefix}/news/${id}`)
}
