import Image from 'next/image'

// Banner image - Nemark Digital branded banner (widescreen, high quality 2.8MB)
const BANNER_IMAGE = '/banner/banner2.jfif'

export default function HeroBanner() {
    return (
        <div className="relative w-full h-screen pt-20 overflow-hidden" data-hero>
            {/* Background Image - Full screen cover */}
            <Image
                src={BANNER_IMAGE}
                alt="Nemark Digital - Chuyển đổi số doanh nghiệp"
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
                quality={95}
            />
        </div>
    )
}
