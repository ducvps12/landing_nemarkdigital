'use client'

import { useLocale } from 'next-intl'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export default function LeadershipTeam() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()

    const leaders = [
        {
            name: 'Phạm Trọng Dương',
            role: isEn ? 'Founder & Chief Executive Officer (CEO)' : 'Founder & CEO',
            quote: isEn
                ? '"NEMARK was founded to bridge global software craft with measurable ROI—turning every client website into a relentless revenue engine."'
                : '"NEMARK ra đời với sứ mệnh kiến tạo những giải pháp công nghệ bứt phá, biến website thành đòn bẩy tăng trưởng mạnh mẽ và bền vững nhất cho doanh nghiệp."',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCd9Y-1rqk35PqwCymVvj-SIFj_ANzwnVtrxYKR6jVqxRr6p3OiPsRP-XesLJRZoEi5LqnJpXeGEC7cnTgRrM74dpU9QToav_Vovn2OHJpSTVgEU6jlJ05xmp3GiX8rv6PXSanyRwaGDF-rRhdx-35D6CqYyaxsI18KmC6YCMhw_FlrXCsSp5nraQZSeqcvaR20HNFErFr2WSFAVfdYDAr1-Jo6xpR7q1WXnMaWIhJMgrb74U1s_9-qX-dT7wwP3XFpgUzJiBdYib8',
            isCeo: true,
        },
        {
            name: 'Mai Xuân Anh',
            role: isEn ? 'Chief Operating Officer (COO)' : 'Giám đốc Điều hành (COO)',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsmu8MJxae0CuNFwevHuDOMaRv7BpvJfqNnN1FNpxBgs3kPaJadMg6I9GAtvxyLoL6xc8Gbswv1HiCp0HuMMC0gIdGp6pmvYmHMtDeIpgKDhhVkJZX286A-Zi_sD-kBW64yovzPdFUkCGN-y4bUTmOFA7GnJTlJI-fBneJ6xOoJEYeUStgxDDlhd1uOofZOuofCgiEzHBu_nzw91xAaPAyPJwtJyOCddFSzRsUuSCrixrdrKEKG3FO_PPjDIh_2gI1iSA_MBz4IW0',
        },
        {
            name: 'Lê Hoàng Long',
            role: isEn ? 'Chief Technology Officer (CTO)' : 'Giám đốc Công nghệ (CTO)',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo159kpDRXoHRlo0POR7Hh3LA1NoYnWOvRFKWlW08HsaLx0cS9XUCYsK6soZ2eMhb6SZIF5wjX3rkDIJwZj8uP74cJ7uB4TGzaxBJGQRgGwO6uXdYsAUL41NI7QS2Yn12kxV2SElMA3MFX21PuVLPEI7KS0SV0Lqnuj2MAuu45fFnTt1MwbCYTFRmfStybYmACNitRZOMFbKJN_fK2kZ9VoPu9g4Cm71WWjOv6vJlCq-05vI8XUTRsSeOTiKLKyZEHbZEt2ZV8QhY',
        },
        {
            name: 'Phạm Minh Đức',
            role: isEn ? 'Chief Financial Officer (CFO)' : 'Giám đốc Tài chính (CFO)',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1oAsOoIR-MD9GM8tEcbARzkkXsKDfYgFtZ0_ILJID2yVsUL6bWOlVuBY_2qzWejRpmFUCj9VXT7de4NCnfcVPEnzaXyHLx5TPLdWmtH7_4T9CvOBn-vm5iKBDM4YpL148bcnFgcthGTRG98-nbtLoDMbLSzkBE-Z8z-rpWheFTHS3jkGF1owX_K8xUSdRrbN45iRJ4bShLyM4-tXOu8cghJ-Vrwffbc31Rfuh3OX2OUrQMqpHqYv8okz1XBVlSYsM-ky537uyxhM',
        },
        {
            name: 'Hoàng Thu Trang',
            role: isEn ? 'Creative & UX Director' : 'Giám đốc Sáng tạo (Creative Director)',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJu_b-uI2EbBuwQfWS7SxGg0BpcbhrIv9mhxbsM4E26fq_VgUVOUFEKJsSWKyHDpTEdLMc5cui-m4Vf1kVhgB5MiSTlR9fNYHHag54ofBOa4x2zgJo7BKrvPziCg_31dJf34zkZHEomW1Ya_mrYoV0RJiBr46-i-gAK62reiNvWrrE7C22r8TYxEueIM0to1fSX4iWYyzpU2DSJw02jFFwBoLWO1QIS2As_XENnBPgqS_KPYx6y93zs6vSZcLdekylQjRbLWbLLMM',
        },
        {
            name: 'Vũ Tuấn Kiệt',
            role: isEn ? 'Head of Global Partnerships' : 'Trưởng phòng Kinh doanh',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH-Sf8iCfwrkOm4jyT4hMVW1QacC7JuI9wbC6Nauww1l7rpM7hoiWe8XYe8nbBNfjt-oZ1io_nvsCoUoHIK4em-SdL80xvi6qodE074ievIrjluDjGhajOigw6PHBRl7fdtXijRGsxnT83EiW_QwrwDHEmVdnMPSni2usKIxjP3EXEbC3UysEvRwg4C99yYEPyIjm05Am3Kf5f9wdNHsd23zI2kWd9jTct-locDZ2GtXxw1HoCHshAMjTq3ZlryilKFa8jvskaSbM',
        },
        {
            name: 'Đặng Ngọc Sơn',
            role: isEn ? 'Head of Growth & SEO' : 'Trưởng phòng Marketing',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG9oU4FZ03RcdM6zpejMifokCtEtQJBux1vbh095EyM9pxy2ldc0mwG9X7p_owEJKHUo0bNWHnPKqNe1qEnOs6z03N5K5D0YTSJm9CGZWpwD7tHbmtpY5xKqN5eB8p-uvo7TPvVw43K9AKGTN7U0UTrgQw5HQF4ytJAzY7-xLFX62WO6R50LNAL9IRcZqSf53yg0gP-PMwY6YZ9m3zZl3a-SOvGlAB5ySri4hO3nIh7jr3bwKbZZs9c4C-1Ig-VjxzN6LuBGlm6Pk',
        },
    ]

    const ceo = leaders.find((l) => l.isCeo)
    const otherLeaders = leaders.filter((l) => !l.isCeo)

    return (
        <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 via-primary-light/10 to-secondary-light/10">
            {/* Section Header */}
            <header className="w-full pb-12 px-4 sm:px-6 lg:px-8" data-aos="fade-up">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-text-main text-3xl md:text-4xl lg:text-[40px] font-heading font-bold uppercase leading-tight tracking-tight mb-4">
                        {isEn ? 'Leadership Team' : 'Đội Ngũ Ban Lãnh Đạo'}
                    </h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6" />
                    <p className="text-text-secondary text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
                        {isEn
                            ? 'Experienced technical directors guiding NEMARK delivery excellence across every client engagement.'
                            : 'Những thuyền trưởng giàu tâm huyết và năng lực dẫn dắt NEMARK bứt phá trên hành trình số.'}
                    </p>
                </div>
            </header>

            {/* CEO Spotlight */}
            {ceo && (
                <div className="w-full py-8 px-4 sm:px-6 lg:px-8" data-aos="fade-up" data-aos-delay="100">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center border border-slate-200 hover:border-primary/50 transition-all hover:shadow-3xl">
                            <div className="relative inline-block mb-6">
                                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary shadow-xl mx-auto group">
                                    <img
                                        alt={`Portrait of ${ceo.name}`}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src={ceo.image}
                                    />
                                </div>
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                                    Founder &amp; CEO
                                </div>
                            </div>

                            <h3 className="text-3xl md:text-4xl font-bold text-text-main mb-3">
                                {ceo.name}
                            </h3>

                            <p className="text-primary font-bold text-base uppercase tracking-wider mb-6">
                                {ceo.role}
                            </p>

                            <blockquote className="relative mb-8 max-w-2xl mx-auto">
                                <span className="material-icons-outlined absolute -top-4 -left-4 text-4xl text-slate-300 select-none">
                                    format_quote
                                </span>
                                <p className="text-lg md:text-xl text-text-secondary italic leading-relaxed relative z-10">
                                    {ceo.quote}
                                </p>
                            </blockquote>

                            <div className="flex gap-3 justify-center">
                                <a
                                    href={`mailto:${settings.supportEmail || 'mtienduc@gmail.com'}`}
                                    className="group flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all hover:scale-110"
                                    title={isEn ? 'Send Email' : 'Gửi email'}
                                >
                                    <span className="material-icons-outlined text-xl">mail</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Leadership Grid */}
            <div className="w-full py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
                        {otherLeaders.map((leader, index) => (
                            <div
                                key={index}
                                className="group flex flex-col items-center text-center"
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                            >
                                <div className="relative mb-4 w-full aspect-square max-w-[180px] mx-auto">
                                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-primary transition-all duration-300 group-hover:shadow-2xl">
                                        <img
                                            alt={`Portrait of ${leader.name}`}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            src={leader.image}
                                        />
                                    </div>
                                    <div className="absolute inset-0 rounded-full border-2 border-primary opacity-0 group-hover:opacity-100 scale-105 transition-all duration-300" />
                                </div>

                                <h4 className="text-base md:text-lg font-bold text-text-main group-hover:text-primary transition-colors mb-2">
                                    {leader.name}
                                </h4>

                                <p className="text-xs md:text-sm text-text-secondary font-medium leading-snug px-2">
                                    {leader.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
