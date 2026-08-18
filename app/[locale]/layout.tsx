import type { Metadata } from "next";
import { Toaster } from 'react-hot-toast';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getLocale } from 'next-intl/server';
import "../globals.css";
import "aos/dist/aos.css";

export const metadata: Metadata = {
    title: {
        default: "Nemark - Thiết kế Website & Giải pháp Công nghệ",
        template: "%s | Nemark"
    },
    description: "Nemark - Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, SEO, App Mobile. Giải pháp công nghệ toàn diện cho doanh nghiệp. Liên hệ: 0566229321",
    keywords: ["thiết kế website", "thiết kế app", "SEO", "digital marketing", "nemark", "công nghệ", "giải pháp số", "website design", "app design"],
    authors: [{ name: "Nemark" }],
    creator: "Nemark",
    publisher: "Nemark",
    icons: {
        icon: [
            { url: '/logo.jpg', sizes: 'any' },
            { url: '/logo.jpg', type: 'image/jpeg' }
        ],
        shortcut: '/logo.jpg',
        apple: '/logo.jpg',
    },
    manifest: '/manifest.json',
    openGraph: {
        type: 'website',
        locale: 'vi_VN',
        url: 'https://nemarkdigital.com',
        siteName: 'Nemark',
        title: 'Nemark - Thiết kế Website & Giải pháp Công nghệ',
        description: 'Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, nâng tầm thương hiệu doanh nghiệp',
        images: [
            {
                url: '/logo.jpg',
                width: 1200,
                height: 630,
                alt: 'Nemark Logo',
            }
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Nemark - Thiết kế Website & Giải pháp Công nghệ',
        description: 'Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, nâng tầm thương hiệu doanh nghiệp',
        images: ['/logo.jpg'],
    },
};

export default async function LocaleLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = await getLocale();
    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages}>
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
            <div className="min-h-screen w-full relative bg-white">
                {/* Radial Gradient Background */}
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        background: "radial-gradient(125% 125% at 50% 10%, #fff 50%, #bae6fd 100%)",
                    }}
                />
                {/* Content */}
                <div className="relative z-10">
                    {children}
                </div>
            </div>
        </NextIntlClientProvider>
    );
}
