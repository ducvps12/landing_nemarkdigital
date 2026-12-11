import type { Metadata } from "next";
import { Toaster } from 'react-hot-toast';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getLocale } from 'next-intl/server';
import { getPublicSiteSettings } from '@/lib/services/site-settings';
import { SiteSettingsProvider } from '@/components/common/providers/SiteSettingsProvider';
import MobileStickyBar from '@/components/common/cta/MobileStickyBar';
import { JsonLdScript, buildOrganizationGraph } from '@/components/seo/JsonLd';
import "../globals.css";
import "aos/dist/aos.css";

export async function generateMetadata(): Promise<Metadata> {
    const [locale, settings] = await Promise.all([
        getLocale().catch(() => 'vi'),
        getPublicSiteSettings(),
    ]);

    const isEn = locale === 'en';
    const title = isEn
        ? `${settings.companyName} - Web Design, Apps & Digital Solutions`
        : settings.siteTitle;
    const description = isEn
        ? `${settings.companyName} - High-converting UI/UX Websites, Mobile Apps, SEO & Turnkey Source Code Systems. Hotline: ${settings.hotline}`
        : `${settings.siteDescription} Liên hệ: ${settings.hotline}`;

    return {
        metadataBase: new URL('https://nemarkdigital.com'),
        title: {
            default: title,
            template: `%s | ${settings.companyName}`,
        },
        description,
        keywords: isEn
            ? [
                  "custom web design", "next.js development agency", "mobile app development",
                  "technical seo services", "ai overview geo", "crm software", "nemark digital solutions",
              ]
            : [
                  "thiết kế website", "thiết kế app", "SEO", "digital marketing",
                  "nemark", "nemark digital", "mẫu website", "website design", "app design",
              ],
        authors: [{ name: settings.companyName }],
        creator: settings.companyName,
        publisher: settings.companyName,
        alternates: {
            canonical: isEn ? 'https://nemarkdigital.com/en' : 'https://nemarkdigital.com',
            languages: {
                'vi-VN': 'https://nemarkdigital.com',
                'en-US': 'https://nemarkdigital.com/en',
                'x-default': 'https://nemarkdigital.com',
            },
        },
        icons: {
            icon: [
                { url: '/logo.jpg', sizes: 'any' },
                { url: '/logo.jpg', type: 'image/jpeg' },
            ],
            shortcut: '/logo.jpg',
            apple: '/logo.jpg',
        },
        manifest: '/manifest.json',
        openGraph: {
            type: 'website',
            locale: isEn ? 'en_US' : 'vi_VN',
            url: isEn ? 'https://nemarkdigital.com/en' : 'https://nemarkdigital.com',
            siteName: settings.companyName,
            title,
            description,
            images: [
                {
                    url: '/logo.jpg',
                    width: 1200,
                    height: 630,
                    alt: `${settings.companyName} Logo`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: ['/logo.jpg'],
        },
    };
}

export default async function LocaleLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [locale, messages, publicSettings] = await Promise.all([
        getLocale().catch(() => 'vi'),
        getMessages(),
        getPublicSiteSettings(),
    ]);

    return (
        <NextIntlClientProvider messages={messages}>
            <SiteSettingsProvider initialSettings={publicSettings}>
                <JsonLdScript data={buildOrganizationGraph(publicSettings, locale)} />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#fff',
                            color: '#333',
                        },
                        success: {
                            iconTheme: {
                                primary: '#10b981',
                                secondary: '#fff',
                            },
                        },
                        error: {
                            iconTheme: {
                                primary: '#ef4444',
                                secondary: '#fff',
                            },
                        },
                    }}
                />
                <div className="min-h-screen w-full relative bg-white pb-16 md:pb-0">
                    <div
                        className="absolute inset-0 z-0"
                        style={{
                            background: "radial-gradient(125% 125% at 50% 10%, #fff 50%, #bae6fd 100%)",
                        }}
                    />
                    <div className="relative z-10">
                        {children}
                    </div>
                    <MobileStickyBar />
                </div>
            </SiteSettingsProvider>
        </NextIntlClientProvider>
    );
}
